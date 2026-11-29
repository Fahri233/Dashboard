import React from 'react';
import { TingkatRisikoType, StatusType, KategoriType } from '../../types/k3';

interface BadgeProps {
  type: 'risiko' | 'status' | 'kategori';
  value: TingkatRisikoType | StatusType | KategoriType | string;
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({ type, value, size = 'md' }) => {
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs font-medium';

  let colorClasses = 'bg-matcha-50 text-matcha-900 dark:bg-theme-surface2 dark:text-matcha-50 border-matcha-200 dark:border-theme-border';

  if (type === 'risiko') {
    switch (value) {
      case 'Tinggi':
        colorClasses = 'bg-[#E5484D]/10 text-[#C5282D] dark:bg-[#E5484D]/20 dark:text-[#FF8A8E] border border-[#E5484D]/30';
        break;
      case 'Sedang':
        colorClasses = 'bg-[#F5A524]/15 text-[#9E6200] dark:bg-[#F5A524]/20 dark:text-[#FFC875] border border-[#F5A524]/35';
        break;
      case 'Rendah':
        colorClasses = 'bg-[#3FB68B]/15 text-[#1B664B] dark:bg-[#3FB68B]/20 dark:text-[#6FE6BB] border border-[#3FB68B]/35';
        break;
    }
  } else if (type === 'status') {
    switch (value) {
      case 'Selesai':
        colorClasses = 'bg-[#3FB68B]/15 text-[#1B664B] dark:bg-[#3FB68B]/20 dark:text-[#6FE6BB] border border-[#3FB68B]/35';
        break;
      case 'Proses':
        colorClasses = 'bg-[#6C8CF5]/15 text-[#2A4EB8] dark:bg-[#6C8CF5]/20 dark:text-[#9BB7FF] border border-[#6C8CF5]/35';
        break;
      case 'Belum':
        colorClasses = 'bg-[#E5484D]/10 text-[#C5282D] dark:bg-[#E5484D]/20 dark:text-[#FF8A8E] border border-[#E5484D]/30';
        break;
    }
  } else if (type === 'kategori') {
    switch (value) {
      case 'Ergonomi':
        colorClasses = 'bg-[#EC7FA3]/15 text-[#A53A62] dark:bg-[#EC7FA3]/20 dark:text-[#F8AEC5] border border-[#EC7FA3]/30';
        break;
      case 'Biologis':
        colorClasses = 'bg-[#8AAE5F]/20 text-[#3B5424] dark:bg-[#8AAE5F]/20 dark:text-[#C3E49B] border border-[#8AAE5F]/35';
        break;
      case 'Fisik':
        colorClasses = 'bg-[#5B7A3E]/15 text-[#2E401E] dark:bg-[#5B7A3E]/25 dark:text-[#B6D69B] border border-[#5B7A3E]/40';
        break;
      case 'Psikososial':
        colorClasses = 'bg-[#F5A3BE]/20 text-[#9B2F53] dark:bg-[#F5A3BE]/20 dark:text-[#FBC1D4] border border-[#F5A3BE]/35';
        break;
      case 'Kimia':
        colorClasses = 'bg-[#B9A4E0]/20 text-[#543E82] dark:bg-[#B9A4E0]/20 dark:text-[#D8CEF2] border border-[#B9A4E0]/35';
        break;
    }
  }

  return (
    <span
      className={`inline-flex items-center justify-center font-medium rounded-lg transition-colors leading-none tracking-tight ${sizeClasses} ${colorClasses}`}
    >
      {value}
    </span>
  );
};
