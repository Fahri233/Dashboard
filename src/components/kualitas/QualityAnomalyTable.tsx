import React, { useState } from 'react';
import {
  ShieldAlert,
  AlertTriangle,
  Info,
  CheckCircle,
  Wrench,
  Sparkles,
  Lock
} from 'lucide-react';
import { detectDataQualityAnomalies } from '../../lib/data-quality';
import { useK3Data } from '../../context/K3DataContext';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { K3Finding, QualityAnomaly } from '../../types/k3';
import { FindingFormModal } from '../database/FindingFormModal';
import { Button } from '../common/Button';
import { useToast } from '../../context/ToastContext';

export const QualityAnomalyTable: React.FC = () => {
  const { findings, updateFinding } = useK3Data();
  const { isAdmin, openLoginModal } = useAuth();
  const { lang } = useLanguage();
  const { showToast } = useToast();
  const anomalies = detectDataQualityAnomalies(findings);

  const [editingFinding, setEditingFinding] = useState<K3Finding | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleFix = (anomaly: QualityAnomaly) => {
    const target = findings.find(f => f.no === anomaly.findingNo);
    if (target) {
      setEditingFinding(target);
      setIsFormOpen(true);
    }
  };

  const getSeverityBadge = (sev: QualityAnomaly['severity']) => {
    switch (sev) {
      case 'error':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg text-xs font-semibold bg-[#E5484D]/10 text-[#C5282D] dark:text-[#FF8A8E] border border-[#E5484D]/30">
            <ShieldAlert className="w-3.5 h-3.5 text-[#E5484D]" />
            Error
          </span>
        );
      case 'warning':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg text-xs font-semibold bg-[#F5A524]/15 text-[#9E6200] dark:text-[#FFC875] border border-[#F5A524]/30">
            <AlertTriangle className="w-3.5 h-3.5 text-[#F5A524]" />
            {lang === 'id' ? 'Peringatan' : 'Warning'}
          </span>
        );
      case 'info':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg text-xs font-semibold bg-[#6C8CF5]/15 text-[#2A4EB8] dark:bg-[#6C8CF5]/20 dark:text-[#9BB7FF] border border-[#6C8CF5]/35">
            <Info className="w-3.5 h-3.5 text-[#6C8CF5]" />
            {lang === 'id' ? 'Normalisasi / Info' : 'Normalized / Info'}
          </span>
        );
    }
  };

  const totalAnomalies = anomalies.length;
  const warningCount = anomalies.filter(a => a.severity === 'warning').length;
  const infoCount = anomalies.filter(a => a.severity === 'info').length;

  return (
    <div className="space-y-6">
      {/* Overview Cards - Clean layout without heavy decorative icon boxes */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-theme-surface p-4 sm:p-5 rounded-xl border border-theme-border shadow-subtle flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-theme-textMuted block">
              {lang === 'id' ? 'Total Isu Terdeteksi' : 'Total Detected Issues'}
            </span>
            <div className="text-2xl font-bold text-theme-text mt-1">
              {totalAnomalies} {lang === 'id' ? 'Catatan' : 'Records'}
            </div>
          </div>
          <ShieldAlert className="w-5 h-5 text-[#337357] dark:text-[#6D9F71]" />
        </div>

        <div className="bg-theme-surface p-4 sm:p-5 rounded-xl border border-theme-border shadow-subtle flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-theme-textMuted block">
              {lang === 'id' ? 'Peringatan Kritis' : 'Critical Warnings'}
            </span>
            <div className="text-2xl font-bold text-[#E5484D] mt-1">
              {warningCount} {lang === 'id' ? 'Perlu Ditinjau' : 'Need Review'}
            </div>
          </div>
          <AlertTriangle className="w-5 h-5 text-[#E5484D]" />
        </div>

        <div className="bg-theme-surface p-4 sm:p-5 rounded-xl border border-theme-border shadow-subtle flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-theme-textMuted block">
              {lang === 'id' ? 'Dinormalisasi Otomatis' : 'Auto-Normalized'}
            </span>
            <div className="text-2xl font-bold text-[#337357] dark:text-[#6D9F71] mt-1">
              {infoCount} {lang === 'id' ? 'Dibenahi' : 'Fixed'}
            </div>
          </div>
          <Sparkles className="w-5 h-5 text-[#337357] dark:text-[#6D9F71]" />
        </div>
      </div>

      {/* Rules Explanatory Banner */}
      <div className="bg-theme-surface2/60 p-4 sm:p-5 rounded-xl border border-theme-border text-xs sm:text-sm text-theme-text">
        <h4 className="font-bold text-theme-text uppercase tracking-wider mb-2 flex items-center gap-2">
          <Info className="w-4 h-4 text-[#337357] dark:text-[#6D9F71]" />
          <span>
            {lang === 'id' ? 'Aturan Audit & Integritas Kualitas Data' : 'Data Quality & Integrity Audit Rules'}
          </span>
        </h4>
        <ul className="list-disc list-inside space-y-1 text-theme-textMuted">
          {lang === 'id' ? (
            <>
              <li>
                <strong>Normalisasi Kategori:</strong> Typo <code>"Egronomi"</code> otomatis dinormalisasi menjadi <code>"Ergonomi"</code> agar perhitungan pivot &amp; rekap kategori akurat.
              </li>
              <li>
                <strong>Pembersihan Spasi:</strong> Whitespace di akhir/awal teks (seperti <code>"pengaturan "</code>) dibersihkan dengan aman di lapisan data.
              </li>
              <li>
                <strong>Pendeteksian Masa Depan:</strong> Menandai tanggal temuan di masa mendatang (seperti No 22 tahun 2027) untuk diverifikasi ulang oleh pengguna.
              </li>
              <li>
                <strong>Heuristik Bahaya vs Kategori:</strong> Bahaya fisik terpeleset (Kepleset) terdeteksi berada di kategori Biologis.
              </li>
            </>
          ) : (
            <>
              <li>
                <strong>Category Normalization:</strong> Typo <code>"Egronomi"</code> is automatically normalized to <code>"Ergonomi"</code> for accurate pivot &amp; category summaries.
              </li>
              <li>
                <strong>Whitespace Trimming:</strong> Trailing/leading whitespace (e.g., <code>"pengaturan "</code>) is safely cleaned at the data layer.
              </li>
              <li>
                <strong>Future Date Detection:</strong> Flags future finding dates (such as No. 22 in 2027) for user re-verification.
              </li>
              <li>
                <strong>Hazard vs Category Heuristic:</strong> Physical slip hazard (Kepleset) detected under Biological category.
              </li>
            </>
          )}
        </ul>
      </div>

      {/* Anomaly Table */}
      <div className="bg-theme-surface rounded-xl shadow-subtle border border-theme-border overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-theme-border">
          <h3 className="text-sm sm:text-base font-bold text-theme-text">
            {lang === 'id' ? 'Daftar Temuan dan Audit Kualitas Data' : 'Findings & Data Quality Audit List'}
          </h3>
          <p className="text-xs text-theme-textMuted mt-0.5">
            {lang === 'id'
              ? 'Setiap catatan memuat nomor temuan, pesan anomali, perbandingan nilai asli vs nilai setelah normalisasi, serta tombol tindakan.'
              : 'Each record lists finding number, anomaly message, raw vs normalized value comparison, and action button.'}
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-theme-surface2/80 text-theme-textMuted font-semibold uppercase text-[11px] tracking-wider border-b border-theme-borderSubtle">
              <tr>
                <th className="py-2.5 px-4">{lang === 'id' ? 'Tingkat' : 'Severity'}</th>
                <th className="py-2.5 px-4 text-center">{lang === 'id' ? 'No Temuan' : 'Finding No.'}</th>
                <th className="py-2.5 px-4">{lang === 'id' ? 'Kolom / Field' : 'Field'}</th>
                <th className="py-2.5 px-4">{lang === 'id' ? 'Deskripsi Audit' : 'Audit Description'}</th>
                <th className="py-2.5 px-4">{lang === 'id' ? 'Nilai Asli (Raw)' : 'Raw Value'}</th>
                <th className="py-2.5 px-4">{lang === 'id' ? 'Nilai Saat Ini' : 'Current Value'}</th>
                <th className="py-2.5 px-4 text-center">{lang === 'id' ? 'Aksi' : 'Action'}</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-theme-borderSubtle">
              {anomalies.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-theme-textMuted">
                    <CheckCircle className="w-8 h-8 text-[#3FB68B] mx-auto mb-2" />
                    Seluruh data berkualitas prima! Tidak ada anomali atau peringatan terdeteksi.
                  </td>
                </tr>
              ) : (
                anomalies.map(anom => (
                  <tr key={anom.id} className="hover:bg-[#E27396]/[0.06] transition-colors">
                    <td className="py-3 px-4 whitespace-nowrap">
                      {getSeverityBadge(anom.severity)}
                    </td>

                    <td className="py-3 px-4 text-center font-bold text-theme-text">
                      #{anom.findingNo}
                    </td>

                    <td className="py-3 px-4 font-semibold text-theme-text whitespace-nowrap">
                      {anom.field}
                    </td>

                    <td className="py-3 px-4 text-theme-textMuted max-w-sm">
                      {anom.message}
                    </td>

                    {/* Nilai Asli: soft accent tint */}
                    <td className="py-3 px-4">
                      <span className="font-mono text-xs text-[#1B2A22] dark:text-white bg-[#EA9AB2]/30 dark:bg-[#E27396]/25 px-2 py-1 rounded-md inline-block">
                        {anom.originalValue}
                      </span>
                    </td>

                    {/* Nilai Saat Ini: secondary green tint */}
                    <td className="py-3 px-4">
                      <span className="font-mono text-xs text-[#337357] dark:text-white bg-[#6D9F71]/20 dark:bg-[#337357]/40 px-2 py-1 rounded-md font-semibold inline-block">
                        {anom.currentValue}
                      </span>
                    </td>

                    <td className="py-3 px-4 text-center whitespace-nowrap">
                      {isAdmin ? (
                        <Button
                          size="sm"
                          variant="secondary"
                          icon={<Wrench className="w-3.5 h-3.5 text-[#337357] dark:text-[#6D9F71]" />}
                          onClick={() => handleFix(anom)}
                        >
                          {lang === 'id' ? 'Perbaiki' : 'Fix'}
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          variant="secondary"
                          icon={<Lock className="w-3.5 h-3.5 text-theme-textMuted" />}
                          onClick={openLoginModal}
                          title="Masuk sebagai Admin untuk memperbaiki data"
                        >
                          Admin
                        </Button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Form Modal */}
      <FindingFormModal
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingFinding(null);
        }}
        initialData={editingFinding}
        nextNo={findings.length + 1}
        onSubmit={async data => {
          if (editingFinding) {
            try {
              await updateFinding({ ...data, id: editingFinding.id });
              showToast(`Data temuan #${editingFinding.no} berhasil diperbaiki!`, 'success');
            } catch (err: any) {
              showToast(err?.message || 'Gagal memperbarui data', 'error');
            }
          }
        }}
      />
    </div>
  );
};
