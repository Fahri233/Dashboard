import React, { useState, useMemo, useEffect } from 'react';
import {
  MessageSquareText,
  BookOpenCheck,
  Languages,
  Copy,
  Printer,
  Search,
  CheckCircle2,
  Cpu,
  ArrowRight,
  Database,
  FileSpreadsheet,
  Smartphone
} from 'lucide-react';
import { useK3Data } from '../context/K3DataContext';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import {
  ICD_REFERENCES,
  ICD_CODING_RULES,
  K3_GLOSSARY,
  suggestIcdForFinding
} from '../data/k3-reference';

type ActiveTab = 'sbar' | 'icd' | 'glossary';

export const PanduanPelaporanPage: React.FC = () => {
  const { findings } = useK3Data();
  const { lang } = useLanguage();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState<ActiveTab>('sbar');

  // SBAR State
  const [selectedFindingId, setSelectedFindingId] = useState<string>('');
  const [reporter, setReporter] = useState('Petugas UKRM');
  const [recipient, setRecipient] = useState('Koordinator UKRM / PJ K3');
  const [situation, setSituation] = useState('');
  const [background, setBackground] = useState('');
  const [assessment, setAssessment] = useState('');
  const [recommendation, setRecommendation] = useState('');
  const [confirmationNote, setConfirmationNote] = useState('');

  // Reference search state
  const [icdQuery, setIcdQuery] = useState('');
  const [icdSystemFilter, setIcdSystemFilter] = useState<'ALL' | 'ICD-10' | 'ICD-9-CM'>('ALL');
  const [glossaryQuery, setGlossaryQuery] = useState('');

  const selectedFinding = useMemo(
    () => findings.find(f => f.id === selectedFindingId) || findings[0],
    [findings, selectedFindingId]
  );

  useEffect(() => {
    if (!selectedFinding) return;
    if (!selectedFindingId) {
      setSelectedFindingId(selectedFinding.id);
    }
    const icd = suggestIcdForFinding(selectedFinding);
    if (lang === 'id') {
      setSituation(
        `Ditemukan potensi bahaya "${selectedFinding.potensiBahaya}" di ${selectedFinding.lokasi} pada tanggal ${selectedFinding.tanggal} (Temuan #${selectedFinding.no}).`
      );
      setBackground(
        `Kejadian teridentifikasi saat aktivitas "${selectedFinding.aktivitas}". Kategori bahaya: ${selectedFinding.kategori}. Status saat ini: ${selectedFinding.status}.`
      );
      setAssessment(
        `Tingkat risiko dinilai ${selectedFinding.tingkatRisiko}. Referensi kodifikasi terkait: ${icd.code} (${icd.titleId}).`
      );
      setRecommendation(
        `Tindakan pengendalian: ${selectedFinding.pengendalian}. Mohon konfirmasi dan tindak lanjut sesuai prioritas risiko.`
      );
      setConfirmationNote(selectedFinding.keterangan && selectedFinding.keterangan !== '-' ? selectedFinding.keterangan : 'Menunggu konfirmasi Koordinator K3');
    } else {
      setSituation(
        `Hazard "${selectedFinding.potensiBahaya}" identified at ${selectedFinding.lokasi} on ${selectedFinding.tanggal} (Finding #${selectedFinding.no}).`
      );
      setBackground(
        `Observed during activity "${selectedFinding.aktivitas}". Hazard category: ${selectedFinding.kategori}. Current status: ${selectedFinding.status}.`
      );
      setAssessment(
        `Risk level assessed as ${selectedFinding.tingkatRisiko}. Suggested coding reference: ${icd.code} (${icd.titleEn}).`
      );
      setRecommendation(
        `Control measure: ${selectedFinding.pengendalian}. Requesting supervisor confirmation and follow-up.`
      );
      setConfirmationNote(selectedFinding.keterangan && selectedFinding.keterangan !== '-' ? selectedFinding.keterangan : 'Awaiting OHS Coordinator confirmation');
    }
  }, [selectedFinding, lang]);

  const sbarFormattedText = useMemo(() => {
    if (lang === 'id') {
      return [
        `=== LAPORAN KOMUNIKASI SBAR INSIDEN / BAHAYA K3 ===`,
        `Pelapor : ${reporter}`,
        `Kepada  : ${recipient}`,
        ``,
        `[S] SITUATION (Situasi)`,
        situation,
        ``,
        `[B] BACKGROUND (Latar Belakang)`,
        background,
        ``,
        `[A] ASSESSMENT (Penilaian & Kodifikasi)`,
        assessment,
        ``,
        `[R] RECOMMENDATION (Rekomendasi Pengendalian)`,
        recommendation,
        ``,
        `Konfirmasi / Catatan: ${confirmationNote}`
      ].join('\n');
    }
    return [
      `=== SBAR OHS HAZARD / INCIDENT REPORT ===`,
      `From : ${reporter}`,
      `To   : ${recipient}`,
      ``,
      `[S] SITUATION`,
      situation,
      ``,
      `[B] BACKGROUND`,
      background,
      ``,
      `[A] ASSESSMENT & CODING`,
      assessment,
      ``,
      `[R] RECOMMENDATION`,
      recommendation,
      ``,
      `Confirmation Note: ${confirmationNote}`
    ].join('\n');
  }, [lang, reporter, recipient, situation, background, assessment, recommendation, confirmationNote]);

  const handleCopySbar = async () => {
    try {
      await navigator.clipboard.writeText(sbarFormattedText);
      showToast(
        lang === 'id' ? 'Format laporan SBAR berhasil disalin!' : 'SBAR report copied to clipboard!',
        'success'
      );
    } catch {
      showToast(
        lang === 'id' ? 'Gagal menyalin teks SBAR.' : 'Failed to copy SBAR text.',
        'error'
      );
    }
  };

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

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    if (!q) return K3_GLOSSARY;
    return K3_GLOSSARY.filter(
      g =>
        g.idTerm.toLowerCase().includes(q) ||
        g.enTerm.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q)
    );
  }, [glossaryQuery]);

  const inputClass =
    'w-full px-3 py-2 text-xs sm:text-sm rounded-lg border border-theme-border bg-theme-surface text-theme-text focus:ring-2 focus:ring-[#E27396] focus:border-[#E27396] focus:outline-none transition-colors';

  const tabs: { id: ActiveTab; label: string; icon: React.ReactNode }[] = [
    {
      id: 'sbar',
      label: lang === 'id' ? 'Pelaporan SBAR' : 'SBAR Reporting',
      icon: <MessageSquareText className="w-4 h-4" />
    },
    {
      id: 'icd',
      label: lang === 'id' ? 'Kodifikasi ICD-10 & ICD-9-CM' : 'ICD-10 & ICD-9-CM Coding',
      icon: <BookOpenCheck className="w-4 h-4" />
    },
    {
      id: 'glossary',
      label: lang === 'id' ? 'Glosarium ID–EN & Alur Sistem' : 'Bilingual Glossary & Flow',
      icon: <Languages className="w-4 h-4" />
    }
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-theme-surface rounded-xl p-4 sm:p-5 border border-theme-border shadow-subtle">
        <h2 className="text-base sm:text-lg font-bold text-theme-text tracking-tight">
          {lang === 'id'
            ? 'Pelaporan SBAR, Kodifikasi ICD, & Panduan Dwibahasa'
            : 'SBAR Reporting, ICD Coding, & Bilingual Guide'}
        </h2>
        <p className="text-xs sm:text-sm text-theme-textMuted mt-0.5">
          {lang === 'id'
            ? 'Modul terintegrasi komunikasi insiden (SBAR), referensi kode ICD-10/ICD-9-CM cedera kerja, glosarium ID–EN, dan alur sistem.'
            : 'Integrated incident communication (SBAR), ICD-10/ICD-9-CM occupational coding reference, ID–EN glossary, and system flow.'}
        </p>

        {/* Sub-navigation Tabs */}
        <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-theme-borderSubtle no-print">
          {tabs.map(tab => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#337357] text-white border-[#337357] font-semibold'
                    : 'bg-theme-surface2 text-theme-text border-theme-border hover:border-[#E27396]'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: SBAR REPORTING */}
      {activeTab === 'sbar' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* SBAR Form */}
          <div className="bg-theme-surface rounded-xl p-4 sm:p-5 border border-theme-border shadow-subtle space-y-4 no-print">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-theme-text">
                {lang === 'id' ? 'Formulir Pelaporan & Konfirmasi SBAR' : 'SBAR Incident Reporting & Confirmation Form'}
              </h3>
              <p className="text-xs text-theme-textMuted mt-0.5">
                {lang === 'id'
                  ? 'Pilih temuan K3 dari database untuk mengisi otomatis alur komunikasi SBAR.'
                  : 'Select an existing OHS finding from the database to auto-populate SBAR fields.'}
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-theme-textMuted mb-1">
                {lang === 'id' ? 'Ambil dari Temuan K3 (Turso)' : 'Load from OHS Finding (Turso)'}
              </label>
              <select
                value={selectedFinding?.id || ''}
                onChange={e => setSelectedFindingId(e.target.value)}
                className={inputClass}
              >
                {findings.map(f => (
                  <option key={f.id} value={f.id}>
                    #{f.no} — {f.potensiBahaya} ({f.lokasi} | {f.tingkatRisiko})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-theme-textMuted mb-1">
                  {lang === 'id' ? 'Pelapor (Petugas UKRM)' : 'Reporter (UKRM Staff)'}
                </label>
                <input
                  type="text"
                  value={reporter}
                  onChange={e => setReporter(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-theme-textMuted mb-1">
                  {lang === 'id' ? 'Tujuan Konfirmasi' : 'Recipient / Supervisor'}
                </label>
                <input
                  type="text"
                  value={recipient}
                  onChange={e => setRecipient(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-theme-textMuted mb-1">
                S — Situation
              </label>
              <textarea
                rows={2}
                value={situation}
                onChange={e => setSituation(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-theme-textMuted mb-1">
                B — Background
              </label>
              <textarea
                rows={2}
                value={background}
                onChange={e => setBackground(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-theme-textMuted mb-1">
                A — Assessment {lang === 'id' ? '(Termasuk Saran ICD-10)' : '(Includes ICD-10 Suggestion)'}
              </label>
              <textarea
                rows={2}
                value={assessment}
                onChange={e => setAssessment(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-theme-textMuted mb-1">
                R — Recommendation
              </label>
              <textarea
                rows={2}
                value={recommendation}
                onChange={e => setRecommendation(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-theme-textMuted mb-1">
                {lang === 'id' ? 'Catatan Konfirmasi Atasan' : 'Supervisor Confirmation Note'}
              </label>
              <input
                type="text"
                value={confirmationNote}
                onChange={e => setConfirmationNote(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          {/* SBAR Preview & Actions */}
          <div className="bg-theme-surface rounded-xl p-4 sm:p-5 border border-theme-border shadow-subtle flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-theme-borderSubtle">
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-theme-text">
                    {lang === 'id' ? 'Pratinjau Format SBAR Siap Kirim' : 'Ready-to-Send SBAR Preview'}
                  </h3>
                  <p className="text-xs text-theme-textMuted">
                    {lang === 'id'
                      ? 'Dapat langsung disalin ke WhatsApp/sistem internal atau dicetak PDF.'
                      : 'Ready to copy to internal messaging or print as PDF.'}
                  </p>
                </div>
                {selectedFinding && (
                  <div className="flex items-center gap-1.5">
                    <Badge type="risiko" value={selectedFinding.tingkatRisiko} size="sm" />
                    <Badge type="status" value={selectedFinding.status} size="sm" />
                  </div>
                )}
              </div>

              <pre className="p-4 rounded-lg bg-theme-surface2 border border-theme-border text-xs leading-relaxed whitespace-pre-wrap font-sans text-theme-text">
                {sbarFormattedText}
              </pre>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 pt-3 border-t border-theme-borderSubtle no-print">
              <Button
                variant="accent"
                size="sm"
                icon={<Copy className="w-3.5 h-3.5" />}
                onClick={handleCopySbar}
              >
                {lang === 'id' ? 'Salin Teks SBAR' : 'Copy SBAR Text'}
              </Button>
              <Button
                variant="primary"
                size="sm"
                icon={<Printer className="w-3.5 h-3.5" />}
                onClick={() => window.print()}
              >
                {lang === 'id' ? 'Cetak SBAR (PDF)' : 'Print SBAR (PDF)'}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ICD-10 & ICD-9-CM CODING */}
      {activeTab === 'icd' && (
        <div className="space-y-6">
          {/* Coding Rules */}
          <div className="bg-theme-surface rounded-xl p-4 sm:p-5 border border-theme-border shadow-subtle">
            <h3 className="text-sm sm:text-base font-bold text-theme-text mb-3">
              {lang === 'id'
                ? 'Aturan Dasar Penetapan Kode ICD-10 & ICD-9-CM (Cedera & Risiko Kerja UKRM)'
                : 'Basic ICD-10 & ICD-9-CM Coding Rules (UKRM Occupational Injuries & Risks)'}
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

          {/* Searchable ICD Table */}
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
      )}

      {/* TAB 3: BILINGUAL GLOSSARY & SYSTEM ARCHITECTURE FLOW */}
      {activeTab === 'glossary' && (
        <div className="space-y-6">
          {/* System Architecture & Data Flow (PTI) */}
          <div className="bg-theme-surface rounded-xl p-4 sm:p-5 border border-theme-border shadow-subtle space-y-4">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#337357] dark:text-[#6D9F71]" />
              <h3 className="text-sm sm:text-base font-bold text-theme-text">
                {lang === 'id'
                  ? 'Rancangan Teknologi & Alur Data SIGAP K3'
                  : 'SIGAP K3 Technology Stack & Data Flow'}
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-lg bg-theme-surface2 border border-theme-border space-y-1.5">
                <div className="flex items-center gap-2 font-bold text-xs text-[#337357] dark:text-[#EA9AB2]">
                  <Smartphone className="w-4 h-4" />
                  <span>1. Frontend & PWA</span>
                </div>
                <p className="text-xs text-theme-textMuted">
                  {lang === 'id'
                    ? 'React + TypeScript + Vite + Tailwind CSS; dapat dipasang sebagai aplikasi (PWA) di desktop & mobile.'
                    : 'React + TypeScript + Vite + Tailwind CSS; installable as a Progressive Web App (PWA) on desktop & mobile.'}
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-theme-surface2 border border-theme-border space-y-1.5">
                <div className="flex items-center gap-2 font-bold text-xs text-[#337357] dark:text-[#EA9AB2]">
                  <ArrowRight className="w-4 h-4" />
                  <span>2. Serverless API</span>
                </div>
                <p className="text-xs text-theme-textMuted">
                  {lang === 'id'
                    ? 'Endpoint /api/findings & /api/reset menangani validasi dan sinkronisasi CRUD real-time.'
                    : 'Serverless /api/findings & /api/reset endpoints handle validation and real-time CRUD sync.'}
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-theme-surface2 border border-theme-border space-y-1.5">
                <div className="flex items-center gap-2 font-bold text-xs text-[#337357] dark:text-[#EA9AB2]">
                  <Database className="w-4 h-4" />
                  <span>3. Turso libSQL Cloud</span>
                </div>
                <p className="text-xs text-theme-textMuted">
                  {lang === 'id'
                    ? 'Basis data relasional cloud untuk menyimpan seluruh temuan K3 secara persisten antar perangkat.'
                    : 'Cloud relational database persisting all OHS findings across web and installed app sessions.'}
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-theme-surface2 border border-theme-border space-y-1.5">
                <div className="flex items-center gap-2 font-bold text-xs text-[#337357] dark:text-[#EA9AB2]">
                  <FileSpreadsheet className="w-4 h-4" />
                  <span>4. Excel (tblK3) & SBAR</span>
                </div>
                <p className="text-xs text-theme-textMuted">
                  {lang === 'id'
                    ? 'Ekspor Data_Temuan_K3.xlsx kompatibel DASHBOARD.xlsx serta generator laporan SBAR & rujukan ICD.'
                    : 'Exports Data_Temuan_K3.xlsx compatible with DASHBOARD.xlsx alongside SBAR reports & ICD coding.'}
                </p>
              </div>
            </div>
          </div>

          {/* Bilingual Injury & K3 Glossary */}
          <div className="bg-theme-surface rounded-xl border border-theme-border shadow-subtle overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-theme-borderSubtle flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm sm:text-base font-bold text-theme-text">
                  {lang === 'id'
                    ? 'Glosarium Istilah Cedera & Keselamatan Kerja (Indonesia – Inggris)'
                    : 'Occupational Injury & Safety Glossary (Indonesian – English)'}
                </h3>
                <p className="text-xs text-theme-textMuted mt-0.5">
                  {lang === 'id'
                    ? 'Panduan istilah dwibahasa untuk petugas UKRM dan mahasiswa praktik asing.'
                    : 'Bilingual terminology reference for UKRM staff and international visiting students.'}
                </p>
              </div>

              <div className="relative min-w-[220px] max-w-xs w-full">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-theme-textMuted" />
                <input
                  type="text"
                  value={glossaryQuery}
                  onChange={e => setGlossaryQuery(e.target.value)}
                  placeholder={lang === 'id' ? 'Cari istilah ID / EN...' : 'Search ID / EN term...'}
                  className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-lg border border-theme-border bg-theme-surface text-theme-text focus:ring-2 focus:ring-[#E27396] focus:outline-none"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-theme-surface2/80 text-theme-textMuted font-semibold uppercase text-[11px] tracking-wider border-b border-theme-borderSubtle">
                  <tr>
                    <th className="py-2.5 px-4">Bahasa Indonesia</th>
                    <th className="py-2.5 px-4">English</th>
                    <th className="py-2.5 px-4">{lang === 'id' ? 'Kategori' : 'Category'}</th>
                    <th className="py-2.5 px-4">{lang === 'id' ? 'Contoh Penggunaan' : 'Usage Example'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-theme-borderSubtle">
                  {filteredGlossary.map(item => (
                    <tr key={item.idTerm} className="hover:bg-[#E27396]/[0.06] transition-colors">
                      <td className="py-2.5 px-4 font-semibold text-theme-text">{item.idTerm}</td>
                      <td className="py-2.5 px-4 font-medium text-[#337357] dark:text-[#EA9AB2]">{item.enTerm}</td>
                      <td className="py-2.5 px-4 text-theme-textMuted whitespace-nowrap">{item.category}</td>
                      <td className="py-2.5 px-4 text-theme-textMuted">
                        {lang === 'id' ? item.exampleId : item.exampleEn}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
