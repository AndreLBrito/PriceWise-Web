import type { ReactNode } from 'react';

import { Button } from './Button';
import { X } from 'lucide-react';

type DrawerProps = {
  children: ReactNode;
  isOpen: boolean;
  onClose: () => void;
  title: string;
};

export function Drawer({ children, isOpen, onClose, title }: DrawerProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm">
      <aside className="ml-auto flex h-full w-full max-w-xl animate-fade-in flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h2 className="text-lg font-bold text-slate-950">{title}</h2>
          <Button
            aria-label="Fechar"
            className="size-9 min-h-0 p-0"
            onClick={onClose}
            variant="ghost"
          >
            <X className="size-5" />
          </Button>
        </div>
        <div className="flex-1 overflow-y-auto p-6">{children}</div>
      </aside>
    </div>
  );
}
