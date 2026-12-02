import React from 'react';
import { TingkatRisikoType, StatusType, KategoriType } from '../../types/k3';

interface BadgeProps {
  type: 'risiko' | 'status' | 'kategori';
  value: TingkatRisikoType | StatusType | KategoriType | string;
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({ type, value, size = 'md' }) => {
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs font-medium';

  let colorClasses =
    'bg-theme-surface2 text-theme-text border border-theme-border';

  if (type === 'risiko') {
    // Semantic Risk colors (DO NOT replace with palette)
    switch (value) {
      case 'Tinggi':
        colorClasses =
          'bg-[#E5484D]/10 text-[#C5282D] dark:bg-[#E5484D]/20 dark:text-[#FF8A8E] border border-[#E5484D]/30';
        break;
      case 'Sedang':
        colorClasses =
          'bg-[#F5A524]/15 text-[#9E6200] dark:bg-[#F5A524]/20 dark:text-[#FFC875] border border-[#F5A524]/35';
        break;
      case 'Rendah':
        colorClasses =
          'bg-[#3FB68B]/15 text-[#1B664B] dark:bg-[#3FB68B]/20 dark:text-[#6FE6BB] border border-[#3FB68B]/35';
        break;
    }
  } else if (type === 'status') {
    // Semantic Status colors (DO NOT replace with palette)
    switch (value) {
      case 'Selesai':
        colorClasses =
          'bg-[#3FB68B]/15 text-[#1B664B] dark:bg-[#3FB68B]/20 dark:text-[#6FE6BB] border border-[#3FB68B]/35';
        break;
      case 'Proses':
        colorClasses =
          'bg-[#6C8CF5]/15 text-[#2A4EB8] dark:bg-[#6C8CF5]/20 dark:text-[#9BB7FF] border border-[#6C8CF5]/35';
        break;
      case 'Belum':
        colorClasses =
          'bg-[#E5484D]/10 text-[#C5282D] dark:bg-[#E5484D]/20 dark:text-[#FF8A8E] border border-[#E5484D]/30';
        break;
    }
  } else if (type === 'kategori') {
    // Category badges matching CategoryBarChart palette with AA contrast
    switch (value) {
      case 'Ergonomi':
        colorClasses =
          'bg-[#E27396] text-[#1B2A22] font-semibold border border-[#E27396]';
        break;
      case 'Biologis':
        colorClasses =
          'bg-[#6D9F71]/20 text-[#337357] dark:bg-[#6D9F71]/30 dark:text-white border border-[#6D9F71]/50';
        break;
      case 'Fisik':
        colorClasses =
          'bg-[#337357] text-white font-semibold border border-[#337357]';
        break;
      case 'Psikososial':
        colorClasses =
          'bg-[#EA9AB2]/35 text-[#1B2A22] dark:bg-[#EA9AB2]/30 dark:text-white border border-[#EA9AB2]';
        break;
      case 'Kimia':
        colorClasses =
          'bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-100 border border-gray-300 dark:border-gray-600';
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
