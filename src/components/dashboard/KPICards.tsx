import React from 'react';
import { AlertTriangle, AlertCircle, CheckCircle2, ClipboardList } from 'lucide-react';
import { calculateKPI } from '../../lib/k3-calculations';
import { K3Finding } from '../../types/k3';

interface KPICardsProps {
  findings: K3Finding[];
}

export const KPICards: React.FC<KPICardsProps> = ({ findings }) => {
  const kpi = calculateKPI(findings);
  const total = kpi.totalTemuan;

  const cards = [
    {
      title: 'Total Temuan',
      value: kpi.totalTemuan,
      subtext: 'Seluruh temuan terfilter',
      icon: <ClipboardList className="w-4 h-4 text-theme-textMuted" />,
      valueColor: 'text-[#337357] dark:text-white',
      highlightLabel: 'Aktif'
    },
    {
      title: 'Risiko Tinggi',
      value: kpi.risikoTinggi,
      subtext: total > 0 ? `${((kpi.risikoTinggi / total) * 100).toFixed(1).replace('.', ',')}% dari total` : '0%',
      icon: <AlertTriangle className="w-4 h-4 text-[#E5484D]" />,
      valueColor: 'text-[#E5484D]',
      highlightLabel: 'Prioritas'
    },
    {
      title: 'Risiko Sedang',
      value: kpi.risikoSedang,
      subtext: total > 0 ? `${((kpi.risikoSedang / total) * 100).toFixed(1).replace('.', ',')}% dari total` : '0%',
      icon: <AlertCircle className="w-4 h-4 text-[#F5A524]" />,
      valueColor: 'text-[#F5A524]',
      highlightLabel: 'Pantau'
    },
    {
      title: 'Risiko Rendah',
      value: kpi.risikoRendah,
      subtext: total > 0 ? `${((kpi.risikoRendah / total) * 100).toFixed(1).replace('.', ',')}% dari total` : '0%',
      icon: <CheckCircle2 className="w-4 h-4 text-[#3FB68B]" />,
      valueColor: 'text-[#3FB68B]',
      highlightLabel: 'Terkendali'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map(card => (
        <div
          key={card.title}
          className="bg-theme-surface rounded-xl p-4 sm:p-5 border border-theme-border shadow-subtle transition-colors relative"
        >
          {/* Top row: title & clean icon without heavy box */}
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-theme-textMuted">
              {card.title}
            </span>
            <div className="flex items-center gap-1.5">
              {/* Accent highlight element per card */}
              <span className="w-1.5 h-1.5 rounded-full bg-[#E27396]" title={card.highlightLabel} />
              {card.icon}
            </div>
          </div>

          {/* Main numeric value */}
          <div className="flex items-baseline justify-between mt-2">
            <span className={`text-2xl sm:text-3xl font-bold tracking-tight ${card.valueColor}`}>
              {card.value}
            </span>
            <span className="text-xs text-theme-textSubtle font-medium">
              {card.subtext}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};
