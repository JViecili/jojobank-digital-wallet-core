import { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'success' | 'error' | 'warning' | 'purple' | 'gold';
  size?: 'sm' | 'md' | 'lg';
}

export function Badge({ children, variant = 'default', size = 'md' }: BadgeProps) {
  const variants = {
    default: 'bg-slate-100 text-slate-700',
    success: 'bg-[#22C55E]/10 text-[#22C55E]',
    error: 'bg-[#EF4444]/10 text-[#EF4444]',
    warning: 'bg-[#FACC15]/10 text-[#FACC15]',
    purple: 'bg-[#7C3AED]/10 text-[#7C3AED]',
    gold: 'bg-[#FACC15]/10 text-[#2E1065]',
  };

  const sizes = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-0.5',
    lg: 'text-base px-3 py-1',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full font-medium ${variants[variant]} ${sizes[size]}`}
    >
      {children}
    </span>
  );
}
