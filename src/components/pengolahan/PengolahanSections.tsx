import React from 'react';
import {
  calculateStatusSummary,
  calculateCategoryBreakdown,
  calculateRiskBreakdown,
  calculateCombinations,
  calculateCrosstabCategoryRisk,
  calculateCrosstabLocationStatus
} from '../../lib/k3-calculations';
import { K3Finding } from '../../types/k3';
import { Activity, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface PengolahanSectionsProps {
  findings: K3Finding[];
}

export const PengolahanSections: React.FC<PengolahanSectionsProps> = ({ findings }) => {
  const { lang } = useLanguage();
  const status = calculateStatusSummary(findings);
  const categories = calculateCategoryBreakdown(findings);
  const risks = calculateRiskBreakdown(findings);
  const comb = calculateCombinations(findings);
  const crossCatRisk = calculateCrosstabCategoryRisk(findings);
  const crossLocStatus = calculateCrosstabLocationStatus(findings);

  const totalCatCount = categories.reduce((acc, c) => acc + c.jumlah, 0);
  const totalRiskCount = risks.reduce((acc, r) => acc + r.jumlah, 0);

  // Efektivitas penyelesaian tindak lanjut
  const completionRate = status.total > 0 ? ((status.selesai / status.total) * 100).toFixed(1) : '0';

  // Heatmap scale: transparent -> Secondary #6D9F71 / Primary #337357
  const getHeatmapBg = (val: number, max: number) => {
    if (val === 0) return 'bg-transparent text-theme-textSubtle';
    const ratio = max > 0 ? val / max : 0;
    if (ratio >= 0.7) return 'bg-[#337357] text-white font-bold';
    if (ratio >= 0.4) return 'bg-[#6D9F71]/55 text-theme-text font-semibold';
    return 'bg-[#6D9F71]/20 text-theme-text font-medium';
  };

  const maxCatRisk = Math.max(
    ...crossCatRisk.rows.flatMap(r => crossCatRisk.cols.map(c => crossCatRisk.data[r][c]))
  );

  const maxLocStatus = Math.max(
    ...crossLocStatus.rows.flatMap(r => crossLocStatus.cols.map(c => crossLocStatus.data[r][c]))
  );

  return (
    <div className="space-y-6">
      {/* 1. STATUS PENYELESAIAN TINDAK LANJUT (Different from Dashboard's 4 Risk Cards to prevent duplicate info) */}
      <div className="bg-theme-surface rounded-xl p-4 sm:p-5 border border-theme-border shadow-subtle">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h3 className="text-xs sm:text-sm font-bold text-theme-text uppercase tracking-wider flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#337357] dark:text-[#6D9F71]" />
            <span>{lang === 'id' ? 'Status Efektivitas Tindak Lanjut' : 'Follow-up Effectiveness Status'}</span>
          </h3>
          <span className="text-xs text-theme-textMuted font-medium">
            {lang === 'id' ? 'Tingkat Penyelesaian:' : 'Completion Rate:'}{' '}
            <strong className="text-[#337357] dark:text-[#6D9F71] font-bold">{completionRate}%</strong>
          </span>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-theme-surface2 rounded-full h-2 mb-4 overflow-hidden flex">
          <div
            className="bg-[#3FB68B] h-full transition-all duration-300"
            style={{ width: `${status.total > 0 ? (status.selesai / status.total) * 100 : 0}%` }}
            title={`Selesai: ${status.selesai}`}
          />
          <div
            className="bg-[#6C8CF5] h-full transition-all duration-300"
            style={{ width: `${status.total > 0 ? (status.proses / status.total) * 100 : 0}%` }}
            title={`Proses: ${status.proses}`}
          />
          <div
            className="bg-[#E5484D] h-full transition-all duration-300"
            style={{ width: `${status.total > 0 ? (status.belum / status.total) * 100 : 0}%` }}
            title={`Belum: ${status.belum}`}
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 bg-theme-surface2/60 rounded-lg border border-theme-border text-center">
            <span className="text-[11px] font-medium text-theme-textMuted block">
              {lang === 'id' ? 'Total Terdata' : 'Total Recorded'}
            </span>
            <span className="text-xl sm:text-2xl font-bold text-theme-text mt-0.5 block">{status.total}</span>
          </div>

          <div className="p-3 bg-[#3FB68B]/10 rounded-lg border border-[#3FB68B]/25 text-center">
            <span className="text-[11px] font-medium text-[#1B664B] dark:text-[#6FE6BB] flex items-center justify-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-[#3FB68B]" /> {lang === 'id' ? 'Selesai' : 'Completed'}
            </span>
            <span className="text-xl sm:text-2xl font-bold text-[#1B664B] dark:text-[#6FE6BB] mt-0.5 block">{status.selesai}</span>
          </div>

          <div className="p-3 bg-[#6C8CF5]/10 rounded-lg border border-[#6C8CF5]/25 text-center">
            <span className="text-[11px] font-medium text-[#2A4EB8] dark:text-[#9BB7FF] flex items-center justify-center gap-1">
              <Clock className="w-3 h-3 text-[#6C8CF5]" /> {lang === 'id' ? 'Dalam Proses' : 'In Progress'}
            </span>
            <span className="text-xl sm:text-2xl font-bold text-[#2A4EB8] dark:text-[#9BB7FF] mt-0.5 block">{status.proses}</span>
          </div>

          <div className="p-3 bg-[#E5484D]/10 rounded-lg border border-[#E5484D]/25 text-center">
            <span className="text-[11px] font-medium text-[#C5282D] dark:text-[#FF8A8E] flex items-center justify-center gap-1">
              <AlertCircle className="w-3 h-3 text-[#E5484D]" /> {lang === 'id' ? 'Belum Ditangani' : 'Pending'}
            </span>
            <span className="text-xl sm:text-2xl font-bold text-[#C5282D] dark:text-[#FF8A8E] mt-0.5 block">{status.belum}</span>
          </div>
        </div>
      </div>

      {/* 2. REKAP KATEGORI & REKAP TINGKAT RISIKO */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Rekap Berdasarkan Kategori */}
        <div className="bg-theme-surface rounded-xl p-4 sm:p-5 border border-theme-border shadow-subtle">
          <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-theme-text mb-3 flex items-center justify-between">
            <span>{lang === 'id' ? 'Rekap Berdasarkan Kategori' : 'Summary by Category'}</span>
            <span className="text-xs text-theme-textMuted font-normal">
              {lang === 'id' ? 'Normalisasi Ergonomi' : 'Normalized Ergonomics'}
            </span>
          </h3>

          <div className="overflow-x-auto rounded-lg border border-theme-border">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-theme-surface2/80 text-theme-textMuted font-semibold uppercase text-[11px] tracking-wider border-b border-theme-border">
                <tr>
                  <th className="py-2.5 px-4">{lang === 'id' ? 'Kategori' : 'Category'}</th>
                  <th className="py-2.5 px-4 text-center">{lang === 'id' ? 'Jumlah' : 'Count'}</th>
                  <th className="py-2.5 px-4 text-right">{lang === 'id' ? 'Persentase' : 'Percentage'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-theme-borderSubtle">
                {categories.map(c => (
                  <tr key={c.kategori} className="hover:bg-[#E27396]/[0.06] transition-colors">
                    <td className="py-2.5 px-4 font-medium text-theme-text">
                      {c.kategori}
                    </td>
                    <td className="py-2.5 px-4 text-center font-semibold text-theme-text">
                      {c.jumlah}
                    </td>
                    <td className="py-2.5 px-4 text-right font-medium text-theme-textMuted">
                      {c.persentaseLabel}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-theme-surface2/60 font-bold border-t border-theme-border">
                <tr>
                  <td className="py-2.5 px-4 text-theme-text">Total</td>
                  <td className="py-2.5 px-4 text-center text-theme-text">{totalCatCount}</td>
                  <td className="py-2.5 px-4 text-right text-theme-text">
                    {totalCatCount > 0 ? '100%' : '0%'}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Rekap Tingkat Risiko */}
        <div className="bg-theme-surface rounded-xl p-4 sm:p-5 border border-theme-border shadow-subtle">
          <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-theme-text mb-3 flex items-center justify-between">
            <span>{lang === 'id' ? 'Rekap Tingkat Risiko' : 'Risk Level Summary'}</span>
            <span className="text-xs text-theme-textMuted font-normal">
              {lang === 'id' ? 'Tinggi, Sedang, Rendah' : 'High, Medium, Low'}
            </span>
          </h3>

          <div className="overflow-x-auto rounded-lg border border-theme-border">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-theme-surface2/80 text-theme-textMuted font-semibold uppercase text-[11px] tracking-wider border-b border-theme-border">
                <tr>
                  <th className="py-2.5 px-4">{lang === 'id' ? 'Tingkat Risiko' : 'Risk Level'}</th>
                  <th className="py-2.5 px-4 text-center">{lang === 'id' ? 'Jumlah' : 'Count'}</th>
                  <th className="py-2.5 px-4 text-right">{lang === 'id' ? 'Persentase' : 'Percentage'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-theme-borderSubtle">
                {risks.map(r => (
                  <tr key={r.tingkatRisiko} className="hover:bg-[#E27396]/[0.06] transition-colors">
                    <td className="py-2.5 px-4 font-medium text-theme-text flex items-center gap-2">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          r.tingkatRisiko === 'Tinggi'
                            ? 'bg-[#E5484D]'
                            : r.tingkatRisiko === 'Sedang'
                            ? 'bg-[#F5A524]'
                            : 'bg-[#3FB68B]'
                        }`}
                      />
                      {r.tingkatRisiko}
                    </td>
                    <td className="py-2.5 px-4 text-center font-semibold text-theme-text">
                      {r.jumlah}
                    </td>
                    <td className="py-2.5 px-4 text-right font-medium text-theme-textMuted">
                      {r.persentaseLabel}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-theme-surface2/60 font-bold border-t border-theme-border">
                <tr>
                  <td className="py-2.5 px-4 text-theme-text">Total</td>
                  <td className="py-2.5 px-4 text-center text-theme-text">{totalRiskCount}</td>
                  <td className="py-2.5 px-4 text-right text-theme-text">
                    {totalRiskCount > 0 ? '100%' : '0%'}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>

      {/* 3. ANALISIS KOMBINASI */}
      <div className="bg-theme-surface rounded-xl p-4 sm:p-5 border border-theme-border shadow-subtle">
        <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-theme-text mb-4">
          {lang === 'id' ? 'Analisis Kombinasi Temuan' : 'Combined Findings Analysis'}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="p-3.5 bg-[#E5484D]/[0.06] rounded-lg border border-[#E5484D]/25">
            <span className="text-xs font-semibold text-[#C5282D] dark:text-[#FF8A8E] block">
              {lang === 'id' ? 'Biologis + Risiko Tinggi' : 'Biological + High Risk'}
            </span>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-2xl font-bold text-[#C5282D] dark:text-[#FF8A8E]">
                {comb.biologisTinggi}
              </span>
              <span className="text-[11px] text-theme-textMuted font-medium">
                {lang === 'id' ? 'Prioritas K3' : 'OHS Priority'}
              </span>
            </div>
          </div>

          <div className="p-3.5 bg-[#F5A524]/[0.08] rounded-lg border border-[#F5A524]/30">
            <span className="text-xs font-semibold text-[#9E6200] dark:text-[#FFC875] block">
              {lang === 'id' ? 'Ergonomi + Risiko Sedang' : 'Ergonomic + Medium Risk'}
            </span>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-2xl font-bold text-[#9E6200] dark:text-[#FFC875]">
                {comb.ergonomiSedang}
              </span>
              <span className="text-[11px] text-theme-textMuted font-medium">
                {lang === 'id' ? 'Ergonomi Kerja' : 'Work Ergonomics'}
              </span>
            </div>
          </div>

          <div className="p-3.5 bg-[#6C8CF5]/[0.08] rounded-lg border border-[#6C8CF5]/30">
            <span className="text-xs font-semibold text-[#2A4EB8] dark:text-[#9BB7FF] block">
              {lang === 'id' ? 'Ruang Pelayanan + Proses' : 'Service Room + In Progress'}
            </span>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-2xl font-bold text-[#2A4EB8] dark:text-[#9BB7FF]">
                {comb.ruangPelayananProses}
              </span>
              <span className="text-[11px] text-theme-textMuted font-medium">
                {lang === 'id' ? 'Pengerjaan' : 'Ongoing'}
              </span>
            </div>
          </div>

          <div className="p-3.5 bg-[#E27396]/15 rounded-lg border border-[#E27396]/50">
            <span className="text-xs font-semibold text-[#1B2A22] dark:text-[#EA9AB2] block">
              {lang === 'id' ? 'Area Tunggu + Risiko Tinggi' : 'Waiting Area + High Risk'}
            </span>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-2xl font-bold text-[#1B2A22] dark:text-[#EA9AB2]">
                {comb.areaTungguTinggi}
              </span>
              <span className="text-[11px] text-theme-textMuted font-medium">
                {lang === 'id' ? 'Area Publik' : 'Public Area'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 4. CROSSTAB DENGAN HEATMAP (Transparan -> Secondary/Primary green, Totals in Primary low opacity) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Crosstab 1: Kategori x Risiko */}
        <div className="bg-theme-surface rounded-xl p-4 sm:p-5 border border-theme-border shadow-subtle">
          <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-theme-text mb-3">
            {lang === 'id' ? 'Tabel Silang: Kategori × Tingkat Risiko' : 'Crosstab: Category × Risk Level'}
          </h3>

          <div className="overflow-x-auto rounded-lg border border-theme-border">
            <table className="w-full text-xs sm:text-sm text-center">
              <thead className="bg-theme-surface2/80 text-theme-textMuted font-semibold uppercase text-[11px] tracking-wider border-b border-theme-border">
                <tr>
                  <th className="py-2.5 px-3 text-left">{lang === 'id' ? 'Kategori' : 'Category'}</th>
                  {crossCatRisk.cols.map(c => (
                    <th key={c} className="py-2.5 px-3">{c}</th>
                  ))}
                  {/* Total column */}
                  <th className="py-2.5 px-3 bg-[#337357]/15 dark:bg-[#337357]/30 text-theme-text">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-theme-borderSubtle">
                {crossCatRisk.rows.map(r => (
                  <tr key={r} className="hover:bg-[#E27396]/[0.06] transition-colors">
                    <td className="py-2 px-3 text-left font-medium text-theme-text">
                      {r}
                    </td>
                    {crossCatRisk.cols.map(c => {
                      const val = crossCatRisk.data[r][c];
                      return (
                        <td
                          key={c}
                          className={`py-2 px-3 ${getHeatmapBg(val, maxCatRisk)}`}
                        >
                          {val}
                        </td>
                      );
                    })}
                    {/* Row total */}
                    <td className="py-2 px-3 font-semibold bg-[#337357]/15 dark:bg-[#337357]/30 text-theme-text">
                      {crossCatRisk.rowTotals[r]}
                    </td>
                  </tr>
                ))}
              </tbody>
              {/* Table footer / Column totals */}
              <tfoot className="border-t border-theme-border font-bold bg-[#337357]/15 dark:bg-[#337357]/30 text-theme-text">
                <tr>
                  <td className="py-2.5 px-3 text-left">Total</td>
                  {crossCatRisk.cols.map(c => (
                    <td key={c} className="py-2.5 px-3">
                      {crossCatRisk.colTotals[c]}
                    </td>
                  ))}
                  <td className="py-2.5 px-3 bg-[#337357]/25 dark:bg-[#337357]/45 text-theme-text">
                    {crossCatRisk.grandTotal}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Crosstab 2: Lokasi x Status */}
        <div className="bg-theme-surface rounded-xl p-4 sm:p-5 border border-theme-border shadow-subtle">
          <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-theme-text mb-3">
            {lang === 'id' ? 'Tabel Silang: Lokasi × Status Tindak Lanjut' : 'Crosstab: Location × Follow-up Status'}
          </h3>

          <div className="overflow-x-auto rounded-lg border border-theme-border">
            <table className="w-full text-xs sm:text-sm text-center">
              <thead className="bg-theme-surface2/80 text-theme-textMuted font-semibold uppercase text-[11px] tracking-wider border-b border-theme-border">
                <tr>
                  <th className="py-2.5 px-3 text-left">{lang === 'id' ? 'Lokasi' : 'Location'}</th>
                  {crossLocStatus.cols.map(c => (
                    <th key={c} className="py-2.5 px-3">{c}</th>
                  ))}
                  {/* Total column */}
                  <th className="py-2.5 px-3 bg-[#337357]/15 dark:bg-[#337357]/30 text-theme-text">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-theme-borderSubtle">
                {crossLocStatus.rows.map(r => (
                  <tr key={r} className="hover:bg-[#E27396]/[0.06] transition-colors">
                    <td className="py-2 px-3 text-left font-medium text-theme-text">
                      {r}
                    </td>
                    {crossLocStatus.cols.map(c => {
                      const val = crossLocStatus.data[r][c];
                      return (
                        <td
                          key={c}
                          className={`py-2 px-3 ${getHeatmapBg(val, maxLocStatus)}`}
                        >
                          {val}
                        </td>
                      );
                    })}
                    {/* Row total */}
                    <td className="py-2 px-3 font-semibold bg-[#337357]/15 dark:bg-[#337357]/30 text-theme-text">
                      {crossLocStatus.rowTotals[r]}
                    </td>
                  </tr>
                ))}
              </tbody>
              {/* Table footer / Column totals */}
              <tfoot className="border-t border-theme-border font-bold bg-[#337357]/15 dark:bg-[#337357]/30 text-theme-text">
                <tr>
                  <td className="py-2.5 px-3 text-left">Total</td>
                  {crossLocStatus.cols.map(c => (
                    <td key={c} className="py-2.5 px-3">
                      {crossLocStatus.colTotals[c]}
                    </td>
                  ))}
                  <td className="py-2.5 px-3 bg-[#337357]/25 dark:bg-[#337357]/45 text-theme-text">
                    {crossLocStatus.grandTotal}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
