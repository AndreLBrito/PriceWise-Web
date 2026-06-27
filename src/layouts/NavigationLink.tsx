import { NavLink } from 'react-router-dom';

import { cn } from '@/utils/cn';

import type { NavigationItem } from './navigation';

export function NavigationLink({ item }: { item: NavigationItem }) {
  const Icon = item.icon;
  return (
    <NavLink
      className={({ isActive }) =>
        cn(
          'group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 transition-all duration-200 hover:bg-white/10 hover:text-white',
          isActive && 'bg-brand-600 text-white shadow-sm shadow-blue-950/30 hover:bg-brand-600',
        )
      }
      end={item.to === '/'}
      to={item.to}
    >
      <Icon className="size-[18px] shrink-0 transition-transform group-hover:scale-105" />
      <span>{item.label}</span>
    </NavLink>
  );
}
