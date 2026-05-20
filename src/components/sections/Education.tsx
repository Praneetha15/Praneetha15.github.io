import React from 'react';
import { GraduationCap, Award, BookOpen } from 'lucide-react';
import { EDUCATION } from '../../data/education';
import { SectionHeader } from '../ui/SectionHeader';
import { useInView } from '../../hooks/useInView';

/**
 * Education section — degree card with coursework and certifications.
 */
export const Education: React.FC = () => {
  const [ref, inView] = useInView();

  return (
    <section id="education" className="py-24 bg-surface-800 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="Education"
          title="Academic background"
        />

        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`space-y-6 transition-all duration-700
            ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          {EDUCATION.map((edu) => (
            <div key={edu.id} className="glass rounded-2xl p-8">
              {/* Degree header */}
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-500/10 flex items-center justify-center flex-shrink-0">
                    <GraduationCap size={22} className="text-brand-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg">{edu.degree}</h3>
                    <p className="text-brand-400 font-semibold mt-0.5">{edu.institution}</p>
                    <p className="text-slate-500 text-sm mt-0.5">{edu.location}</p>
                  </div>
                </div>
                <span className="text-sm text-slate-400 font-medium bg-surface-700 px-3 py-1 rounded-full border border-surface-500">
                  {edu.graduation}
                </span>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Coursework */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <BookOpen size={14} className="text-slate-500" />
                    <h4 className="text-slate-400 text-xs font-semibold uppercase tracking-widest">Relevant Coursework</h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="inline-block px-2.5 py-1 rounded-md text-xs font-medium
                          bg-surface-700 text-slate-300 border border-surface-500/60"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Certifications */}
                {edu.certifications && (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Award size={14} className="text-slate-500" />
                      <h4 className="text-slate-400 text-xs font-semibold uppercase tracking-widest">Certifications</h4>
                    </div>
                    <div className="space-y-2">
                      {edu.certifications.map((cert) => (
                        <div
                          key={cert}
                          className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg
                            bg-accent-500/5 border border-accent-500/20"
                        >
                          <Award size={14} className="text-accent-400 flex-shrink-0" />
                          <span className="text-sm text-white font-medium">{cert}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
