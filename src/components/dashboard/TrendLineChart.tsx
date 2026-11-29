import React, { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { calculateMonthlyTrend } from '../../lib/k3-calculations';
import { K3Finding } from '../../types/k3';

interface TrendLineChartProps {
  findings: K3Finding[];
}

export const TrendLineChart: React.FC<TrendLineChartProps> = ({ findings }) => {
  // Default to proportional time (show all months across timeline so spacing is accurate)
  const [isProportional, setIsProportional] = useState(true);
  const data = calculateMonthlyTrend(findings, isProportional);

  return (
    <div className="bg-theme-surface rounded-xl p-4 sm:p-5 border border-theme-border shadow-subtle flex flex-col justify-between">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-theme-text">
            Tren Temuan K3 per Bulan
          </h3>
          <p className="text-xs text-theme-textMuted">
            Perkembangan temuan berdasarkan linimasa waktu
          </p>
        </div>

        {/* Toggle Sumbu Proporsional vs Bulan dengan Data */}
        <div className="flex items-center gap-1 bg-theme-surface2 p-1 rounded-lg border border-theme-border text-xs">
          <button
            type="button"
            onClick={() => setIsProportional(true)}
            className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
              isProportional
                ? 'bg-matcha-500 text-[#172019] font-semibold shadow-subtle'
                : 'text-theme-textMuted hover:text-theme-text'
            }`}
          >
            Proporsional Waktu
          </button>
          <button
            type="button"
            onClick={() => setIsProportional(false)}
            className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
              !isProportional
                ? 'bg-matcha-500 text-[#172019] font-semibold shadow-subtle'
                : 'text-theme-textMuted hover:text-theme-text'
            }`}
          >
            Hanya Bulan Terisi
          </button>
        </div>
      </div>

      <div className="w-full h-64">
        {data.length === 0 ? (
          <div className="h-full flex items-center justify-center text-xs text-theme-textMuted">
            Tidak ada data untuk rentang ini
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 20, right: 20, left: -20, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" opacity={0.5} />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 10, fill: 'var(--color-text-muted)' }}
                axisLine={{ stroke: 'var(--color-border)' }}
                tickLine={false}
                minTickGap={24}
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
                        <div className="font-bold text-theme-text">{d.label}</div>
                        <div className="text-theme-textMuted mt-1">
                          Jumlah Temuan: <span className="font-semibold text-matcha-700 dark:text-matcha-400">{d.jumlah}</span>
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              {/* Pure clean line: matcha-400 stroke, pink-500 dots, NO area gradient */}
              <Line
                type="monotone"
                dataKey="jumlah"
                name="Temuan"
                stroke="#A3C07A"
                strokeWidth={2.5}
                dot={props => {
                  const { cx, cy, payload } = props;
                  // Only draw prominent pink dot if there are actual findings or on compact mode
                  if (!isProportional || payload.jumlah > 0) {
                    return (
                      <circle
                        key={`dot-${payload.key}`}
                        cx={cx}
                        cy={cy}
                        r={4}
                        fill="#EC7FA3"
                        stroke="var(--color-surface)"
                        strokeWidth={2}
                      />
                    );
                  }
                  return <circle key={`dot-empty-${payload.key}`} cx={cx} cy={cy} r={0} />;
                }}
                activeDot={{ r: 5, fill: '#EC7FA3', stroke: 'var(--color-surface)', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="pt-2 text-[11px] text-theme-textSubtle border-t border-theme-border mt-2 flex items-center justify-between">
        <span>
          {isProportional
            ? '✓ Sumbu X proporsional terhadap jarak waktu kalender nyata.'
            : '⚠ Sumbu X hanya menampilkan bulan yang memiliki temuan.'}
        </span>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#EC7FA3]" />
          <span>Titik: Pink-500</span>
        </div>
      </div>
    </div>
  );
};
