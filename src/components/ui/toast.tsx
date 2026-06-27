import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { CircleCheck, CircleX } from 'lucide-react';

import { cn } from '@/utils/cn';

import { ToastContext, type ToastTone } from './toastContext';

type Toast = {
  id: number;
  message: string;
  tone: ToastTone;
};

type ToastProviderProps = {
  children: ReactNode;
};

const tones: Record<ToastTone, string> = {
  error: 'border-red-200 bg-red-50 text-red-700',
  success: 'border-emerald-200 bg-white text-slate-700',
};

export function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((message: string, tone: ToastTone = 'success') => {
    const id = Date.now();
    setToasts((currentToasts) => [...currentToasts, { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((currentToasts) => currentToasts.filter((toast) => toast.id !== id));
    }, 3500);
  }, []);

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed right-4 top-4 z-[60] w-full max-w-sm space-y-3" aria-live="polite">
        {toasts.map((toast) => (
          <div
            className={cn(
              'flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium shadow-xl shadow-slate-950/10',
              tones[toast.tone],
            )}
            key={toast.id}
          >
            {toast.tone === 'success' ? (
              <CircleCheck className="size-5 text-emerald-600" />
            ) : (
              <CircleX className="size-5 text-red-600" />
            )}
            {toast.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
