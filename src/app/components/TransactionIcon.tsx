import { TrendingUp, TrendingDown, ArrowLeftRight, HelpCircle } from 'lucide-react';

interface TransactionIconProps {
  type: 'deposit' | 'withdrawal' | 'transfer' | string;
  size?: 'sm' | 'md' | 'lg';
}

export function TransactionIcon({ type, size = 'md' }: TransactionIconProps) {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  const iconSize = sizes[size];

  switch (type) {
    case 'deposit':
      return <TrendingUp className={`${iconSize} text-[#22C55E]`} />;
    case 'withdrawal':
      return <TrendingDown className={`${iconSize} text-[#EF4444]`} />;
    case 'transfer':
      return <ArrowLeftRight className={`${iconSize} text-[#7C3AED]`} />;
    default:
      return <HelpCircle className={`${iconSize} text-slate-400`} />;
  }
}
