import React from 'react';
import { Code2, Layers, Brain, Cloud, Database, Award } from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/skills';
import { SectionHeader } from '../ui/SectionHeader';
import { useInView } from '../../hooks/useInView';

/** Maps icon key strings (stored in data) to actual Lucide components. */
const ICON_MAP: Record<string, React.ElementType> = {
  Code2, Layers, Brain, Cloud, Database, Award,
};

/**
 * Skills section — renders each skill category as a glass card with pill badges.
 */
export const Skills: React.FC = () => {
  const [ref, inView] = useInView();

  return (
    <section id="skills" className="py-24 bg-surface-900 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="Technical skills"
          title="What I work with"
          subtitle="A curated stack spanning AI systems, distributed infrastructure, and modern full-stack development."
        />

        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-5 transition-all duration-700
            ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          {SKILL_CATEGORIES.map(({ label, icon, skills }, idx) => {
            const Icon = ICON_MAP[icon] ?? Code2;
            /* Staggered delay via inline style */
            return (
              <div
                key={label}
                style={{ transitionDelay: `${idx * 80}ms` }}
                className="glass rounded-2xl p-6 hover:border-brand-500/25 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-lg bg-brand-500/10 flex items-center justify-center flex-shrink-0">
                    <Icon size={18} className="text-brand-400" />
                  </div>
                  <h3 className="text-white font-semibold text-sm">{label}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium
                        bg-surface-700 text-slate-300 border border-surface-500/60
                        hover:border-brand-500/40 hover:text-brand-300 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
