import React, { useState, useEffect } from 'react';
import { Lock, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { Modal } from './Modal';
import { Button } from './Button';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../context/ToastContext';

export const AdminLoginModal: React.FC = () => {
  const { isLoginModalOpen, closeLoginModal, loginAdmin } = useAuth();
  const { lang } = useLanguage();
  const { showToast } = useToast();

  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isLoginModalOpen) {
      setPassword('');
      setShowPassword(false);
      setErrorMsg(null);
    }
  }, [isLoginModalOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) {
      setErrorMsg(lang === 'id' ? 'Sandi wajib diisi.' : 'Password is required.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);
    try {
      await loginAdmin(password);
      showToast(
        lang === 'id'
          ? 'Berhasil masuk sebagai Admin K3! Akses CRUD dibuka.'
          : 'Signed in as OHS Admin! Full CRUD access enabled.',
        'success'
      );
    } catch (err: any) {
      setErrorMsg(
        err?.message || (lang === 'id' ? 'Sandi Admin tidak sesuai.' : 'Invalid Admin password.')
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isLoginModalOpen}
      onClose={closeLoginModal}
      title={lang === 'id' ? 'Masuk Mode Admin K3' : 'Sign In as OHS Admin'}
      maxWidth="sm"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex items-start gap-3 p-3 rounded-lg bg-theme-surface2 border border-theme-border text-xs text-theme-textMuted">
          <ShieldCheck className="w-4 h-4 text-[#337357] dark:text-[#6D9F71] shrink-0 mt-0.5" />
          <span>
            {lang === 'id'
              ? 'Mode Admin membuka akses Tambah, Edit, Hapus, Import Excel, dan Reset Database Turso.'
              : 'Admin mode unlocks Create, Edit, Delete, Excel Import, and Turso Database Reset.'}
          </span>
        </div>

        <div>
          <label className="block text-xs font-semibold text-theme-textMuted mb-1.5">
            {lang === 'id' ? 'Sandi Admin' : 'Admin Password'}
          </label>
          <div className="relative">
            <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-theme-textMuted" />
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder={lang === 'id' ? 'Masukkan sandi admin...' : 'Enter admin password...'}
              autoFocus
              className="w-full pl-9 pr-10 py-2 text-xs sm:text-sm rounded-lg border border-theme-border bg-theme-surface text-theme-text focus:ring-2 focus:ring-[#E27396] focus:border-[#E27396] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword(prev => !prev)}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-theme-textMuted hover:text-theme-text p-1 cursor-pointer"
              aria-label={showPassword ? 'Sembunyikan sandi' : 'Lihat sandi'}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errorMsg && <p className="text-xs text-[#E5484D] mt-1.5 font-medium">{errorMsg}</p>}
        </div>

        <div className="flex items-center justify-end gap-2 pt-2 border-t border-theme-borderSubtle">
          <Button type="button" variant="secondary" size="sm" onClick={closeLoginModal} disabled={isSubmitting}>
            {lang === 'id' ? 'Batal' : 'Cancel'}
          </Button>
          <Button type="submit" variant="primary" size="sm" disabled={isSubmitting}>
            {isSubmitting
              ? lang === 'id'
                ? 'Memeriksa...'
                : 'Verifying...'
              : lang === 'id'
              ? 'Masuk Admin'
              : 'Sign In'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
