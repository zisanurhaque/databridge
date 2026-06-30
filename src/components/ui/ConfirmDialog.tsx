import React from 'react';
import { Modal } from './Modal';
import { Button } from './Button';
import { FaExclamationTriangle } from 'react-icons/fa';

export interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  title: string;
  message: React.ReactNode;
  confirmText?: string;
  cancelText?: string;
  isDestructive?: boolean;
  isLoading?: boolean;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  isDestructive = false,
  isLoading = false
}) => {
  const handleConfirm = async () => {
    try {
      await onConfirm();
    } catch (err) {
      console.error('ConfirmDialog action failed:', err);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm">
      <div className="flex flex-col gap-4">
        <div className="flex items-start gap-3.5">
          {isDestructive && (
            <div className="p-2 rounded-xl bg-danger-50 text-danger-600 shrink-0 mt-0.5">
              <FaExclamationTriangle className="h-5 w-5" />
            </div>
          )}
          <div className="flex-1 text-sm text-secondary-600 font-sans leading-relaxed">
            {typeof message === 'string' ? <p>{message}</p> : message}
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 mt-2 pt-4 border-t border-secondary-100">
          <Button
            variant="outline"
            size="sm"
            onClick={onClose}
            disabled={isLoading}
          >
            {cancelText}
          </Button>
          <Button
            variant={isDestructive ? 'danger' : 'primary'}
            size="sm"
            onClick={handleConfirm}
            isLoading={isLoading}
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </Modal>
  );
};
