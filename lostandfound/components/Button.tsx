import React from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'tertiary';
};

export const Button = ({ variant = 'primary', className = '', children, ...props }: ButtonProps) => {
  const baseStyle = "px-6 py-3 font-mono text-sm tracking-widest uppercase font-bold transition-all duration-300 focus:outline-none disabled:opacity-50";
  
  let variantStyle = "";
  if (variant === 'primary') {
    variantStyle = "gradient-gold text-[var(--color-on-primary)] rounded-sm hover:brightness-110 shadow-md hover:shadow-ambient";
  } else if (variant === 'secondary') {
    variantStyle = "border-ghost text-[var(--color-on-surface)] rounded-sm hover:bg-[color-mix(in_srgb,var(--color-outline-variant)_10%,transparent)]";
  } else if (variant === 'tertiary') {
    variantStyle = "text-[var(--color-primary-fixed)] hover:text-[var(--color-primary-container)] underline underline-offset-4";
  }

  return (
    <button className={`${baseStyle} ${variantStyle} ${className}`} {...props}>
      {children}
    </button>
  );
};
