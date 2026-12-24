import React from 'react';
import Link from 'next/link';

export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  disabled?: boolean;
  id?: string;
  'aria-label'?: string;
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
  children: React.ReactNode;
}

const baseStyles =
  'inline-flex items-center justify-center whitespace-nowrap rounded-lg font-semibold transition-[background-color,border-color,color,transform] duration-150 select-none focus-ring cursor-pointer active:translate-y-px disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none';

const primary = 'bg-[var(--brand-primary)] text-[var(--brand-on-primary)] hover:bg-[var(--brand-primary-hover)]';
const outline = 'border border-[var(--border-control)] text-[var(--text-ink)] hover:border-[var(--text-ink)] hover:bg-[var(--bg-canvas-subtle)]';

const variantStyles = {
  primary,
  outline,
  secondary: 'bg-[var(--bg-canvas-inset)] text-[var(--text-ink)] hover:bg-[var(--border-hairline-strong)]',
  ghost: 'text-[var(--text-body)] hover:bg-[var(--bg-canvas-subtle)] hover:text-[var(--text-ink)]',
};

const sizeStyles = {
  sm: 'h-9 px-3.5 text-sm gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
  lg: 'h-12 px-6 text-base gap-2.5',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  href,
  type = 'button',
  className = '',
  disabled = false,
  id,
  'aria-label': ariaLabel,
  onClick,
  children,
}) => {
  const combinedClasses = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (href) {
    return (
      <Link
        href={href}
        className={combinedClasses}
        id={id}
        aria-label={ariaLabel}
        onClick={onClick}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={combinedClasses}
      disabled={disabled}
      id={id}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
