import React from 'react';

interface K3LogoProps {
  className?: string;
}

/**
 * Logo resmi K3 (roda bergigi 11 dengan palang hijau di dalam lingkaran putih)
 * mengikuti gaya visual referensi dan beradaptasi dengan tema terang/gelap aplikasi.
 */
export const K3Logo: React.FC<K3LogoProps> = ({ className = 'w-9 h-9 sm:w-10 sm:h-10' }) => {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 text-[#337357] dark:text-[#6D9F71] ${className}`}
      role="img"
      aria-label="Logo K3 Puskesmas Tegalrejo"
    >
      {/* Roda bergigi 11 (Lambang K3) */}
      <path
        fill="currentColor"
        d="M55.4,12.39L58.96,2.84L67.95,5.48L65.8,15.44L74.88,21.27L83.04,15.18L89.17,22.26L81.97,29.47L86.46,39.28L96.62,38.57L97.95,47.84L88,50.01L86.46,60.69L95.4,65.58L91.51,74.11L81.96,70.55L74.89,78.71L79.77,87.66L71.89,92.72L65.77,84.57L55.42,87.61L54.68,97.77L45.32,97.77L44.58,87.61L34.23,84.57L28.11,92.72L20.23,87.66L25.11,78.71L18.04,70.55L8.49,74.11L4.6,65.58L13.54,60.69L12,50.01L2.05,47.84L3.38,38.57L13.54,39.28L18.03,29.47L10.83,22.26L16.96,15.18L25.12,21.27L34.2,15.44L32.05,5.48L41.04,2.84L44.6,12.39Z"
      />
      {/* Lingkaran putih bagian dalam */}
      <circle cx="50" cy="50" r="27" fill="#FFFFFF" />
      {/* Palang K3 */}
      <rect x="44" y="31" width="12" height="38" fill="currentColor" />
      <rect x="31" y="44" width="38" height="12" fill="currentColor" />
    </svg>
  );
};

