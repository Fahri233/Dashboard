import React, { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  TableProperties,
  Database,
  ShieldAlert,
  ClipboardCheck,
  X
} from 'lucide-react';
import { useK3Data } from '../../context/K3DataContext';
import { useLanguage } from '../../context/LanguageContext';
import { detectDataQualityAnomalies } from '../../lib/data-quality';
import { K3Logo } from './K3Logo';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { findings } = useK3Data();
  const { lang } = useLanguage();
  const anomalies = detectDataQualityAnomalies(findings);
  const warningCount = anomalies.length;

  // Tutup sidebar saat menekan tombol Escape di keyboard
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const navItems = [
    {
      to: '/',
      label: lang === 'id' ? 'Dashboard' : 'Dashboard',
      icon: <LayoutDashboard className="w-4 h-4" />
    },
    {
      to: '/pengolahan',
      label: lang === 'id' ? 'Pengolahan Data' : 'Data Processing',
      icon: <TableProperties className="w-4 h-4" />
    },
    {
      to: '/database',
      label: lang === 'id' ? 'Database (CRUD)' : 'Database (CRUD)',
      icon: <Database className="w-4 h-4" />
    },
    {
      to: '/kualitas-data',
      label: lang === 'id' ? 'Kualitas Data' : 'Data Quality',
      icon: <ShieldAlert className="w-4 h-4" />,
      badge: warningCount > 0 ? warningCount : undefined
    },
    {
      to: '/panduan',
      label: lang === 'id' ? 'Pelaporan & Panduan' : 'Reporting & Guide',
      icon: <ClipboardCheck className="w-4 h-4" />
    }
  ];

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#1B2A22]/60 backdrop-blur-xs lg:hidden transition-opacity no-print"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar container: Full Dark Spring Green #337357 (light) / deep forest (dark) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 max-w-[85vw] bg-[#337357] dark:bg-[#16221C] text-white border-r border-[#337357] dark:border-[#EA9AB2]/30 transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:z-auto lg:w-60 lg:shrink-0 lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] no-print flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Mobile drawer header */}
        <div className="flex items-center justify-between p-4 lg:hidden border-b border-white/15 bg-[#2A6048] dark:bg-[#1B2A22]">
          <div className="flex items-center gap-2.5">
            <div className="p-1 bg-[#FFDBE5] rounded-lg">
              <K3Logo className="w-7 h-7" />
            </div>
            <div>
              <span className="font-extrabold text-xs uppercase text-white block leading-tight">
                SIGAP K3
              </span>
              <span className="text-[11px] text-[#FFDBE5] font-medium">
                Puskesmas Tegalrejo
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Tutup menu navigasi"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation list */}
        <nav className="p-3 space-y-1.5 flex-1 overflow-y-auto">
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => onClose()}
              className={({ isActive }) =>
                `flex items-center justify-between px-3 py-2.5 rounded-lg font-medium text-xs sm:text-sm transition-colors ${
                  isActive
                    ? 'bg-[#FFDBE5] text-[#1B2A22] font-semibold'
                    : 'text-white/90 hover:bg-[#E27396]/15 hover:text-white'
                }`
              }
            >
              <div className="flex items-center gap-2.5">
                {item.icon}
                <span>{item.label}</span>
              </div>
              {item.badge !== undefined && (
                <span className="px-2 py-0.5 text-[11px] font-bold rounded-md bg-[#E27396] text-[#1B2A22]">
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Footer info in sidebar */}
        <div className="p-4 border-t border-white/15 text-xs bg-[#2A6048] dark:bg-[#1B2A22]/70">
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-medium text-white/80">
              {lang === 'id' ? 'Total Temuan' : 'Total Findings'}
            </span>
            <span className="font-bold text-white">{findings.length}</span>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-white/80">
            <span className="w-2 h-2 rounded-full bg-[#3FB68B] shrink-0" />
            <span>{lang === 'id' ? 'Database Online' : 'Database Online'}</span>
          </div>
        </div>
      </aside>
    </>
  );
};
