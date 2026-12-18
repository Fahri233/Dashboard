import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { K3Finding } from '../../types/k3';
import { getRecentFindings } from '../../lib/k3-calculations';
import { Badge } from '../common/Badge';
import { useLanguage } from '../../context/LanguageContext';

interface RecentFindingsTableProps {
  findings: K3Finding[];
}

export const RecentFindingsTable: React.FC<RecentFindingsTableProps> = ({ findings }) => {
  const { lang } = useLanguage();
  const recentFindings = getRecentFindings(findings, 10);

  return (
    <div className="bg-theme-surface rounded-xl p-4 sm:p-5 border border-theme-border shadow-subtle">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#337357] dark:text-[#6D9F71]" />
            <h3 className="text-sm sm:text-base font-bold text-theme-text uppercase tracking-wider">
              {lang === 'id' ? 'Temuan Terbaru' : 'Recent Findings'}
            </h3>
          </div>
          <p className="text-xs text-theme-textMuted mt-0.5">
            {lang === 'id'
              ? '10 temuan terakhir (diurutkan dari tanggal paling baru, tanpa baris kosong)'
              : 'Latest 10 findings (sorted by newest date, no blank rows)'}
          </p>
        </div>

        <Link
          to="/database"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-theme-surface2 hover:bg-[#EA9AB2]/15 text-theme-text border border-theme-border transition-colors"
        >
          <span>{lang === 'id' ? `Lihat semua (${findings.length})` : `View all (${findings.length})`}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="overflow-x-auto rounded-lg border border-theme-border">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-theme-surface2/80 text-theme-textMuted font-semibold uppercase text-[11px] tracking-wider border-b border-theme-borderSubtle">
            <tr>
              <th className="py-2.5 px-3.5">{lang === 'id' ? 'Tanggal' : 'Date'}</th>
              <th className="py-2.5 px-3.5">{lang === 'id' ? 'Aktivitas' : 'Activity'}</th>
              <th className="py-2.5 px-3.5">{lang === 'id' ? 'Potensi Bahaya' : 'Hazard Potential'}</th>
              <th className="py-2.5 px-3.5">{lang === 'id' ? 'Kategori' : 'Category'}</th>
              <th className="py-2.5 px-3.5">{lang === 'id' ? 'Tingkat Risiko' : 'Risk Level'}</th>
              <th className="py-2.5 px-3.5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-theme-borderSubtle">
            {recentFindings.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-8 text-center text-theme-textMuted text-xs sm:text-sm">
                  Tidak ada data temuan yang cocok dengan filter saat ini.
                </td>
              </tr>
            ) : (
              recentFindings.map(item => (
                <tr
                  key={item.id}
                  className="hover:bg-[#E27396]/[0.06] transition-colors"
                >
                  <td className="py-2.5 px-4 font-medium text-theme-text whitespace-nowrap">
                    {item.tanggal}
                  </td>
                  <td className="py-2.5 px-4 text-theme-textMuted">
                    {item.aktivitas}
                  </td>
                  <td className="py-2.5 px-4 font-medium text-theme-text">
                    {item.potensiBahaya}
                  </td>
                  <td className="py-2.5 px-4">
                    <Badge type="kategori" value={item.kategori} size="sm" />
                  </td>
                  <td className="py-2.5 px-4">
                    <Badge type="risiko" value={item.tingkatRisiko} size="sm" />
                  </td>
                  <td className="py-2.5 px-4">
                    <Badge type="status" value={item.status} size="sm" />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
