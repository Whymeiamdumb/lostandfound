import React from 'react';

type CardProps = {
  children: React.ReactNode;
  level?: 1 | 2 | 'highlight';
  className?: string;
};

export const Card = ({ children, level = 1, className = '' }: CardProps) => {
  let bgClass = "bg-[var(--color-surface-container-low)]";
  if (level === 2) bgClass = "bg-[var(--color-surface-container-high)]";
  if (level === 'highlight') bgClass = "bg-[var(--color-secondary-container)]";

  return (
    <div className={`${bgClass} p-8 rounded-none ${className}`}>
      {children}
    </div>
  );
};
