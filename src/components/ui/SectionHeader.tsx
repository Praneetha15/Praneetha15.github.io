import React from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

/**
 * Consistent two-line heading block used at the top of each portfolio section.
 */
export const SectionHeader: React.FC<SectionHeaderProps> = ({ eyebrow, title, subtitle }) => (
  <div className="text-center mb-14">
    <span className="inline-block text-brand-400 text-sm font-semibold tracking-widest uppercase mb-3">
      {eyebrow}
    </span>
    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{title}</h2>
    {subtitle && (
      <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">{subtitle}</p>
    )}
    <div className="mt-6 mx-auto w-16 h-0.5 bg-gradient-to-r from-brand-500 to-accent-500 rounded-full" />
  </div>
);
