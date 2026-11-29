import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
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
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#F5A3BE] focus:ring-offset-1 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer';

  const sizeClasses = {
    sm: 'text-xs px-2.5 py-1.5 gap-1.5',
    md: 'text-sm px-3.5 py-2 gap-2',
    lg: 'text-base px-5 py-2.5 gap-2.5'
  }[size];

  const variantClasses = {
    // Primary: solid matcha-500, dark text, no gradient
    primary: 'bg-[#8AAE5F] text-[#172019] hover:bg-[#7D9F54] dark:bg-[#8AAE5F] dark:hover:bg-[#97BD68] dark:text-[#172019] font-semibold border border-transparent shadow-subtle',
    // Secondary: outline tipis netral, hover latar pink-200 (opacity rendah)
    secondary: 'border border-matcha-200 dark:border-theme-border bg-theme-surface text-theme-text hover:bg-[#FBD0DE]/25 dark:hover:bg-[#FBD0DE]/10 hover:border-[#F5A3BE]/50',
    outline: 'border border-matcha-200 dark:border-theme-border bg-transparent text-theme-text hover:bg-matcha-50 dark:hover:bg-theme-surface2',
    danger: 'bg-[#E5484D] text-white hover:bg-[#D43D42] dark:bg-[#E5484D] dark:hover:bg-[#C5282D] font-medium border border-transparent shadow-subtle',
    ghost: 'text-theme-text hover:bg-matcha-50 dark:hover:bg-theme-surface2 border border-transparent'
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
