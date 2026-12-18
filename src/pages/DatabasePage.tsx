import React from 'react';
import { DataTable } from '../components/database/DataTable';
import { useLanguage } from '../context/LanguageContext';

export const DatabasePage: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <div className="space-y-6">
      <div className="bg-theme-surface rounded-xl p-4 sm:p-5 border border-theme-border shadow-subtle">
        <h2 className="text-base sm:text-lg font-bold text-theme-text tracking-tight">
          {lang === 'id' ? 'Database Temuan Potensi Bahaya K3' : 'OHS Hazard Findings Database'}
        </h2>
        <p className="text-xs sm:text-sm text-theme-textMuted mt-0.5">
          {lang === 'id'
            ? 'Kelola master data temuan K3 (CRUD lengkap, pencarian, pengurutan, pagination, serta import/export Excel & CSV).'
            : 'Manage master OHS findings data (full CRUD, search, sorting, pagination, and Excel & CSV import/export).'}
        </p>
      </div>

      <DataTable />
    </div>
  );
};
