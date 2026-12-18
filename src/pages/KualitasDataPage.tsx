import React from 'react';
import { QualityAnomalyTable } from '../components/kualitas/QualityAnomalyTable';
import { useLanguage } from '../context/LanguageContext';

export const KualitasDataPage: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <div className="space-y-6">
      <div className="bg-theme-surface rounded-xl p-4 sm:p-5 border border-theme-border shadow-subtle">
        <h2 className="text-base sm:text-lg font-bold text-theme-text tracking-tight">
          {lang === 'id' ? 'Panel Kualitas Data & Audit Anomali' : 'Data Quality & Anomaly Audit Panel'}
        </h2>
        <p className="text-xs sm:text-sm text-theme-textMuted mt-0.5">
          {lang === 'id'
            ? 'Verifikasi integritas data, normalisasi otomatis nilai mentah (raw), dan deteksi dini inkonsistensi data K3.'
            : 'Verify data integrity, automatic normalization of raw values, and early detection of OHS data inconsistencies.'}
        </p>
      </div>

      <QualityAnomalyTable />
    </div>
  );
};
