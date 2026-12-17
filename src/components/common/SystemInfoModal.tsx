import React, { useState, useMemo } from 'react';
import { Cpu, Database, FileSpreadsheet, Smartphone, ArrowRight, Search } from 'lucide-react';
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

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={lang === 'id' ? 'Info Sistem & Glosarium K3 (ID–EN)' : 'System Architecture & OHS Glossary (ID–EN)'}
      maxWidth="2xl"
    >
      <div className="space-y-5">
        {/* Arsitektur & Alur Data (PTI) */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-theme-text">
            <Cpu className="w-4 h-4 text-[#337357] dark:text-[#6D9F71]" />
            <span>{lang === 'id' ? 'Alur Data & Teknologi SIGAP K3' : 'SIGAP K3 Data Flow & Stack'}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
            <div className="p-3 rounded-lg bg-theme-surface2 border border-theme-border space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-[#337357] dark:text-[#EA9AB2]">
                <Smartphone className="w-3.5 h-3.5" />
                <span>1. Frontend PWA</span>
              </div>
              <p className="text-theme-textMuted">React + TS + Vite; installable di HP & Desktop.</p>
            </div>
            <div className="p-3 rounded-lg bg-theme-surface2 border border-theme-border space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-[#337357] dark:text-[#EA9AB2]">
                <ArrowRight className="w-3.5 h-3.5" />
                <span>2. Serverless API</span>
              </div>
              <p className="text-theme-textMuted">/api/auth & /api/findings dengan proteksi Admin.</p>
            </div>
            <div className="p-3 rounded-lg bg-theme-surface2 border border-theme-border space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-[#337357] dark:text-[#EA9AB2]">
                <Database className="w-3.5 h-3.5" />
                <span>3. Turso libSQL</span>
              </div>
              <p className="text-theme-textMuted">Sinkronisasi real-time antar web & aplikasi.</p>
            </div>
            <div className="p-3 rounded-lg bg-theme-surface2 border border-theme-border space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-[#337357] dark:text-[#EA9AB2]">
                <FileSpreadsheet className="w-3.5 h-3.5" />
                <span>4. Excel & SBAR</span>
              </div>
              <p className="text-theme-textMuted">Ekspor tblK3 (DASHBOARD.xlsx) & laporan SBAR.</p>
            </div>
          </div>
        </div>

        {/* Glosarium K3 Dwibahasa (Bahasa Inggris I) */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-theme-text">
              {lang === 'id' ? 'Glosarium Istilah Cedera Kerja (ID–EN)' : 'Occupational Injury Glossary (ID–EN)'}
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
                    <td className="py-2 px-3 text-[#337357] dark:text-[#EA9AB2] font-medium">{item.enTerm}</td>
                    <td className="py-2 px-3 text-theme-textMuted whitespace-nowrap">{item.category}</td>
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
