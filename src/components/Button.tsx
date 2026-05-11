import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'tertiary';
  className?: string;
  onClick?: () => void;
  href?: string;
}

export function Button({ children, variant = 'primary', className = '', onClick, href }: ButtonProps) {
  const baseStyles = 'rounded-full px-7 py-3 text-sm md:text-base font-medium transition-all duration-200 active:scale-95 inline-flex items-center justify-center';
  
  const variants = {
    primary: 'bg-[#051A24] text-white shadow-primary hover:opacity-90',
    secondary: 'bg-white text-[#051A24] shadow-secondary hover:bg-slate-50',
    tertiary: 'bg-white text-[#0D212C] shadow-tertiary hover:bg-slate-50',
  };

  const combinedStyles = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={combinedStyles}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={combinedStyles}>
      {children}
    </button>
  );
}
