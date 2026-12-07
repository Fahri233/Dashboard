import React, { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  TableProperties,
  Database,
  ShieldAlert,
  X
} from 'lucide-react';
import { useK3Data } from '../../context/K3DataContext';
import { detectDataQualityAnomalies } from '../../lib/data-quality';
import { K3Logo } from './K3Logo';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { findings } = useK3Data();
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
      label: 'Dashboard',
      icon: <LayoutDashboard className="w-4 h-4" />
    },
    {
      to: '/pengolahan',
      label: 'Pengolahan Data',
      icon: <TableProperties className="w-4 h-4" />
    },
    {
      to: '/database',
      label: 'Database (CRUD)',
      icon: <Database className="w-4 h-4" />
    },
    {
      to: '/kualitas-data',
      label: 'Kualitas Data',
      icon: <ShieldAlert className="w-4 h-4" />,
      badge: warningCount > 0 ? warningCount : undefined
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

      {/* Sidebar container */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 max-w-[85vw] bg-theme-surface2/60 dark:bg-theme-surface border-r border-theme-border transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:z-auto lg:w-60 lg:shrink-0 lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] no-print flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Mobile drawer header */}
        <div className="flex items-center justify-between p-4 lg:hidden border-b border-theme-border bg-theme-surface2/60">
          <div className="flex items-center gap-2.5">
            <K3Logo className="w-8 h-8" />
            <div>
              <span className="font-extrabold text-xs uppercase text-[#337357] dark:text-white block leading-tight">
                K3 SAFETY MONITORING
              </span>
              <span className="text-[11px] text-[#6D9F71] font-medium">
                Puskesmas Tegalrejo
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-theme-textMuted hover:text-theme-text hover:bg-[#EA9AB2]/20 transition-colors cursor-pointer"
            aria-label="Tutup menu navigasi"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation list */}
        <nav className="p-3 space-y-1 flex-1 overflow-y-auto">
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => onClose()}
              className={({ isActive }) =>
                `flex items-center justify-between px-3 py-2.5 rounded-lg font-medium text-xs sm:text-sm transition-colors ${
                  isActive
                    ? 'bg-[#337357] text-white font-semibold'
                    : 'text-[#1B2A22] dark:text-white hover:bg-[#6D9F71]/15'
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
        <div className="p-4 border-t border-theme-borderSubtle text-xs bg-theme-surface/70 dark:bg-theme-surface2/50">
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-medium text-theme-textMuted">Total Temuan</span>
            <span className="font-bold text-theme-text">{findings.length}</span>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-theme-textSubtle">
            <span className="w-2 h-2 rounded-full bg-[#3FB68B] shrink-0" />
            <span>Database Online</span>
          </div>
        </div>
      </aside>
    </>
  );
};
