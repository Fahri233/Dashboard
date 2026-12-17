import React, { useState, useMemo } from 'react';
import { BookOpenCheck, CheckCircle2, Search, Sparkles } from 'lucide-react';
import { useK3Data } from '../context/K3DataContext';
import { useLanguage } from '../context/LanguageContext';
import { Badge } from '../components/common/Badge';
import {
  ICD_REFERENCES,
  ICD_CODING_RULES,
  suggestIcdForFinding
} from '../data/k3-reference';

export const KodifikasiIcdPage: React.FC = () => {
  const { findings } = useK3Data();
  const { lang } = useLanguage();

  const [selectedFindingId, setSelectedFindingId] = useState<string>('');
  const [icdQuery, setIcdQuery] = useState('');
  const [icdSystemFilter, setIcdSystemFilter] = useState<'ALL' | 'ICD-10' | 'ICD-9-CM'>('ALL');

  const selectedFinding = useMemo(
    () => findings.find(f => f.id === selectedFindingId) || findings[0] || null,
    [findings, selectedFindingId]
  );

  const suggestedIcd = useMemo(
    () => (selectedFinding ? suggestIcdForFinding(selectedFinding) : null),
    [selectedFinding]
  );

  const filteredIcd = useMemo(() => {
    const q = icdQuery.trim().toLowerCase();
    return ICD_REFERENCES.filter(item => {
      if (icdSystemFilter !== 'ALL' && item.system !== icdSystemFilter) return false;
      if (!q) return true;
      return (
        item.code.toLowerCase().includes(q) ||
        item.titleId.toLowerCase().includes(q) ||
        item.titleEn.toLowerCase().includes(q) ||
        item.kategori.toLowerCase().includes(q)
      );
    });
  }, [icdQuery, icdSystemFilter]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-theme-surface rounded-xl p-4 sm:p-5 border border-theme-border shadow-subtle">
        <div className="flex items-center gap-2">
          <BookOpenCheck className="w-5 h-5 text-[#337357] dark:text-[#6D9F71]" />
          <h2 className="text-base sm:text-lg font-bold text-theme-text tracking-tight">
            {lang === 'id'
              ? 'Kodifikasi ICD-10 & ICD-9-CM Cedera / Risiko Kerja'
              : 'ICD-10 & ICD-9-CM Occupational Hazard Coding'}
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-theme-textMuted mt-0.5">
          {lang === 'id'
            ? 'Alat bantu penetapan kode ICD-10 dan ICD-9-CM berdasarkan temuan K3 UKRM serta kaidah dasar kodifikasi.'
            : 'Coding reference tool for mapping UKRM OHS findings to ICD-10 & ICD-9-CM codes with standard coding rules.'}
        </p>
      </div>

      {/* Pemetaan Temuan -> Saran Kode ICD */}
      {selectedFinding && suggestedIcd && (
        <div className="bg-theme-surface rounded-xl p-4 sm:p-5 border border-theme-border shadow-subtle space-y-4">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-theme-text">
            <Sparkles className="w-4 h-4 text-[#E27396]" />
            <span>
              {lang === 'id'
                ? 'Pemetaan Langsung Temuan K3 ke Kode ICD'
                : 'Direct OHS Finding to ICD Code Mapping'}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
            <div>
              <label className="block text-xs font-semibold text-theme-textMuted mb-1.5">
                {lang === 'id' ? 'Pilih Temuan K3 dari Database' : 'Select OHS Finding from Database'}
              </label>
              <select
                value={selectedFinding.id}
                onChange={e => setSelectedFindingId(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm rounded-lg border border-theme-border bg-theme-surface text-theme-text focus:ring-2 focus:ring-[#E27396] focus:border-[#E27396] focus:outline-none"
              >
                {findings.map(f => (
                  <option key={f.id} value={f.id}>
                    #{f.no} — {f.potensiBahaya} ({f.lokasi} | {f.kategori})
                  </option>
                ))}
              </select>
              <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                <Badge type="kategori" value={selectedFinding.kategori} size="sm" />
                <Badge type="risiko" value={selectedFinding.tingkatRisiko} size="sm" />
                <Badge type="status" value={selectedFinding.status} size="sm" />
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-theme-surface2 border border-theme-border space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-theme-textMuted">
                  {suggestedIcd.system} {lang === 'id' ? 'Disarankan' : 'Suggested'}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-[#337357] text-white font-mono text-xs font-bold">
                  {suggestedIcd.code}
                </span>
              </div>
              <div className="text-xs sm:text-sm font-semibold text-theme-text">
                {lang === 'id' ? suggestedIcd.titleId : suggestedIcd.titleEn}
              </div>
              <p className="text-xs text-theme-textMuted">
                {lang === 'id' ? suggestedIcd.notesId : suggestedIcd.notesEn}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Kaidah Dasar Penetapan Kode */}
      <div className="bg-theme-surface rounded-xl p-4 sm:p-5 border border-theme-border shadow-subtle">
        <h3 className="text-sm sm:text-base font-bold text-theme-text mb-3">
          {lang === 'id'
            ? 'Aturan Dasar Penetapan Kode ICD-10 & ICD-9-CM'
            : 'Basic ICD-10 & ICD-9-CM Coding Rules'}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {ICD_CODING_RULES[lang].map((rule, idx) => (
            <div
              key={idx}
              className="flex items-start gap-2.5 p-3 rounded-lg bg-theme-surface2 border border-theme-border text-xs sm:text-sm text-theme-text"
            >
              <CheckCircle2 className="w-4 h-4 text-[#337357] dark:text-[#6D9F71] shrink-0 mt-0.5" />
              <span>{rule}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tabel Referensi ICD-10 & ICD-9-CM */}
      <div className="bg-theme-surface rounded-xl border border-theme-border shadow-subtle overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-theme-borderSubtle flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 min-w-[220px] max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-theme-textMuted" />
            <input
              type="text"
              value={icdQuery}
              onChange={e => setIcdQuery(e.target.value)}
              placeholder={
                lang === 'id'
                  ? 'Cari kode ICD, keluhan, atau kategori...'
                  : 'Search ICD code, symptom, or category...'
              }
              className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-lg border border-theme-border bg-theme-surface text-theme-text focus:ring-2 focus:ring-[#E27396] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1.5">
            {(['ALL', 'ICD-10', 'ICD-9-CM'] as const).map(sys => (
              <button
                key={sys}
                type="button"
                onClick={() => setIcdSystemFilter(sys)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  icdSystemFilter === sys
                    ? 'bg-[#337357] text-white border-[#337357]'
                    : 'bg-theme-surface2 text-theme-text border-theme-border hover:border-[#E27396]'
                }`}
              >
                {sys === 'ALL' ? (lang === 'id' ? 'Semua' : 'All') : sys}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-theme-surface2/80 text-theme-textMuted font-semibold uppercase text-[11px] tracking-wider border-b border-theme-borderSubtle">
              <tr>
                <th className="py-2.5 px-4">{lang === 'id' ? 'Sistem' : 'System'}</th>
                <th className="py-2.5 px-4">{lang === 'id' ? 'Kode' : 'Code'}</th>
                <th className="py-2.5 px-4">{lang === 'id' ? 'Deskripsi Klinis / Bahaya' : 'Clinical / Hazard Description'}</th>
                <th className="py-2.5 px-4">{lang === 'id' ? 'Kategori K3' : 'OHS Category'}</th>
                <th className="py-2.5 px-4">{lang === 'id' ? 'Catatan Kaidah Kodifikasi' : 'Coding Rule Notes'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-theme-borderSubtle">
              {filteredIcd.map(item => (
                <tr key={`${item.system}-${item.code}`} className="hover:bg-[#E27396]/[0.06] transition-colors">
                  <td className="py-2.5 px-4 whitespace-nowrap font-semibold text-[#337357] dark:text-[#EA9AB2]">
                    {item.system}
                  </td>
                  <td className="py-2.5 px-4 whitespace-nowrap font-mono font-bold text-theme-text">
                    {item.code}
                  </td>
                  <td className="py-2.5 px-4 font-medium text-theme-text">
                    {lang === 'id' ? item.titleId : item.titleEn}
                  </td>
                  <td className="py-2.5 px-4 whitespace-nowrap">
                    <Badge type="kategori" value={item.kategori} size="sm" />
                  </td>
                  <td className="py-2.5 px-4 text-theme-textMuted">
                    {lang === 'id' ? item.notesId : item.notesEn}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
