import { ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  color?: 'purple' | 'gold' | 'green' | 'red';
}

export function StatCard({ icon: Icon, label, value, trend, color = 'purple' }: StatCardProps) {
  const colors = {
    purple: {
      bg: 'bg-[#7C3AED]/10',
      text: 'text-[#7C3AED]',
      border: 'border-[#7C3AED]/20',
    },
    gold: {
      bg: 'bg-[#FACC15]/10',
      text: 'text-[#FACC15]',
      border: 'border-[#FACC15]/20',
    },
    green: {
      bg: 'bg-[#22C55E]/10',
      text: 'text-[#22C55E]',
      border: 'border-[#22C55E]/20',
    },
    red: {
      bg: 'bg-[#EF4444]/10',
      text: 'text-[#EF4444]',
      border: 'border-[#EF4444]/20',
    },
  };

  return (
    <div className={`bg-white rounded-xl p-6 shadow-md border-2 ${colors[color].border} hover:shadow-lg transition-all`}>
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg ${colors[color].bg}`}>
          <Icon className={`w-6 h-6 ${colors[color].text}`} />
        </div>
        {trend && (
          <div
            className={`text-sm font-medium ${
              trend.isPositive ? 'text-[#22C55E]' : 'text-[#EF4444]'
            }`}
          >
            {trend.isPositive ? '+' : '-'}{Math.abs(trend.value)}%
          </div>
        )}
      </div>
      <p className="text-sm text-slate-600 mb-1">{label}</p>
      <p className={`text-2xl font-bold ${colors[color].text}`}>{value}</p>
    </div>
  );
}
