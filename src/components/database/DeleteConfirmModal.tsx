import React from 'react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { AlertTriangle } from 'lucide-react';
import { K3Finding } from '../../types/k3';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  finding: K3Finding | null;
}

export const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  finding
}) => {
  if (!finding) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Konfirmasi Hapus Temuan" maxWidth="md">
      <div className="space-y-4">
        <div className="flex items-center gap-3 p-3 bg-[#E5484D]/10 rounded-lg text-[#C5282D] dark:text-[#FF8A8E] border border-[#E5484D]/25">
          <AlertTriangle className="w-5 h-5 text-[#E5484D] shrink-0" />
          <p className="text-xs sm:text-sm">
            Apakah Anda yakin ingin menghapus temuan <strong>No. {finding.no}</strong> (
            <em>{finding.potensiBahaya}</em>)? Tindakan ini tidak dapat dibatalkan.
          </p>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-theme-border">
          <Button variant="secondary" onClick={onClose}>
            Batal
          </Button>
          <Button
            variant="danger"
            onClick={() => {
              onConfirm();
              onClose();
            }}
          >
            Hapus Temuan
          </Button>
        </div>
      </div>
    </Modal>
  );
};
