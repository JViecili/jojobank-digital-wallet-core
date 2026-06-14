import { Loader2 } from 'lucide-react';

interface LoadingProps {
  message?: string;
}

export function Loading({ message = 'Carregando...' }: LoadingProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#F8FAFC]">
      <div className="relative">
        <Loader2 className="w-12 h-12 text-[#7C3AED] animate-spin" />
        <div className="absolute inset-0 blur-xl bg-[#7C3AED]/20" />
      </div>
      <p className="mt-4 text-slate-600">{message}</p>
    </div>
  );
}
