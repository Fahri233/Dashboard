import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'accent' | 'secondary' | 'outline' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  className = '',
  disabled,
  ...props
}) => {
  const baseClasses =
    'inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#E27396] focus:ring-offset-1 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer';

  const sizeClasses = {
    sm: 'text-xs px-2.5 py-1.5 gap-1.5',
    md: 'text-sm px-3.5 py-2 gap-2',
    lg: 'text-base px-5 py-2.5 gap-2.5'
  }[size];

  const variantClasses = {
    // Primary: solid #337357 with white text (5.63:1 contrast)
    primary:
      'bg-[#337357] text-white hover:bg-[#337357]/90 font-semibold border border-transparent shadow-subtle',
    // Accent: solid #E27396 with #1B2A22 text (5.09:1 contrast)
    accent:
      'bg-[#E27396] text-[#1B2A22] hover:bg-[#EA9AB2] font-semibold border border-transparent shadow-subtle',
    // Secondary: outline #6D9F71 / soft border, subtle hover
    secondary:
      'border border-[#6D9F71] dark:border-[#6D9F71]/70 bg-theme-surface text-[#337357] dark:text-white hover:bg-[#EA9AB2]/15 hover:border-[#E27396]',
    outline:
      'border border-[#6D9F71] bg-transparent text-[#337357] dark:text-white hover:bg-[#6D9F71]/15',
    // Semantic danger (not replaced by palette)
    danger:
      'bg-[#E5484D] text-white hover:bg-[#D43D42] font-medium border border-transparent shadow-subtle',
    ghost:
      'text-[#337357] dark:text-white hover:bg-[#EA9AB2]/15 border border-transparent'
  }[variant];

  return (
    <button
      className={`${baseClasses} ${sizeClasses} ${variantClasses} ${className}`}
      disabled={disabled}
      {...props}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </button>
  );
};
