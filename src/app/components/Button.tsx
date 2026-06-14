import { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'outline';
  children: ReactNode;
}

export function Button({ variant = 'primary', children, className = '', ...props }: ButtonProps) {
  const baseStyles = 'px-6 py-3 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-[#7C3AED] text-white hover:bg-[#6D28D9] active:scale-95',
    secondary: 'bg-[#2E1065] text-white hover:bg-[#1E0B42] active:scale-95',
    success: 'bg-[#22C55E] text-white hover:bg-[#16A34A] active:scale-95',
    danger: 'bg-[#EF4444] text-white hover:bg-[#DC2626] active:scale-95',
    outline: 'border-2 border-[#7C3AED] text-[#7C3AED] hover:bg-[#7C3AED] hover:text-white active:scale-95',
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
