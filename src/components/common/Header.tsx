import React, { useState } from 'react';
import { Printer, Sun, Moon, RotateCcw, Menu, Download, Share } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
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
              <h1 className="text-xs sm:text-base lg:text-lg font-extrabold tracking-tight uppercase text-[#337357] dark:text-white leading-snug sm:leading-tight">
                K3 SAFETY MONITORING PUSKESMAS TEGALREJO
              </h1>
              <p className="text-[11px] sm:text-xs text-[#337357]/85 dark:text-[#EA9AB2] font-medium truncate">
                Occupational Safety Risk Dashboard
              </p>
            </div>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0 no-print">
          {/* Install PWA Button (only visible when installable and not already standalone) */}
          {canInstall && (
            <Button
              variant="secondary"
              size="sm"
              onClick={handleInstallClick}
              title="Pasang sebagai Aplikasi (PWA)"
              icon={<Download className="w-3.5 h-3.5" />}
            >
              <span className="hidden lg:inline">Install App</span>
            </Button>
          )}

          {/* Reset to Excel Button (Accent #E27396) */}
          <Button
            variant="accent"
            size="sm"
            onClick={() => setIsResetModalOpen(true)}
            title="Reset ke Data Excel Asli"
            icon={<RotateCcw className="w-3.5 h-3.5" />}
          >
            <span className="hidden md:inline">Reset ke Excel</span>
          </Button>

          {/* Print / PDF Button (Primary #337357) */}
          <Button
            variant="primary"
            size="sm"
            onClick={handlePrint}
            title="Cetak atau Simpan PDF"
            icon={<Printer className="w-3.5 h-3.5" />}
          >
            <span className="hidden sm:inline">Cetak / PDF</span>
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
            Untuk memasang <strong>K3 Tegalrejo</strong> ke layar utama Safari:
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
