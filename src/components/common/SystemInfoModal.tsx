import React, { useState, useMemo } from 'react';
import {
  PlusCircle,
  BarChart3,
  MessageSquareText,
  FileSpreadsheet,
  Search,
  ListChecks
} from 'lucide-react';
import { Modal } from './Modal';
import { Button } from './Button';
import { useLanguage } from '../../context/LanguageContext';
import { K3_GLOSSARY } from '../../data/k3-reference';

interface SystemInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SystemInfoModal: React.FC<SystemInfoModalProps> = ({ isOpen, onClose }) => {
  const { lang } = useLanguage();
  const [query, setQuery] = useState('');

  const filteredGlossary = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return K3_GLOSSARY;
    return K3_GLOSSARY.filter(
      g =>
        g.idTerm.toLowerCase().includes(q) ||
        g.enTerm.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q)
    );
  }, [query]);

  const workflowSteps = [
    {
      icon: <PlusCircle className="w-3.5 h-3.5" />,
      title: lang === 'id' ? '1. Input Temuan' : '1. Record Finding',
      desc:
        lang === 'id'
          ? 'Masuk Admin di header, buka Database (CRUD), lalu klik Tambah Temuan atau Import Excel.'
          : 'Sign in as Admin, open Database (CRUD), then click Add Finding or Import Excel.'
    },
    {
      icon: <BarChart3 className="w-3.5 h-3.5" />,
      title: lang === 'id' ? '2. Pantau & Filter' : '2. Monitor & Filter',
      desc:
        lang === 'id'
          ? 'Pantau KPI, panel Perlu Perhatian, dan grafik Dashboard atau tabel silang di Pengolahan Data.'
          : 'Review KPIs, Needs Attention panel, and Dashboard charts or Data Processing crosstabs.'
    },
    {
      icon: <MessageSquareText className="w-3.5 h-3.5" />,
      title: lang === 'id' ? '3. SBAR & Kode ICD' : '3. SBAR & ICD Code',
      desc:
        lang === 'id'
          ? 'Klik tombol SBAR pada temuan untuk membuat laporan, dan cek kode di menu Kodifikasi ICD.'
          : 'Click SBAR on any finding to draft a report, and verify codes in ICD Coding.'
    },
    {
      icon: <FileSpreadsheet className="w-3.5 h-3.5" />,
      title: lang === 'id' ? '4. Audit & Ekspor' : '4. Audit & Export',
      desc:
        lang === 'id'
          ? 'Cek anomali di Kualitas Data, lalu unduh Data_Temuan_K3.xlsx (Export Excel) atau Cetak / PDF.'
          : 'Check anomalies in Data Quality, then download Data_Temuan_K3.xlsx (Export Excel) or Print / PDF.'
    }
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        lang === 'id'
          ? 'Alur Kerja Dashboard & Glosarium K3 (ID–EN)'
          : 'Dashboard Workflow & OHS Glossary (ID–EN)'
      }
      maxWidth="2xl"
    >
      <div className="space-y-5">
        {/* Alur Kerja Praktis Penggunaan Dashboard */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-theme-text">
            <ListChecks className="w-4 h-4 text-[#337357] dark:text-[#6D9F71]" />
            <span>
              {lang === 'id' ? 'Alur Kerja Penggunaan SIGAP K3' : 'SIGAP K3 User Workflow'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
            {workflowSteps.map(step => (
              <div
                key={step.title}
                className="p-3 rounded-lg bg-theme-surface2 border border-theme-border space-y-1"
              >
                <div className="flex items-center gap-1.5 font-bold text-[#337357] dark:text-[#EA9AB2]">
                  {step.icon}
                  <span>{step.title}</span>
                </div>
                <p className="text-theme-textMuted leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Glosarium K3 Dwibahasa (Bahasa Inggris I) */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-theme-text">
              {lang === 'id'
                ? 'Glosarium Istilah Cedera Kerja (ID–EN)'
                : 'Occupational Injury Glossary (ID–EN)'}
            </span>
            <div className="relative w-full sm:w-56">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-theme-textMuted" />
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder={lang === 'id' ? 'Cari istilah...' : 'Search term...'}
                className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-theme-border bg-theme-surface text-theme-text focus:ring-2 focus:ring-[#E27396] focus:outline-none"
              />
            </div>
          </div>

          <div className="max-h-56 overflow-y-auto rounded-lg border border-theme-border">
            <table className="w-full text-left text-xs">
              <thead className="bg-theme-surface2/80 text-theme-textMuted font-semibold uppercase text-[10px] border-b border-theme-borderSubtle sticky top-0">
                <tr>
                  <th className="py-2 px-3">Indonesia</th>
                  <th className="py-2 px-3">English</th>
                  <th className="py-2 px-3">{lang === 'id' ? 'Kategori' : 'Category'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-theme-borderSubtle">
                {filteredGlossary.map(item => (
                  <tr key={item.idTerm} className="hover:bg-[#E27396]/[0.06]">
                    <td className="py-2 px-3 font-medium text-theme-text">{item.idTerm}</td>
                    <td className="py-2 px-3 text-[#337357] dark:text-[#EA9AB2] font-medium">
                      {item.enTerm}
                    </td>
                    <td className="py-2 px-3 text-theme-textMuted whitespace-nowrap">
                      {item.category}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex justify-end pt-2 border-t border-theme-borderSubtle">
          <Button variant="primary" size="sm" onClick={onClose}>
            {lang === 'id' ? 'Tutup' : 'Close'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};
