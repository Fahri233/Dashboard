import React from 'react';
import { AlertTriangle, AlertCircle, CheckCircle2, ClipboardList } from 'lucide-react';
import { calculateKPI } from '../../lib/k3-calculations';
import { K3Finding } from '../../types/k3';
import { useLanguage } from '../../context/LanguageContext';

interface KPICardsProps {
  findings: K3Finding[];
}

export const KPICards: React.FC<KPICardsProps> = ({ findings }) => {
  const { lang } = useLanguage();
  const kpi = calculateKPI(findings);
  const total = kpi.totalTemuan;

  const cards = [
    {
      title: lang === 'id' ? 'Total Temuan' : 'Total Findings',
      value: kpi.totalTemuan,
      subtext: lang === 'id' ? 'Seluruh temuan terfilter' : 'All filtered findings',
      icon: <ClipboardList className="w-4 h-4 text-[#337357] dark:text-[#6D9F71]" />,
      iconBg: 'bg-[#FFDBE5]/70 dark:bg-[#337357]/30',
      topBorder: 'border-t-2 border-t-[#337357]',
      valueColor: 'text-[#337357] dark:text-white',
    },
    {
      title: lang === 'id' ? 'Risiko Tinggi' : 'High Risk',
      value: kpi.risikoTinggi,
      subtext: total > 0 ? `${((kpi.risikoTinggi / total) * 100).toFixed(1).replace('.', ',')}% ${lang === 'id' ? 'dari total' : 'of total'}` : '0%',
      icon: <AlertTriangle className="w-4 h-4 text-[#E5484D]" />,
      iconBg: 'bg-[#E5484D]/10',
      topBorder: 'border-t-2 border-t-[#E5484D]',
      valueColor: 'text-[#E5484D]',
    },
    {
      title: lang === 'id' ? 'Risiko Sedang' : 'Medium Risk',
      value: kpi.risikoSedang,
      subtext: total > 0 ? `${((kpi.risikoSedang / total) * 100).toFixed(1).replace('.', ',')}% ${lang === 'id' ? 'dari total' : 'of total'}` : '0%',
      icon: <AlertCircle className="w-4 h-4 text-[#F5A524]" />,
      iconBg: 'bg-[#F5A524]/15',
      topBorder: 'border-t-2 border-t-[#F5A524]',
      valueColor: 'text-[#F5A524]',
    },
    {
      title: lang === 'id' ? 'Risiko Rendah' : 'Low Risk',
      value: kpi.risikoRendah,
      subtext: total > 0 ? `${((kpi.risikoRendah / total) * 100).toFixed(1).replace('.', ',')}% ${lang === 'id' ? 'dari total' : 'of total'}` : '0%',
      icon: <CheckCircle2 className="w-4 h-4 text-[#3FB68B]" />,
      iconBg: 'bg-[#3FB68B]/15',
      topBorder: 'border-t-2 border-t-[#3FB68B]',
      valueColor: 'text-[#3FB68B]',
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map(card => (
        <div
          key={card.title}
          className={`bg-theme-surface rounded-xl p-4 sm:p-5 border border-theme-border ${card.topBorder} shadow-subtle transition-colors`}
        >
          {/* Top row: title & soft icon badge */}
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-theme-textMuted">
              {card.title}
            </span>
            <div className={`p-1.5 rounded-lg ${card.iconBg}`}>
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
