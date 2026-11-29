import React from 'react';
import { QualityAnomalyTable } from '../components/kualitas/QualityAnomalyTable';

export const KualitasDataPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="bg-theme-surface rounded-xl p-4 sm:p-5 border border-theme-border shadow-subtle">
        <h2 className="text-base sm:text-lg font-bold text-theme-text tracking-tight">
          Panel Kualitas Data & Audit Anomali
        </h2>
        <p className="text-xs sm:text-sm text-theme-textMuted mt-0.5">
          Verifikasi integritas data, normalisasi otomatis nilai mentah (raw), dan deteksi dini inkonsistensi data K3.
        </p>
      </div>

      <QualityAnomalyTable />
    </div>
  );
};
