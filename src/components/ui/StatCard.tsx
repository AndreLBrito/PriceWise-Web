import { cn } from '@/utils/cn';

type StatCardProps = {
  label: string;
  tone?: 'emerald' | 'blue' | 'amber' | 'slate';
  trend?: string;
  value: string;
};

const tones = {
  amber: 'bg-amber-50 text-amber-700 ring-amber-100',
  blue: 'bg-sky-50 text-sky-700 ring-sky-100',
  emerald: 'bg-brand-50 text-brand-700 ring-brand-100',
  slate: 'bg-slate-100 text-slate-700 ring-slate-200',
};

export function StatCard({ label, tone = 'slate', trend, value }: StatCardProps) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/50">
      <div className="flex items-start justify-between gap-4">
        <p className="text-sm font-medium text-slate-600">{label}</p>
        {trend ? (
          <span
            className={cn('rounded-full px-2.5 py-1 text-xs font-semibold ring-1', tones[tone])}
          >
            {trend}
          </span>
        ) : null}
      </div>
      <p className="mt-4 text-3xl font-semibold tracking-tight text-slate-950">{value}</p>
    </div>
  );
}
