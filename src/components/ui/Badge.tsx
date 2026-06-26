import type { ReactNode } from 'react';

import { cn } from '@/utils/cn';

type BadgeTone = 'emerald' | 'slate' | 'amber' | 'red' | 'blue';

type BadgeProps = {
  children: ReactNode;
  tone?: BadgeTone;
};

const tones: Record<BadgeTone, string> = {
  amber: 'bg-amber-50 text-amber-700 ring-amber-100',
  blue: 'bg-sky-50 text-sky-700 ring-sky-100',
  emerald: 'bg-brand-50 text-brand-700 ring-brand-100',
  red: 'bg-red-50 text-red-700 ring-red-100',
  slate: 'bg-slate-100 text-slate-700 ring-slate-200',
};

export function Badge({ children, tone = 'slate' }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1',
        tones[tone],
      )}
    >
      {children}
    </span>
  );
}
