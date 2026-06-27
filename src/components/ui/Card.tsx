import type { HTMLAttributes, ReactNode } from 'react';

import { cn } from '@/utils/cn';

type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export function Card({ children, className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-slate-200 bg-white p-6 shadow-panel transition-shadow duration-200',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
