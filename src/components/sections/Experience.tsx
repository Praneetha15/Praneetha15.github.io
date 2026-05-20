import React from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCE } from '../../data/experience';
import { SectionHeader } from '../ui/SectionHeader';
import { Badge } from '../ui/Badge';
import { useInView } from '../../hooks/useInView';

/**
 * Work experience timeline — each entry is a vertically connected card.
 */
export const Experience: React.FC = () => {
  const [ref, inView] = useInView();

  return (
    <section id="experience" className="py-24 bg-surface-800 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="Work experience"
          title="Where I've shipped"
          subtitle="Roles across AI product engineering, backend systems, and full-stack development."
        />

        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`relative space-y-8 transition-all duration-700
            ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          {/* Vertical timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-brand-500/60 via-brand-500/20 to-transparent hidden md:block" />

          {EXPERIENCE.map((job, idx) => (
            <article
              key={job.id}
              style={{ transitionDelay: `${idx * 120}ms` }}
              className="relative md:pl-16"
            >
              {/* Timeline dot */}
              <div className="absolute left-4 top-6 w-4 h-4 rounded-full border-2 border-brand-400 bg-surface-800 hidden md:flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-400" />
              </div>

              <div className="glass rounded-2xl p-6 hover:border-brand-500/25 transition-colors">
                {/* Header row */}
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Briefcase size={14} className="text-brand-400 flex-shrink-0" />
                      <h3 className="text-white font-bold text-base">{job.role}</h3>
                    </div>
                    <p className="text-brand-400 font-semibold text-sm">{job.company}</p>
                  </div>

                  <div className="flex flex-col items-end gap-1 text-xs text-slate-500">
                    <div className="flex items-center gap-1">
                      <Calendar size={12} />
                      <span>{job.startDate} – {job.endDate}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin size={12} />
                      <span>{job.location}</span>
                    </div>
                  </div>
                </div>

                {/* Bullet points */}
                <ul className="space-y-2.5 mb-4" role="list">
                  {job.bullets.map((point, i) => (
                    <li key={i} className="flex gap-3 text-slate-400 text-sm leading-relaxed">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-500 flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech tags */}
                {job.tags && (
                  <div className="flex flex-wrap gap-2 pt-3 border-t border-surface-600/50">
                    {job.tags.map((tag) => (
                      <Badge key={tag} variant="brand" size="sm">{tag}</Badge>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
