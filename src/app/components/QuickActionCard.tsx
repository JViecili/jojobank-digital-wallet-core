import { LucideIcon } from 'lucide-react';

interface QuickActionCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  color: 'green' | 'red' | 'purple' | 'gold';
  onClick: () => void;
}

export function QuickActionCard({
  icon: Icon,
  title,
  description,
  color,
  onClick,
}: QuickActionCardProps) {
  const colors = {
    green: {
      bg: 'bg-[#22C55E]/10',
      text: 'text-[#22C55E]',
      hover: 'hover:border-[#22C55E]',
    },
    red: {
      bg: 'bg-[#EF4444]/10',
      text: 'text-[#EF4444]',
      hover: 'hover:border-[#EF4444]',
    },
    purple: {
      bg: 'bg-[#7C3AED]/10',
      text: 'text-[#7C3AED]',
      hover: 'hover:border-[#7C3AED]',
    },
    gold: {
      bg: 'bg-[#FACC15]/10',
      text: 'text-[#FACC15]',
      hover: 'hover:border-[#FACC15]',
    },
  };

  return (
    <button
      onClick={onClick}
      className={`bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all hover:scale-105 border-2 border-transparent ${colors[color].hover} w-full text-left`}
    >
      <div className="flex items-center gap-3">
        <div className={`p-3 rounded-lg ${colors[color].bg}`}>
          <Icon className={`w-6 h-6 ${colors[color].text}`} />
        </div>
        <div>
          <h3 className="font-semibold text-slate-900">{title}</h3>
          <p className="text-sm text-slate-600">{description}</p>
        </div>
      </div>
    </button>
  );
}
