import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'brand' | 'accent' | 'neutral';
  size?: 'sm' | 'md';
}

/**
 * Pill badge for skill tags and technology labels.
 */
export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  size = 'sm',
}) => {
  const variantClasses = {
    brand:   'bg-brand-500/10 text-brand-400 border-brand-500/20',
    accent:  'bg-accent-500/10 text-accent-400 border-accent-500/20',
    neutral: 'bg-surface-600 text-slate-400 border-surface-500',
  };

  const sizeClasses = {
    sm: 'px-2.5 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border font-medium
        ${variantClasses[variant]} ${sizeClasses[size]}`}
    >
      {children}
    </span>
  );
};
