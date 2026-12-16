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
import { calculateStatusSummary } from '../../lib/k3-calculations';
import { K3Finding, StatusType } from '../../types/k3';
import { useFilter } from '../../context/FilterContext';
import { useLanguage } from '../../context/LanguageContext';

interface StatusHorizontalBarChartProps {
  findings: K3Finding[];
}

const STATUS_COLORS: Record<StatusType, string> = {
  Selesai: '#3FB68B', // matcha/green
  Proses: '#6C8CF5',  // soft blue
  Belum: '#E5484D'    // rose/red
};

export const StatusHorizontalBarChart: React.FC<StatusHorizontalBarChartProps> = ({ findings }) => {
  const { lang } = useLanguage();
  const summary = calculateStatusSummary(findings);
  const { toggleStatus, filter } = useFilter();

  const data: { status: StatusType; jumlah: number; persentaseLabel: string }[] = [
    {
      status: 'Selesai',
      jumlah: summary.selesai,
      persentaseLabel: summary.total > 0 ? `${((summary.selesai / summary.total) * 100).toFixed(1).replace('.', ',')}%` : '0%'
    },
    {
      status: 'Proses',
      jumlah: summary.proses,
      persentaseLabel: summary.total > 0 ? `${((summary.proses / summary.total) * 100).toFixed(1).replace('.', ',')}%` : '0%'
    },
    {
      status: 'Belum',
      jumlah: summary.belum,
      persentaseLabel: summary.total > 0 ? `${((summary.belum / summary.total) * 100).toFixed(1).replace('.', ',')}%` : '0%'
    }
  ];

  const handleBarClick = (entry: any) => {
    if (entry && entry.status) {
      toggleStatus(entry.status as StatusType);
    }
  };

  return (
    <div className="bg-theme-surface rounded-xl p-4 sm:p-5 border border-theme-border shadow-subtle flex flex-col justify-between">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-theme-text">
            {lang === 'id' ? 'Status Tindak Lanjut' : 'Follow-up Status'}
          </h3>
          <p className="text-xs text-theme-textMuted">
            {lang === 'id'
              ? 'Progres penyelesaian temuan (Klik batang untuk filter)'
              : 'Resolution progress of findings (Click bar to filter)'}
          </p>
        </div>
      </div>

      <div className="w-full h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 15, right: 35, left: 10, bottom: 10 }}
          >
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--color-border)" opacity={0.5} />
            <XAxis
              type="number"
              allowDecimals={false}
              tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }}
              axisLine={{ stroke: 'var(--color-border)' }}
              tickLine={false}
            />
            <YAxis
              type="category"
              dataKey="status"
              tick={{ fontSize: 12, fill: 'var(--color-text)', fontWeight: 600 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const d = payload[0].payload;
                  return (
                    <div className="bg-theme-surface p-2.5 rounded-lg shadow-md border border-theme-border text-xs text-theme-text">
                      <div className="font-bold flex items-center gap-1.5" style={{ color: STATUS_COLORS[d.status as StatusType] }}>
                        <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: STATUS_COLORS[d.status as StatusType] }} />
                        {d.status}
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
              radius={[0, 4, 4, 0]}
              onClick={handleBarClick}
              className="cursor-pointer"
            >
              <LabelList dataKey="jumlah" position="right" fill="var(--color-text)" fontSize={11} fontWeight={600} />
              {data.map(entry => {
                const isSelected = filter.status.includes(entry.status);
                return (
                  <Cell
                    key={`cell-${entry.status}`}
                    fill={STATUS_COLORS[entry.status]}
                    opacity={isSelected ? 1 : 0.3}
                  />
                );
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4 pt-2 text-xs text-theme-textMuted border-t border-theme-border mt-2">
        {data.map(d => (
          <div key={d.status} className="flex items-center gap-1.5">
            <span
              className="w-2 h-2 rounded-xs"
              style={{ backgroundColor: STATUS_COLORS[d.status] }}
            />
            <span>
              {d.status}: <strong className="text-theme-text">{d.jumlah}</strong> ({d.persentaseLabel})
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
