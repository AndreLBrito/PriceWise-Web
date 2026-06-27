import { cn } from '@/utils/cn';
import type { LucideIcon } from 'lucide-react';

type StatCardProps = {
  label: string;
  icon?: LucideIcon;
  tone?: 'emerald' | 'blue' | 'amber' | 'slate' | 'violet';
  trend?: string;
  value: string;
};

const tones = {
  amber: 'bg-amber-50 text-amber-700 ring-amber-100',
  blue: 'bg-sky-50 text-sky-700 ring-sky-100',
  emerald: 'bg-brand-50 text-brand-700 ring-brand-100',
  slate: 'bg-slate-100 text-slate-700 ring-slate-200',
  violet: 'bg-violet-50 text-violet-700 ring-violet-100',
};

export function StatCard({ icon: Icon, label, tone = 'slate', trend, value }: StatCardProps) {
  return (
    <div className="group rounded-xl border border-slate-200 bg-white p-5 shadow-panel transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-200/60">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          {Icon ? (
            <span
              className={cn(
                'flex size-10 items-center justify-center rounded-xl ring-1 ring-inset',
                tones[tone],
              )}
            >
              <Icon className="size-5" />
            </span>
          ) : null}
          <p className="text-sm font-medium text-slate-600">{label}</p>
        </div>
        {trend ? (
          <span
            className={cn('rounded-full px-2.5 py-1 text-xs font-semibold ring-1', tones[tone])}
          >
            {trend}
          </span>
        ) : null}
      </div>
      <p className="mt-5 text-3xl font-bold tracking-tight text-slate-950">{value}</p>
    </div>
  );
}
