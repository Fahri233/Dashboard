import React from 'react';
import { Modal } from './Modal';
import { Button } from './Button';
import { AlertTriangle, HelpCircle } from 'lucide-react';

interface ConfirmModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'danger' | 'warning' | 'primary';
  onConfirm: () => void | Promise<void>;
  onClose: () => void;
  isLoading?: boolean;
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  isOpen,
  title,
  message,
  confirmLabel = 'Konfirmasi',
  cancelLabel = 'Batal',
  variant = 'warning',
  onConfirm,
  onClose,
  isLoading = false,
}) => {
  const getIcon = () => {
    switch (variant) {
      case 'danger':
        return <AlertTriangle className="w-5 h-5 text-[#E5484D]" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-[#F5A524]" />;
      case 'primary':
      default:
        return <HelpCircle className="w-5 h-5 text-[#337357] dark:text-[#6D9F71]" />;
    }
  };

  const getIconBg = () => {
    switch (variant) {
      case 'danger':
        return 'bg-[#E5484D]/10 border-[#E5484D]/30';
      case 'warning':
        return 'bg-[#F5A524]/15 border-[#F5A524]/35';
      case 'primary':
      default:
        return 'bg-[#337357]/10 dark:bg-theme-surface2 border-[#6D9F71]/40 dark:border-theme-border';
    }
  };

  const getButtonVariant = () => {
    switch (variant) {
      case 'danger':
        return 'danger';
      case 'warning':
      case 'primary':
      default:
        return 'primary';
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} maxWidth="md">
      <div className="space-y-4">
        <div className="flex items-start gap-3.5">
          <div className={`p-2 rounded-lg border shrink-0 ${getIconBg()}`}>
            {getIcon()}
          </div>
          <div className="text-xs sm:text-sm text-theme-textMuted leading-relaxed whitespace-pre-line pt-0.5">
            {message}
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-theme-border">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            disabled={isLoading}
          >
            {cancelLabel}
          </Button>
          <Button
            type="button"
            variant={getButtonVariant()}
            onClick={onConfirm}
            disabled={isLoading}
          >
            {isLoading ? 'Memproses...' : confirmLabel}
          </Button>
        </div>
      </div>
    </Modal>
  );
};
