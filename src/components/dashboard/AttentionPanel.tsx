import React from 'react';
import { AlertTriangle, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getAttentionFindings } from '../../lib/k3-calculations';
import { K3Finding } from '../../types/k3';
import { Badge } from '../common/Badge';
import { useLanguage } from '../../context/LanguageContext';

interface AttentionPanelProps {
  findings: K3Finding[];
}

export const AttentionPanel: React.FC<AttentionPanelProps> = ({ findings }) => {
  const { lang } = useLanguage();
  const urgentFindings = getAttentionFindings(findings);

  if (urgentFindings.length === 0) {
    return null;
  }

  return (
    <div className="bg-[#FFDBE5] dark:bg-[#2E1E24] rounded-xl p-4 sm:p-5 border border-[#E27396] shadow-subtle mb-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 text-[#A61B20] dark:text-[#FF8A8E]">
          <AlertTriangle className="w-4 h-4 shrink-0 text-[#A61B20] dark:text-[#FF8A8E]" />
          <h3 className="text-xs sm:text-sm font-bold tracking-tight uppercase">
            {lang === 'id'
              ? `Perlu Perhatian (${urgentFindings.length} Temuan Risiko Tinggi Belum Selesai)`
              : `Needs Attention (${urgentFindings.length} Unresolved High-Risk Findings)`}
          </h3>
        </div>
        <Link
          to="/database"
          className="text-xs font-semibold text-[#A61B20] dark:text-[#FF8A8E] hover:underline flex items-center gap-1"
        >
          <span>{lang === 'id' ? 'Kelola di Database' : 'Manage in Database'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {urgentFindings.map(f => (
          <div
            key={f.id}
            className="bg-theme-surface p-3.5 rounded-lg border border-theme-border hover:border-[#E27396] transition-colors"
          >
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-xs font-medium text-theme-textMuted flex items-center gap-1">
                <Clock className="w-3 h-3 text-[#E5484D]" />
                {f.tanggal}
              </span>
              <div className="flex items-center gap-1.5">
                <Badge type="risiko" value={f.tingkatRisiko} size="sm" />
                <Badge type="status" value={f.status} size="sm" />
              </div>
            </div>

            <div className="text-xs sm:text-sm font-semibold text-theme-text line-clamp-1 mb-1">
              {f.potensiBahaya}
            </div>

            <div className="text-[11px] text-theme-textMuted flex items-center justify-between">
              <span>{f.lokasi}</span>
              <span className="text-theme-textSubtle">({f.aktivitas})</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
