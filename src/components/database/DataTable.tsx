import React, { useState, useMemo, useRef } from 'react';
import {
  Search,
  Plus,
  FileSpreadsheet,
  FileText,
  Upload,
  RotateCcw,
  RefreshCw,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Edit2,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Filter,
  Lock,
  MessageSquareText
} from 'lucide-react';
import { K3Finding } from '../../types/k3';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { ConfirmModal } from '../common/ConfirmModal';
import { SbarModal } from '../common/SbarModal';
import { FindingFormModal } from './FindingFormModal';
import { DeleteConfirmModal } from './DeleteConfirmModal';
import { exportToExcel, exportToCSV, parseUploadedExcel, fetchLatestFindingsForExport } from '../../lib/excel-export';
import { useK3Data } from '../../context/K3DataContext';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../context/ToastContext';

type SortField = keyof K3Finding;
type SortOrder = 'asc' | 'desc';

export const DataTable: React.FC = () => {
  const {
    findings,
    addFinding,
    updateFinding,
    deleteFinding,
    resetToSeed,
    importFindings,
    refetch,
    isLoading
  } = useK3Data();
  const { showToast } = useToast();
  const { isAdmin, openLoginModal } = useAuth();
  const { lang } = useLanguage();

  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isExportingExcel, setIsExportingExcel] = useState(false);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [isResetting, setIsResetting] = useState(false);

  // Import Modal state
  const [importPending, setImportPending] = useState<K3Finding[] | null>(null);
  const [isImporting, setIsImporting] = useState(false);

  // Local search and filter states for the table
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLokasi, setSelectedLokasi] = useState<string>('ALL');
  const [selectedKategori, setSelectedKategori] = useState<string>('ALL');
  const [selectedRisiko, setSelectedRisiko] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');

  // Sorting
  const [sortField, setSortField] = useState<SortField>('no');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState<number>(10);

  // Modal states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingFinding, setEditingFinding] = useState<K3Finding | null>(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingFinding, setDeletingFinding] = useState<K3Finding | null>(null);
  const [sbarFinding, setSbarFinding] = useState<K3Finding | null>(null);

  // File input ref for Excel import
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  // Filtered and sorted data
  const processedData = useMemo(() => {
    return findings
      .filter(f => {
        // Search term filter across all fields
        if (searchTerm.trim() !== '') {
          const q = searchTerm.toLowerCase();
          const match =
            String(f.no).includes(q) ||
            f.tanggal.toLowerCase().includes(q) ||
            f.lokasi.toLowerCase().includes(q) ||
            f.aktivitas.toLowerCase().includes(q) ||
            f.potensiBahaya.toLowerCase().includes(q) ||
            f.kategori.toLowerCase().includes(q) ||
            f.tingkatRisiko.toLowerCase().includes(q) ||
            f.pengendalian.toLowerCase().includes(q) ||
            f.status.toLowerCase().includes(q) ||
            (f.keterangan && f.keterangan.toLowerCase().includes(q));
          if (!match) return false;
        }

        // Column dropdown filters
        if (selectedLokasi !== 'ALL' && f.lokasi !== selectedLokasi) return false;
        if (selectedKategori !== 'ALL' && f.kategori !== selectedKategori) return false;
        if (selectedRisiko !== 'ALL' && f.tingkatRisiko !== selectedRisiko) return false;
        if (selectedStatus !== 'ALL' && f.status !== selectedStatus) return false;

        return true;
      })
      .sort((a, b) => {
        let valA = a[sortField];
        let valB = b[sortField];

        // Specific sorting logic for numbers vs strings
        if (sortField === 'no') {
          return sortOrder === 'asc' ? (valA as number) - (valB as number) : (valB as number) - (valA as number);
        }

        if (sortField === 'tanggal') {
          // Compare ISO dates for accuracy
          valA = a.tanggalIso;
          valB = b.tanggalIso;
        }

        const strA = String(valA || '').toLowerCase();
        const strB = String(valB || '').toLowerCase();

        if (strA < strB) return sortOrder === 'asc' ? -1 : 1;
        if (strA > strB) return sortOrder === 'asc' ? 1 : -1;
        return 0;
      });
  }, [findings, searchTerm, selectedLokasi, selectedKategori, selectedRisiko, selectedStatus, sortField, sortOrder]);

  // Paginated slice
  const totalItems = processedData.length;
  const totalPages = Math.ceil(totalItems / pageSize) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return processedData.slice(start, start + pageSize);
  }, [processedData, currentPage, pageSize]);

  // Determine next finding number
  const nextNo = useMemo(() => {
    if (findings.length === 0) return 1;
    return Math.max(...findings.map(f => f.no)) + 1;
  }, [findings]);

  // Handlers
  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await refetch();
      showToast('Data database berhasil disegarkan!', 'info');
    } catch (err: any) {
      showToast(err?.message || 'Gagal menyegarkan data', 'error');
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleResetConfirm = async () => {
    setIsResetting(true);
    try {
      await resetToSeed();
      showToast('Database berhasil direset ke 22 data master Excel asli!', 'success');
      setIsResetModalOpen(false);
    } catch (err: any) {
      showToast(err?.message || 'Gagal mereset database', 'error');
    } finally {
      setIsResetting(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const parsedFindings = await parseUploadedExcel(file);
      if (parsedFindings.length === 0) {
        showToast('Tidak ada data yang valid ditemukan di file Excel tersebut.', 'warning');
        return;
      }
      setImportPending(parsedFindings);
    } catch (err: any) {
      showToast(err?.message || 'Gagal memproses file Excel.', 'error');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleConfirmImport = async (mode: 'replace' | 'append') => {
    if (!importPending) return;
    setIsImporting(true);
    try {
      await importFindings(importPending, mode);
      showToast(
        mode === 'replace'
          ? `Berhasil mengganti data dengan ${importPending.length} temuan baru dari Excel!`
          : `Berhasil menambahkan ${importPending.length} temuan baru ke database!`,
        'success'
      );
      setImportPending(null);
    } catch (err: any) {
      showToast(err?.message || 'Gagal mengimpor data ke database.', 'error');
    } finally {
      setIsImporting(false);
    }
  };

  const handleExportExcel = async () => {
    setIsExportingExcel(true);
    try {
      const latestFindings = await fetchLatestFindingsForExport();
      if (latestFindings.length === 0) {
        showToast('Database kosong. Tidak ada data temuan K3 untuk diekspor.', 'warning');
        return;
      }

      exportToExcel(latestFindings, 'Data_Temuan_K3.xlsx');
      showToast(
        `Berhasil mengekspor ${latestFindings.length} data terbaru dari database ke Data_Temuan_K3.xlsx!`,
        'success'
      );
    } catch (err: any) {
      showToast(err?.message || 'Gagal mengambil atau mengekspor data terbaru dari database.', 'error');
    } finally {
      setIsExportingExcel(false);
    }
  };

  const handleExportCSV = () => {
    try {
      exportToCSV(processedData, `Data_Temuan_K3_${new Date().toISOString().split('T')[0]}`);
      showToast(`Berhasil mengekspor ${processedData.length} baris data ke CSV!`, 'success');
    } catch (err) {
      showToast('Gagal mengekspor data ke CSV.', 'error');
    }
  };

  const renderSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <ArrowUpDown className="w-3.5 h-3.5 text-theme-textSubtle opacity-0 group-hover:opacity-100 transition-opacity" />;
    }
    return sortOrder === 'asc' ? (
      <ArrowUp className="w-3.5 h-3.5 text-[#337357] dark:text-[#6D9F71]" />
    ) : (
      <ArrowDown className="w-3.5 h-3.5 text-[#337357] dark:text-[#6D9F71]" />
    );
  };

  const selectFilterClass =
    'px-2.5 py-1.5 text-xs rounded-lg border border-theme-border bg-theme-surface text-theme-text focus:ring-2 focus:ring-[#E27396] focus:border-[#E27396] focus:outline-none transition-colors cursor-pointer';

  return (
    <div className="space-y-4">
      {/* Hidden file input for Excel upload */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileUpload}
        accept=".xlsx, .xls"
        className="hidden"
      />

      {/* Read-Only Mode Banner for Viewer */}
      {!isAdmin && (
        <div className="bg-theme-surface rounded-xl px-4 py-3 border border-theme-border flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-theme-textMuted">
            <Lock className="w-4 h-4 text-[#E27396] shrink-0" />
            <span>
              {lang === 'id'
                ? 'Mode Pengguna (Hanya Lihat). Anda dapat mencari, memfilter, dan mengekspor data. Masuk sebagai Admin untuk menambah, mengedit, atau menghapus data.'
                : 'Viewer Mode (Read-Only). You can search, filter, and export data. Sign in as Admin to create, edit, or delete records.'}
            </span>
          </div>
          <Button variant="accent" size="sm" icon={<Lock className="w-3.5 h-3.5" />} onClick={openLoginModal}>
            {lang === 'id' ? 'Masuk Admin' : 'Admin Login'}
          </Button>
        </div>
      )}

      {/* Top Action Toolbar */}
      <div className="bg-theme-surface rounded-xl p-4 sm:p-5 border border-theme-border shadow-subtle flex flex-wrap items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1 min-w-[240px] max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-theme-textMuted" />
          <input
            type="text"
            placeholder={lang === 'id' ? 'Cari temuan (aktivitas, bahaya, dll.)...' : 'Search findings (activity, hazard, etc.)...'}
            value={searchTerm}
            onChange={e => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-lg border border-theme-border bg-theme-surface text-theme-text focus:ring-2 focus:ring-[#E27396] focus:border-[#E27396] focus:outline-none transition-colors"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {isAdmin && (
            <>
              <Button
                variant="accent"
                size="sm"
                icon={<Plus className="w-4 h-4" />}
                onClick={() => {
                  setEditingFinding(null);
                  setIsFormOpen(true);
                }}
              >
                {lang === 'id' ? 'Tambah Temuan' : 'Add Finding'}
              </Button>

              <Button
                variant="secondary"
                size="sm"
                icon={<Upload className="w-4 h-4 text-[#3FB68B]" />}
                onClick={() => fileInputRef.current?.click()}
                title={lang === 'id' ? 'Import data dari file .xlsx' : 'Import data from .xlsx file'}
              >
                {lang === 'id' ? 'Import Excel' : 'Import Excel'}
              </Button>
            </>
          )}

          <Button
            variant="secondary"
            size="sm"
            icon={<FileSpreadsheet className={`w-4 h-4 text-[#337357] dark:text-[#6D9F71] ${isExportingExcel ? 'animate-pulse' : ''}`} />}
            onClick={handleExportExcel}
            disabled={isExportingExcel}
            title={
              lang === 'id'
                ? 'Export seluruh data terbaru dari database ke Excel (Data_Temuan_K3.xlsx)'
                : 'Export all latest database records to Excel (Data_Temuan_K3.xlsx)'
            }
          >
            {isExportingExcel
              ? lang === 'id'
                ? 'Mengekspor...'
                : 'Exporting...'
              : 'Export Excel'}
          </Button>

          <Button
            variant="secondary"
            size="sm"
            icon={<FileText className="w-4 h-4 text-[#6C8CF5]" />}
            onClick={handleExportCSV}
            title={lang === 'id' ? 'Export data yang sedang ditampilkan ke CSV' : 'Export displayed data to CSV'}
          >
            Export CSV
          </Button>

          <Button
            variant="secondary"
            size="sm"
            icon={<RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />}
            onClick={handleRefresh}
            disabled={isRefreshing}
            title={lang === 'id' ? 'Sinkronkan / Segarkan data dari database' : 'Sync / Refresh data from database'}
          >
            {isRefreshing
              ? lang === 'id'
                ? 'Menyinkronkan...'
                : 'Syncing...'
              : lang === 'id'
              ? 'Segarkan'
              : 'Refresh'}
          </Button>

          {isAdmin && (
            <Button
              variant="ghost"
              size="sm"
              icon={<RotateCcw className="w-3.5 h-3.5 text-theme-textMuted" />}
              onClick={() => setIsResetModalOpen(true)}
              title="Reset ke Data Excel Asli"
            >
              Reset
            </Button>
          )}
        </div>
      </div>

      {/* Column Filter Bar */}
      <div className="bg-theme-surface2/60 p-3 rounded-lg border border-theme-border flex flex-wrap items-center gap-3 text-xs">
        <div className="flex items-center gap-1.5 text-theme-text font-semibold">
          <Filter className="w-3.5 h-3.5 text-[#337357] dark:text-[#6D9F71]" />
          <span>{lang === 'id' ? 'Filter Kolom:' : 'Column Filter:'}</span>
        </div>

        {/* Lokasi Filter */}
        <select
          value={selectedLokasi}
          onChange={e => {
            setSelectedLokasi(e.target.value);
            setCurrentPage(1);
          }}
          className={selectFilterClass}
        >
          <option value="ALL">{lang === 'id' ? 'Semua Lokasi' : 'All Locations'}</option>
          <option value="Area Tunggu">Area Tunggu</option>
          <option value="Meja Pendaftaran">Meja Pendaftaran</option>
          <option value="Ruang Pelayanan">Ruang Pelayanan</option>
          <option value="Ruang Rekam Medis">Ruang Rekam Medis</option>
        </select>

        {/* Kategori Filter */}
        <select
          value={selectedKategori}
          onChange={e => {
            setSelectedKategori(e.target.value);
            setCurrentPage(1);
          }}
          className={selectFilterClass}
        >
          <option value="ALL">{lang === 'id' ? 'Semua Kategori' : 'All Categories'}</option>
          <option value="Ergonomi">Ergonomi</option>
          <option value="Biologis">Biologis</option>
          <option value="Fisik">Fisik</option>
          <option value="Psikososial">Psikososial</option>
          <option value="Kimia">Kimia</option>
        </select>

        {/* Risiko Filter */}
        <select
          value={selectedRisiko}
          onChange={e => {
            setSelectedRisiko(e.target.value);
            setCurrentPage(1);
          }}
          className={selectFilterClass}
        >
          <option value="ALL">{lang === 'id' ? 'Semua Tingkat Risiko' : 'All Risk Levels'}</option>
          <option value="Tinggi">Tinggi</option>
          <option value="Sedang">Sedang</option>
          <option value="Rendah">Rendah</option>
        </select>

        {/* Status Filter */}
        <select
          value={selectedStatus}
          onChange={e => {
            setSelectedStatus(e.target.value);
            setCurrentPage(1);
          }}
          className={selectFilterClass}
        >
          <option value="ALL">{lang === 'id' ? 'Semua Status' : 'All Statuses'}</option>
          <option value="Belum">Belum</option>
          <option value="Proses">Proses</option>
          <option value="Selesai">Selesai</option>
        </select>

        {(selectedLokasi !== 'ALL' || selectedKategori !== 'ALL' || selectedRisiko !== 'ALL' || selectedStatus !== 'ALL') && (
          <button
            onClick={() => {
              setSelectedLokasi('ALL');
              setSelectedKategori('ALL');
              setSelectedRisiko('ALL');
              setSelectedStatus('ALL');
            }}
            className="text-xs text-[#E5484D] hover:underline font-medium cursor-pointer"
          >
            {lang === 'id' ? 'Hapus Filter' : 'Clear Filters'}
          </button>
        )}
      </div>

      {/* 10-Column Data Table */}
      <div className="bg-theme-surface rounded-xl shadow-subtle border border-theme-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-theme-surface2/80 text-theme-textMuted font-semibold uppercase text-[11px] tracking-wider border-b border-theme-borderSubtle select-none">
              <tr>
                <th
                  onClick={() => handleSort('no')}
                  className="py-2.5 px-2.5 cursor-pointer hover:bg-[#E27396]/[0.08] group"
                >
                  <div className="flex items-center gap-1">
                    <span>No</span>
                    {renderSortIcon('no')}
                  </div>
                </th>

                <th
                  onClick={() => handleSort('tanggal')}
                  className="py-2.5 px-2.5 cursor-pointer hover:bg-[#E27396]/[0.08] group whitespace-nowrap"
                >
                  <div className="flex items-center gap-1">
                    <span>{lang === 'id' ? 'Tanggal' : 'Date'}</span>
                    {renderSortIcon('tanggal')}
                  </div>
                </th>

                <th
                  onClick={() => handleSort('lokasi')}
                  className="py-2.5 px-2.5 cursor-pointer hover:bg-[#E27396]/[0.08] group"
                >
                  <div className="flex items-center gap-1">
                    <span>{lang === 'id' ? 'Lokasi' : 'Location'}</span>
                    {renderSortIcon('lokasi')}
                  </div>
                </th>

                <th
                  onClick={() => handleSort('aktivitas')}
                  className="py-2.5 px-2.5 cursor-pointer hover:bg-[#E27396]/[0.08] group"
                >
                  <div className="flex items-center gap-1">
                    <span>{lang === 'id' ? 'Aktivitas' : 'Activity'}</span>
                    {renderSortIcon('aktivitas')}
                  </div>
                </th>

                <th
                  onClick={() => handleSort('potensiBahaya')}
                  className="py-2.5 px-2.5 cursor-pointer hover:bg-[#E27396]/[0.08] group"
                >
                  <div className="flex items-center gap-1">
                    <span>{lang === 'id' ? 'Potensi Bahaya' : 'Hazard Potential'}</span>
                    {renderSortIcon('potensiBahaya')}
                  </div>
                </th>

                <th
                  onClick={() => handleSort('kategori')}
                  className="py-2.5 px-2.5 cursor-pointer hover:bg-[#E27396]/[0.08] group"
                >
                  <div className="flex items-center gap-1">
                    <span>{lang === 'id' ? 'Kategori' : 'Category'}</span>
                    {renderSortIcon('kategori')}
                  </div>
                </th>

                <th
                  onClick={() => handleSort('tingkatRisiko')}
                  className="py-2.5 px-2.5 cursor-pointer hover:bg-[#E27396]/[0.08] group"
                >
                  <div className="flex items-center gap-1">
                    <span>{lang === 'id' ? 'Risiko' : 'Risk'}</span>
                    {renderSortIcon('tingkatRisiko')}
                  </div>
                </th>

                <th
                  onClick={() => handleSort('pengendalian')}
                  className="py-2.5 px-2.5 cursor-pointer hover:bg-[#E27396]/[0.08] group"
                >
                  <div className="flex items-center gap-1">
                    <span>{lang === 'id' ? 'Pengendalian' : 'Control'}</span>
                    {renderSortIcon('pengendalian')}
                  </div>
                </th>

                <th
                  onClick={() => handleSort('status')}
                  className="py-2.5 px-2.5 cursor-pointer hover:bg-[#E27396]/[0.08] group"
                >
                  <div className="flex items-center gap-1">
                    <span>Status</span>
                    {renderSortIcon('status')}
                  </div>
                </th>

                <th
                  onClick={() => handleSort('keterangan')}
                  className="py-2.5 px-2.5 cursor-pointer hover:bg-[#E27396]/[0.08] group"
                >
                  <div className="flex items-center gap-1">
                    <span>{lang === 'id' ? 'Keterangan' : 'Notes'}</span>
                    {renderSortIcon('keterangan')}
                  </div>
                </th>

                <th className="py-2.5 px-2.5 text-center">{lang === 'id' ? 'Aksi' : 'Actions'}</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-theme-borderSubtle">
              {isLoading ? (
                <tr>
                  <td colSpan={11} className="py-12 text-center text-theme-textMuted">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-5 h-5 border-2 border-[#337357] dark:border-[#6D9F71] border-t-transparent rounded-full animate-spin" />
                      <span>{lang === 'id' ? 'Memuat data dari database...' : 'Loading data from database...'}</span>
                    </div>
                  </td>
                </tr>
              ) : paginatedData.length === 0 ? (
                <tr>
                  <td colSpan={11} className="py-12 text-center text-theme-textMuted">
                    {lang === 'id' ? 'Tidak ada data temuan yang cocok.' : 'No matching findings found.'}
                  </td>
                </tr>
              ) : (
                paginatedData.map(f => (
                  <tr
                    key={f.id}
                    className="hover:bg-[#E27396]/[0.06] transition-colors"
                  >
                    <td className="py-2.5 px-2.5 font-bold text-theme-text">
                      {f.no}
                    </td>

                    <td className="py-2.5 px-2.5 font-medium text-theme-text whitespace-nowrap">
                      {f.tanggal}
                    </td>

                    <td className="py-2.5 px-2.5 text-theme-text">
                      {f.lokasi}
                    </td>

                    <td className="py-2.5 px-2.5 text-theme-textMuted">
                      {f.aktivitas}
                    </td>

                    <td className="py-2.5 px-2.5 font-medium text-theme-text">
                      {f.potensiBahaya}
                    </td>

                    <td className="py-2.5 px-2.5 whitespace-nowrap">
                      <Badge type="kategori" value={f.kategori} size="sm" />
                    </td>

                    <td className="py-2.5 px-2.5 whitespace-nowrap">
                      <Badge type="risiko" value={f.tingkatRisiko} size="sm" />
                    </td>

                    <td className="py-2.5 px-2.5 text-theme-textMuted">
                      {f.pengendalian}
                    </td>

                    <td className="py-2.5 px-2.5 whitespace-nowrap">
                      <Badge type="status" value={f.status} size="sm" />
                    </td>

                    <td className="py-2.5 px-2.5 text-theme-textSubtle text-xs">
                      {f.keterangan}
                    </td>

                    <td className="py-2.5 px-2.5 text-center whitespace-nowrap">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => setSbarFinding(f)}
                          className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold text-[#337357] dark:text-[#EA9AB2] hover:bg-[#337357] hover:text-white rounded-md border border-theme-border transition-colors cursor-pointer"
                          title={lang === 'id' ? 'Buat Laporan SBAR' : 'Create SBAR Report'}
                        >
                          <MessageSquareText className="w-3 h-3" />
                          <span>SBAR</span>
                        </button>

                        {isAdmin && (
                          <>
                            <button
                              onClick={() => {
                                setEditingFinding(f);
                                setIsFormOpen(true);
                              }}
                              className="p-1.5 text-theme-textMuted hover:text-[#337357] dark:hover:text-[#6D9F71] hover:bg-[#6D9F71]/15 rounded-lg transition-colors cursor-pointer"
                              title="Edit"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>

                            <button
                              onClick={() => {
                                setDeletingFinding(f);
                                setIsDeleteOpen(true);
                              }}
                              className="p-1.5 text-theme-textMuted hover:text-[#E5484D] hover:bg-[#E5484D]/10 rounded-lg transition-colors cursor-pointer"
                              title="Hapus"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        <div className="p-3.5 bg-theme-surface2/50 border-t border-theme-border flex flex-wrap items-center justify-between gap-3 text-xs text-theme-textMuted">
          <div className="flex items-center gap-2">
            <span>{lang === 'id' ? 'Baris per halaman:' : 'Rows per page:'}</span>
            <select
              value={pageSize}
              onChange={e => {
                setPageSize(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="px-2 py-1 rounded-md border border-theme-border bg-theme-surface text-theme-text focus:ring-2 focus:ring-[#E27396] focus:outline-none"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
            <span className="text-theme-textSubtle">|</span>
            <span>
              {lang === 'id' ? 'Menampilkan' : 'Showing'}{' '}
              {totalItems > 0 ? (currentPage - 1) * pageSize + 1 : 0}–
              {Math.min(currentPage * pageSize, totalItems)} {lang === 'id' ? 'dari' : 'of'} {totalItems}{' '}
              {lang === 'id' ? 'temuan' : 'findings'}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-1.5 rounded-lg border border-theme-border bg-theme-surface text-theme-text disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#EA9AB2]/20 transition-colors cursor-pointer"
              aria-label={lang === 'id' ? 'Halaman Sebelumnya' : 'Previous Page'}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <span className="px-2 font-medium text-theme-text">
              {lang === 'id' ? 'Hal' : 'Page'} {currentPage} {lang === 'id' ? 'dari' : 'of'} {totalPages}
            </span>

            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-lg border border-theme-border bg-theme-surface text-theme-text disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#EA9AB2]/20 transition-colors cursor-pointer"
              aria-label="Halaman Selanjutnya"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Add / Edit Modal */}
      <FindingFormModal
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingFinding(null);
        }}
        initialData={editingFinding}
        nextNo={nextNo}
        onSubmit={async data => {
          try {
            if (editingFinding) {
              await updateFinding({ ...data, id: editingFinding.id });
              showToast(`Perubahan temuan #${editingFinding.no} berhasil disimpan!`, 'success');
            } else {
              const res = await addFinding(data);
              showToast(`Temuan K3 baru #${res.no} berhasil ditambahkan!`, 'success');
            }
          } catch (err: any) {
            showToast(err?.message || 'Gagal menyimpan data temuan', 'error');
          }
        }}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={isDeleteOpen}
        onClose={() => {
          setIsDeleteOpen(false);
          setDeletingFinding(null);
        }}
        finding={deletingFinding}
        onConfirm={async () => {
          if (deletingFinding) {
            try {
              await deleteFinding(deletingFinding.id);
              showToast(`Temuan #${deletingFinding.no} berhasil dihapus!`, 'info');
            } catch (err: any) {
              showToast(err?.message || 'Gagal menghapus temuan', 'error');
            }
          }
        }}
      />

      {/* Reset Confirmation Modal */}
      <ConfirmModal
        isOpen={isResetModalOpen}
        title="Reset Data ke Excel Asli"
        message="Apakah Anda yakin ingin mengembalikan seluruh isi tabel database ke 22 temuan Excel asli?\n\nSemua perubahan baru atau hasil editan akan digantikan dengan data bawaan."
        confirmLabel="Ya, Reset Database"
        cancelLabel="Batal"
        variant="warning"
        isLoading={isResetting}
        onConfirm={handleResetConfirm}
        onClose={() => setIsResetModalOpen(false)}
      />

      {/* Import Choice Modal */}
      {importPending && (
        <ConfirmModal
          isOpen={!!importPending}
          title="Konfirmasi Impor Data Excel"
          message={`Ditemukan ${importPending.length} baris data temuan dari file Excel.\n\nPilih "Gantikan Semua" untuk menimpa seluruh data saat ini, atau "Batal" jika Anda ingin memeriksa kembali file.`}
          confirmLabel="Gantikan Semua Data"
          cancelLabel="Batal"
          variant="primary"
          isLoading={isImporting}
          onConfirm={() => handleConfirmImport('replace')}
          onClose={() => setImportPending(null)}
        />
      )}

      {/* Contextual SBAR Report Modal */}
      <SbarModal
        isOpen={!!sbarFinding}
        onClose={() => setSbarFinding(null)}
        finding={sbarFinding}
      />
    </div>
  );
};
