import React from 'react';
import { useK3Data } from '../context/K3DataContext';
import { PengolahanSections } from '../components/pengolahan/PengolahanSections';
import { FilterSection } from '../components/dashboard/FilterSection';
import { useLanguage } from '../context/LanguageContext';

export const PengolahanPage: React.FC = () => {
  const { filteredFindings } = useK3Data();
  const { lang } = useLanguage();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-theme-surface rounded-xl p-4 sm:p-5 border border-theme-border shadow-subtle flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-theme-text tracking-tight">
            {lang === 'id'
              ? 'Pengolahan Data Monitoring Potensi Bahaya K3'
              : 'OHS Hazard Potential Data Processing'}
          </h2>
          <p className="text-xs sm:text-sm text-theme-textMuted mt-0.5">
            {lang === 'id'
              ? 'Perhitungan analitik otomatis, tabel silang (crosstab) dengan heatmap, dan rekapitulasi data.'
              : 'Automated analytical calculations, heatmap crosstab tables, and data summaries.'}
          </p>
        </div>
      </div>

      {/* Slicer Filter Section (follows global filter) */}
      <FilterSection />

      {/* Analytics Sections */}
      <PengolahanSections findings={filteredFindings} />
    </div>
  );
};
