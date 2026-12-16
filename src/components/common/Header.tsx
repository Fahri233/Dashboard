import React, { useState } from 'react';
import { Printer, Sun, Moon, RotateCcw, Menu, Download, Share, Lock, LogOut } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { useK3Data } from '../../context/K3DataContext';
import { useToast } from '../../context/ToastContext';
import { usePwaInstall } from '../../hooks/usePwaInstall';
import { ConfirmModal } from './ConfirmModal';
import { Modal } from './Modal';
import { Button } from './Button';
import { K3Logo } from './K3Logo';

interface HeaderProps {
  onToggleSidebar?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onToggleSidebar }) => {
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang } = useLanguage();
  const { isAdmin, openLoginModal, logoutAdmin } = useAuth();
  const { resetToSeed } = useK3Data();
  const { showToast } = useToast();
  const { canInstall, promptInstall } = usePwaInstall();

  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const [isIosInstallModalOpen, setIsIosInstallModalOpen] = useState(false);

  const handleInstallClick = async () => {
    const result = await promptInstall();
    if (result === 'accepted') {
      showToast('Aplikasi K3 Tegalrejo berhasil dipasang!', 'success');
    } else if (result === 'ios') {
      setIsIosInstallModalOpen(true);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleConfirmReset = async () => {
    setIsResetting(true);
    try {
      await resetToSeed();
      showToast('Database berhasil dikembalikan ke 22 temuan Excel asli!', 'success');
      setIsResetModalOpen(false);
    } catch (err: any) {
      showToast(err?.message || 'Gagal mereset database', 'error');
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <header className="bg-[#FFDBE5] dark:bg-[#2B1D24] border-b border-[#EA9AB2] dark:border-[#E27396]/45 text-theme-text transition-colors sticky top-0 z-30 min-h-[64px] flex items-center">
      <div className="w-full px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3">
        {/* Left: Brand & Title aligned with sidebar width */}
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
          {onToggleSidebar && (
            <button
              onClick={onToggleSidebar}
              className="lg:hidden p-1.5 -ml-1 text-[#337357] dark:text-white hover:bg-[#EA9AB2]/20 rounded-lg transition-colors cursor-pointer shrink-0"
              aria-label="Buka Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}

          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <K3Logo className="w-8 h-8 sm:w-10 sm:h-10" />

            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-extrabold tracking-tight uppercase text-[#337357] dark:text-white leading-tight">
                SIGAP K3
              </h1>
              <p className="text-[11px] sm:text-xs text-[#337357]/85 dark:text-[#EA9AB2] font-medium uppercase tracking-wide truncate">
                K3 SAFETY MONITORING PUSKESMAS TEGALREJO
              </p>
            </div>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0 no-print">
          {/* Bilingual Toggle (ID / EN) */}
          <div
            className="inline-flex items-center rounded-lg border border-[#EA9AB2] dark:border-[#6D9F71] bg-white/80 dark:bg-theme-surface2 p-0.5 text-[11px] font-semibold"
            role="group"
            aria-label={lang === 'id' ? 'Pilih Bahasa' : 'Select Language'}
          >
            <button
              type="button"
              onClick={() => setLang('id')}
              className={`px-2 py-1 rounded-md transition-colors cursor-pointer ${
                lang === 'id'
                  ? 'bg-[#337357] text-white'
                  : 'text-[#337357] dark:text-white/80 hover:bg-[#EA9AB2]/20'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2 py-1 rounded-md transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#337357] text-white'
                  : 'text-[#337357] dark:text-white/80 hover:bg-[#EA9AB2]/20'
              }`}
            >
              EN
            </button>
          </div>

          {/* Install PWA Button (only visible when installable and not already standalone) */}
          {canInstall && (
            <Button
              variant="secondary"
              size="sm"
              onClick={handleInstallClick}
              title={lang === 'id' ? 'Pasang sebagai Aplikasi (PWA)' : 'Install as App (PWA)'}
              icon={<Download className="w-3.5 h-3.5" />}
            >
              <span className="hidden lg:inline">Install App</span>
            </Button>
          )}

          {/* Admin Login / Logout Button */}
          {isAdmin ? (
            <Button
              variant="secondary"
              size="sm"
              onClick={async () => {
                await logoutAdmin();
                showToast(
                  lang === 'id' ? 'Keluar dari Mode Admin (Hanya Lihat).' : 'Signed out to Viewer mode.',
                  'info'
                );
              }}
              title={lang === 'id' ? 'Keluar dari Mode Admin' : 'Sign out of Admin mode'}
              icon={<LogOut className="w-3.5 h-3.5" />}
            >
              <span className="hidden md:inline">{lang === 'id' ? 'Keluar Admin' : 'Logout Admin'}</span>
            </Button>
          ) : (
            <Button
              variant="secondary"
              size="sm"
              onClick={openLoginModal}
              title={lang === 'id' ? 'Masuk Mode Admin untuk Edit/CRUD' : 'Sign in as Admin for Edit/CRUD'}
              icon={<Lock className="w-3.5 h-3.5" />}
            >
              <span className="hidden md:inline">{lang === 'id' ? 'Masuk Admin' : 'Admin Login'}</span>
            </Button>
          )}

          {/* Reset to Excel Button (Admin only) */}
          {isAdmin && (
            <Button
              variant="accent"
              size="sm"
              onClick={() => setIsResetModalOpen(true)}
              title={lang === 'id' ? 'Reset ke Data Excel Asli' : 'Reset to Original Excel Data'}
              icon={<RotateCcw className="w-3.5 h-3.5" />}
            >
              <span className="hidden md:inline">{lang === 'id' ? 'Reset ke Excel' : 'Reset Excel'}</span>
            </Button>
          )}

          {/* Print / PDF Button (Primary #337357) */}
          <Button
            variant="primary"
            size="sm"
            onClick={handlePrint}
            title={lang === 'id' ? 'Cetak atau Simpan PDF' : 'Print or Save PDF'}
            icon={<Printer className="w-3.5 h-3.5" />}
          >
            <span className="hidden sm:inline">{lang === 'id' ? 'Cetak / PDF' : 'Print / PDF'}</span>
          </Button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Ganti ke Mode Terang' : 'Ganti ke Mode Gelap'}
            className="p-2 bg-white/80 dark:bg-theme-surface2 text-[#337357] dark:text-white rounded-lg border border-[#EA9AB2] dark:border-[#6D9F71] hover:bg-white dark:hover:bg-[#EA9AB2]/20 transition-colors cursor-pointer"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#E27396]" />
            ) : (
              <Moon className="w-4 h-4 text-[#337357]" />
            )}
          </button>
        </div>
      </div>

      {/* Confirmation Modal for Reset */}
      <ConfirmModal
        isOpen={isResetModalOpen}
        title="Reset Data ke Excel Asli"
        message="Apakah Anda yakin ingin mengembalikan seluruh data database ke 22 temuan Excel asli?\n\nSemua data temuan tambahan baru atau hasil editan akan digantikan dengan data bawaan."
        confirmLabel="Ya, Reset Database"
        cancelLabel="Batal"
        variant="warning"
        isLoading={isResetting}
        onConfirm={handleConfirmReset}
        onClose={() => setIsResetModalOpen(false)}
      />

      {/* iOS Safari Add to Home Screen Guide Modal */}
      <Modal
        isOpen={isIosInstallModalOpen}
        onClose={() => setIsIosInstallModalOpen(false)}
        title="Pasang Aplikasi di iPhone / iPad"
        maxWidth="sm"
      >
        <div className="space-y-3 text-xs sm:text-sm text-theme-text">
          <p className="text-theme-textMuted">
            Untuk memasang <strong>SIGAP K3</strong> ke layar utama Safari:
          </p>
          <ol className="list-decimal list-inside space-y-2">
            <li className="flex items-center gap-1.5">
              <span>1. Ketuk tombol <strong>Bagikan (Share)</strong></span>
              <Share className="w-4 h-4 text-[#337357] dark:text-[#6D9F71] inline shrink-0" />
              <span>di bilah Safari.</span>
            </li>
            <li>
              2. Gulir ke bawah lalu pilih <strong>&ldquo;Tambah ke Layar Utama&rdquo;</strong> (Add to Home Screen).
            </li>
            <li>
              3. Ketuk <strong>Tambah</strong> di pojok kanan atas.
            </li>
          </ol>
          <div className="pt-2 flex justify-end">
            <Button variant="primary" size="sm" onClick={() => setIsIosInstallModalOpen(false)}>
              Mengerti
            </Button>
          </div>
        </div>
      </Modal>
    </header>
  );
};
