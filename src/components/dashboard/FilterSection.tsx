import React, { useState } from 'react';
import { Filter, RotateCcw, Calendar, ChevronDown, ChevronUp } from 'lucide-react';
import { useFilter } from '../../context/FilterContext';
import { useLanguage } from '../../context/LanguageContext';
import {
  VALID_LOKASI,
  VALID_KATEGORI,
  VALID_TINGKAT_RISIKO,
  VALID_STATUS,
  LokasiType,
  KategoriType,
  TingkatRisikoType,
  StatusType
} from '../../types/k3';

export const FilterSection: React.FC = () => {
  const {
    filter,
    toggleLokasi,
    toggleKategori,
    toggleTingkatRisiko,
    toggleStatus,
    setStartDate,
    setEndDate,
    resetFilter,
    isFilterActive
  } = useFilter();

  const { lang } = useLanguage();
  const [showDatePicker, setShowDatePicker] = useState(false);

  return (
    <div className="bg-theme-surface rounded-xl p-4 sm:p-5 border border-theme-border shadow-subtle transition-colors no-print">
      {/* Header bar of filter */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-theme-borderSubtle">
        <div className="flex items-center gap-2 text-theme-text">
          <Filter className="w-4 h-4 text-[#337357] dark:text-[#6D9F71]" />
          <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider">
            {lang === 'id' ? 'Filter Data (Slicer)' : 'Data Filter (Slicer)'}
          </h2>
          {isFilterActive && (
            <span className="px-2 py-0.5 text-[11px] font-semibold rounded-md bg-[#E27396] text-[#1B2A22]">
              {lang === 'id' ? 'Aktif' : 'Active'}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowDatePicker(prev => !prev)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg bg-theme-surface2 text-theme-text hover:bg-theme-surface2/80 border border-theme-border transition-colors cursor-pointer focus:ring-2 focus:ring-[#E27396]"
          >
            <Calendar className="w-3.5 h-3.5 text-theme-textMuted" />
            <span>{lang === 'id' ? 'Rentang Tanggal' : 'Date Range'}</span>
            {showDatePicker ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>

          <button
            onClick={resetFilter}
            disabled={!isFilterActive}
            className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg bg-theme-surface2 text-theme-text hover:bg-[#E5484D]/15 hover:text-[#C5282D] dark:hover:text-[#FF8A8E] border border-theme-border disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer focus:ring-2 focus:ring-[#E27396]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Date Picker Accordion */}
      {showDatePicker && (
        <div className="mb-4 p-3 bg-theme-surface2/60 rounded-lg border border-theme-border flex flex-wrap items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <label className="font-medium text-theme-textMuted">Dari:</label>
            <input
              type="date"
              value={filter.startDate || ''}
              onChange={e => setStartDate(e.target.value)}
              className="px-2 py-1 rounded-md border border-theme-border bg-theme-surface text-theme-text focus:ring-2 focus:ring-[#E27396] focus:outline-none"
            />
          </div>
          <div className="flex items-center gap-2">
            <label className="font-medium text-theme-textMuted">Sampai:</label>
            <input
              type="date"
              value={filter.endDate || ''}
              onChange={e => setEndDate(e.target.value)}
              className="px-2 py-1 rounded-md border border-theme-border bg-theme-surface text-theme-text focus:ring-2 focus:ring-[#E27396] focus:outline-none"
            />
          </div>
          {(filter.startDate || filter.endDate) && (
            <button
              onClick={() => {
                setStartDate(undefined);
                setEndDate(undefined);
              }}
              className="text-xs text-[#E5484D] hover:underline cursor-pointer font-medium"
            >
              Hapus Filter Tanggal
            </button>
          )}
        </div>
      )}

      {/* 4 Multi-Select Chip Groups */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* Grup 1: Lokasi */}
        <div className="bg-theme-surface2/50 p-3 rounded-lg border border-theme-border">
          <div className="text-[11px] font-semibold text-theme-textMuted mb-2">
            {lang === 'id' ? 'Lokasi' : 'Location'} ({filter.lokasi.length}/{VALID_LOKASI.length})
          </div>
          <div className="flex flex-wrap gap-1.5">
            {VALID_LOKASI.map((loc: LokasiType) => {
              const active = filter.lokasi.includes(loc);
              return (
                <button
                  key={loc}
                  onClick={() => toggleLokasi(loc)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer border ${
                    active
                      ? 'bg-[#337357] text-white border-[#337357] dark:border-[#6D9F71] font-semibold'
                      : 'bg-theme-surface text-[#337357] dark:text-[#FFDBE5] border-[#6D9F71] dark:border-[#EA9AB2]/50 hover:bg-[#6D9F71]/15 dark:hover:bg-[#E27396]/20'
                  }`}
                >
                  {loc}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grup 2: Kategori */}
        <div className="bg-theme-surface2/50 p-3 rounded-lg border border-theme-border">
          <div className="text-[11px] font-semibold text-theme-textMuted mb-2">
            {lang === 'id' ? 'Kategori' : 'Category'} ({filter.kategori.length}/{VALID_KATEGORI.length})
          </div>
          <div className="flex flex-wrap gap-1.5">
            {VALID_KATEGORI.map((kat: KategoriType) => {
              const active = filter.kategori.includes(kat);
              let activeStyle = 'bg-[#337357] text-white border-[#337357] font-semibold';
              if (kat === 'Ergonomi') {
                activeStyle = 'bg-[#E27396] text-[#1B2A22] border-[#E27396] font-semibold';
              } else if (kat === 'Biologis') {
                activeStyle = 'bg-[#6D9F71] text-[#1B2A22] border-[#6D9F71] font-semibold';
              } else if (kat === 'Fisik') {
                activeStyle = 'bg-[#337357] text-white border-[#337357] dark:border-[#6D9F71] font-semibold';
              } else if (kat === 'Psikososial') {
                activeStyle = 'bg-[#EA9AB2] text-[#1B2A22] border-[#EA9AB2] font-semibold';
              } else if (kat === 'Kimia') {
                activeStyle = 'bg-[#6B7280] text-white border-[#6B7280] font-semibold';
              }

              return (
                <button
                  key={kat}
                  onClick={() => toggleKategori(kat)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer border ${
                    active
                      ? activeStyle
                      : 'bg-theme-surface text-[#337357] dark:text-[#FFDBE5] border-[#6D9F71] dark:border-[#EA9AB2]/50 hover:bg-[#6D9F71]/15 dark:hover:bg-[#E27396]/20'
                  }`}
                >
                  {kat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grup 3: Tingkat Risiko */}
        <div className="bg-theme-surface2/50 p-3 rounded-lg border border-theme-border">
          <div className="text-[11px] font-semibold text-theme-textMuted mb-2">
            {lang === 'id' ? 'Tingkat Risiko' : 'Risk Level'} ({filter.tingkatRisiko.length}/{VALID_TINGKAT_RISIKO.length})
          </div>
          <div className="flex flex-wrap gap-1.5">
            {VALID_TINGKAT_RISIKO.map((risk: TingkatRisikoType) => {
              const active = filter.tingkatRisiko.includes(risk);
              let activeBadge = 'bg-[#1B2A22] text-white border-transparent';
              if (risk === 'Tinggi') activeBadge = 'bg-[#E5484D] text-white border-transparent';
              if (risk === 'Sedang') activeBadge = 'bg-[#F5A524] text-[#1B2A22] border-transparent font-semibold';
              if (risk === 'Rendah') activeBadge = 'bg-[#3FB68B] text-white border-transparent';

              return (
                <button
                  key={risk}
                  onClick={() => toggleTingkatRisiko(risk)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer border ${
                    active
                      ? `${activeBadge}`
                      : 'bg-theme-surface text-theme-textMuted border-theme-border hover:border-[#6D9F71]'
                  }`}
                >
                  {risk}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grup 4: Status */}
        <div className="bg-theme-surface2/50 p-3 rounded-lg border border-theme-border">
          <div className="text-[11px] font-semibold text-theme-textMuted mb-2">
            Status ({filter.status.length}/{VALID_STATUS.length})
          </div>
          <div className="flex flex-wrap gap-1.5">
            {VALID_STATUS.map((st: StatusType) => {
              const active = filter.status.includes(st);
              let activeBadge = 'bg-[#1B2A22] text-white border-transparent';
              if (st === 'Selesai') activeBadge = 'bg-[#3FB68B] text-white border-transparent';
              if (st === 'Proses') activeBadge = 'bg-[#6C8CF5] text-white border-transparent';
              if (st === 'Belum') activeBadge = 'bg-[#E5484D] text-white border-transparent';

              return (
                <button
                  key={st}
                  onClick={() => toggleStatus(st)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer border ${
                    active
                      ? `${activeBadge}`
                      : 'bg-theme-surface text-theme-textMuted border-theme-border hover:border-[#6D9F71]'
                  }`}
                >
                  {st}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
