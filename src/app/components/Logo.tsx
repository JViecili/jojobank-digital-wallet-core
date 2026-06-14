import { Sparkles } from 'lucide-react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export function Logo({ size = 'md', showTagline = true }: LogoProps) {
  const sizes = {
    sm: 'text-xl',
    md: 'text-3xl',
    lg: 'text-5xl',
  };

  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center gap-2">
        <div className="relative">
          <Sparkles className={`${size === 'sm' ? 'w-6 h-6' : size === 'md' ? 'w-10 h-10' : 'w-14 h-14'} text-[#FACC15]`} />
          <div className="absolute inset-0 blur-lg bg-[#FACC15]/20" />
        </div>
        <h1 className={`${sizes[size]} font-bold bg-gradient-to-r from-[#2E1065] via-[#7C3AED] to-[#FACC15] bg-clip-text text-transparent`}>
          JojoBank
        </h1>
      </div>
      {showTagline && (
        <p className={`${size === 'sm' ? 'text-xs' : size === 'md' ? 'text-sm' : 'text-base'} text-slate-600 mt-1`}>
          Seu dinheiro em uma nova dimensão
        </p>
      )}
    </div>
  );
}
