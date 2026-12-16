import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LabelList,
  Cell
} from 'recharts';
import { calculateCategoryBreakdown } from '../../lib/k3-calculations';
import { K3Finding, KategoriType } from '../../types/k3';
import { useFilter } from '../../context/FilterContext';
import { useLanguage } from '../../context/LanguageContext';

interface CategoryBarChartProps {
  findings: K3Finding[];
}

const CATEGORY_COLORS: Record<KategoriType, string> = {
  Ergonomi: '#E27396',    // Accent pink
  Biologis: '#6D9F71',    // Secondary green
  Fisik: '#337357',       // Primary green
  Psikososial: '#EA9AB2', // Soft accent pink
  Kimia: '#9CA3AF'        // Soft neutral gray
};

export const CategoryBarChart: React.FC<CategoryBarChartProps> = ({ findings }) => {
  const { lang } = useLanguage();
  const data = calculateCategoryBreakdown(findings);
  const { toggleKategori, filter } = useFilter();

  const handleBarClick = (entry: any) => {
    if (entry && entry.kategori) {
      toggleKategori(entry.kategori as KategoriType);
    }
  };

  return (
    <div className="bg-theme-surface rounded-xl p-4 sm:p-5 border border-theme-border shadow-subtle flex flex-col justify-between">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-theme-text">
            {lang === 'id' ? 'Potensi Bahaya Berdasarkan Kategori' : 'Hazard Potential by Category'}
          </h3>
          <p className="text-xs text-theme-textMuted">
            {lang === 'id'
              ? 'Distribusi 5 kategori bahaya K3 (Klik batang untuk filter)'
              : 'Distribution across 5 OHS hazard categories (Click bar to filter)'}
          </p>
        </div>
      </div>

      <div className="w-full h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 10, left: -20, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" opacity={0.5} />
            <XAxis
              dataKey="kategori"
              tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }}
              axisLine={{ stroke: 'var(--color-border)' }}
              tickLine={false}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const d = payload[0].payload;
                  return (
                    <div className="bg-theme-surface p-2.5 rounded-lg shadow-md border border-theme-border text-xs text-theme-text">
                      <div className="font-bold flex items-center gap-1.5 text-theme-text">
                        <span className="w-2 h-2 rounded-xs" style={{ backgroundColor: CATEGORY_COLORS[d.kategori as KategoriType] }} />
                        {d.kategori}
                      </div>
                      <div className="text-theme-textMuted mt-1">
                        Jumlah: <span className="font-semibold text-theme-text">{d.jumlah}</span>
                      </div>
                      <div className="text-theme-textMuted">
                        Persentase: <span className="font-semibold text-theme-text">{d.persentaseLabel}</span>
                      </div>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar
              dataKey="jumlah"
              radius={[4, 4, 0, 0]}
              onClick={handleBarClick}
              className="cursor-pointer"
            >
              <LabelList dataKey="jumlah" position="top" fill="var(--color-text)" fontSize={11} fontWeight={600} />
              {data.map(entry => {
                const isSelected = filter.kategori.includes(entry.kategori);
                return (
                  <Cell
                    key={`cell-${entry.kategori}`}
                    fill={CATEGORY_COLORS[entry.kategori]}
                    opacity={isSelected ? 1 : 0.3}
                  />
                );
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-xs text-theme-textMuted border-t border-theme-border mt-2">
        {data.map(d => (
          <div key={d.kategori} className="flex items-center gap-1.5">
            <span
              className="w-2 h-2 rounded-xs"
              style={{ backgroundColor: CATEGORY_COLORS[d.kategori] }}
            />
            <span>
              {d.kategori}: <strong className="text-theme-text">{d.jumlah}</strong>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
