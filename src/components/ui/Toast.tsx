import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { FaTimes, FaCheckCircle, FaExclamationCircle, FaExclamationTriangle, FaInfoCircle } from 'react-icons/fa';
import { motion, AnimatePresence } from 'motion/react';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastMessage {
  id: string;
  type: ToastType;
  title?: string;
  message: string;
  duration?: number;
}

interface ToastContextType {
  toast: {
    success: (message: string, title?: string, duration?: number) => void;
    error: (message: string, title?: string, duration?: number) => void;
    warning: (message: string, title?: string, duration?: number) => void;
    info: (message: string, title?: string, duration?: number) => void;
    show: (toast: Omit<ToastMessage, 'id'>) => void;
  };
  dismiss: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const show = useCallback(({ type, title, message, duration = 4000 }: Omit<ToastMessage, 'id'>) => {
    const id = `toast-${Math.random().toString(36).substring(2, 9)}`;
    const newToast: ToastMessage = { id, type, title, message, duration };

    setToasts((prev) => [...prev, newToast]);

    if (duration > 0) {
      setTimeout(() => {
        dismiss(id);
      }, duration);
    }
  }, [dismiss]);

  const toast = {
    success: (msg: string, title?: string, dur?: number) => show({ type: 'success', title, message: msg, duration: dur }),
    error: (msg: string, title?: string, dur?: number) => show({ type: 'error', title, message: msg, duration: dur }),
    warning: (msg: string, title?: string, dur?: number) => show({ type: 'warning', title, message: msg, duration: dur }),
    info: (msg: string, title?: string, dur?: number) => show({ type: 'info', title, message: msg, duration: dur }),
    show,
  };

  const icons = {
    success: <FaCheckCircle className="h-5 w-5 text-success-600 shrink-0" />,
    error: <FaExclamationCircle className="h-5 w-5 text-danger-600 shrink-0" />,
    warning: <FaExclamationTriangle className="h-5 w-5 text-warning-600 shrink-0" />,
    info: <FaInfoCircle className="h-5 w-5 text-blue-600 shrink-0" />
  };

  const bgClasses = {
    success: 'bg-white border-success-100 shadow-success-500/5',
    error: 'bg-white border-danger-100 shadow-danger-500/5',
    warning: 'bg-white border-warning-100 shadow-warning-500/5',
    info: 'bg-white border-blue-100 shadow-blue-500/5'
  };

  return (
    <ToastContext.Provider value={{ toast, dismiss }}>
      {children}
      
      {/* Toast Portal/Container */}
      <div className="fixed bottom-5 right-5 z-[9999] flex flex-col gap-3 w-full max-w-sm pointer-events-none px-4 sm:px-0">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.9, transition: { duration: 0.2 } }}
              transition={{ type: 'spring', stiffness: 350, damping: 28 }}
              className={`
                pointer-events-auto flex items-start gap-3 p-4 rounded-xl border shadow-xl w-full
                ${bgClasses[t.type]}
              `}
              role="alert"
            >
              <div className="mt-0.5">{icons[t.type]}</div>
              <div className="flex-1 font-sans text-xs sm:text-sm">
                {t.title && <p className="font-bold text-secondary-900 mb-0.5 leading-tight">{t.title}</p>}
                <p className="text-secondary-600 font-medium leading-relaxed">{t.message}</p>
              </div>
              <button
                type="button"
                onClick={() => dismiss(t.id)}
                className="text-secondary-400 hover:text-secondary-600 rounded-lg p-0.5 hover:bg-secondary-50 transition-colors shrink-0"
                aria-label="Dismiss alert"
              >
                <FaTimes className="h-4 w-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (context === undefined) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};
