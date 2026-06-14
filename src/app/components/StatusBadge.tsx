interface StatusBadgeProps {
  status: 'active' | 'inactive' | 'pending' | 'success' | 'error';
  label?: string;
}

export function StatusBadge({ status, label }: StatusBadgeProps) {
  const styles = {
    active: {
      bg: 'bg-[#22C55E]/10',
      text: 'text-[#22C55E]',
      label: label || 'Ativa',
    },
    inactive: {
      bg: 'bg-slate-100',
      text: 'text-slate-600',
      label: label || 'Inativa',
    },
    pending: {
      bg: 'bg-[#FACC15]/10',
      text: 'text-[#FACC15]',
      label: label || 'Pendente',
    },
    success: {
      bg: 'bg-[#22C55E]/10',
      text: 'text-[#22C55E]',
      label: label || 'Sucesso',
    },
    error: {
      bg: 'bg-[#EF4444]/10',
      text: 'text-[#EF4444]',
      label: label || 'Erro',
    },
  };

  const style = styles[status];

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${style.bg} ${style.text}`}
    >
      {style.label}
    </span>
  );
}
