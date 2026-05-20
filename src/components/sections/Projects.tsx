import React from 'react';
import { ExternalLink, Star } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import { SectionHeader } from '../ui/SectionHeader';
import { Badge } from '../ui/Badge';
import { useInView } from '../../hooks/useInView';
import type { ProjectItem } from '../../types';

const ACCENT_STYLES: Record<NonNullable<ProjectItem['accent']>, string> = {
  brand:  'from-brand-500/20 to-brand-700/5 border-brand-500/20',
  accent: 'from-accent-500/20 to-accent-500/5 border-accent-500/20',
  purple: 'from-purple-500/20 to-purple-700/5 border-purple-500/20',
  cyan:   'from-cyan-500/20 to-cyan-700/5 border-cyan-500/20',
};

const ACCENT_DOT: Record<NonNullable<ProjectItem['accent']>, string> = {
  brand:  'bg-brand-400',
  accent: 'bg-accent-400',
  purple: 'bg-purple-400',
  cyan:   'bg-cyan-400',
};

/**
 * Projects section — cards for featured and additional projects.
 */
export const Projects: React.FC = () => {
  const [ref, inView] = useInView();
  const featured  = PROJECTS.filter((p) => p.featured);
  const secondary = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 bg-surface-900 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="Projects"
          title="Things I've built"
          subtitle="A selection of AI systems, distributed infrastructure, and full-stack applications."
        />

        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`space-y-6 transition-all duration-700
            ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          {/* Featured — larger cards */}
          <div className="grid md:grid-cols-2 gap-6">
            {featured.map((project, idx) => (
              <ProjectCard key={project.id} project={project} delay={idx * 100} />
            ))}
          </div>

          {/* Secondary — slightly smaller */}
          {secondary.length > 0 && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {secondary.map((project, idx) => (
                <ProjectCard key={project.id} project={project} delay={idx * 100} compact />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

interface ProjectCardProps {
  project: ProjectItem;
  delay?: number;
  compact?: boolean;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, delay = 0, compact = false }) => {
  const accent    = project.accent ?? 'brand';
  const dotClass  = ACCENT_DOT[accent];
  const cardStyle = ACCENT_STYLES[accent];

  return (
    <article
      style={{ transitionDelay: `${delay}ms` }}
      className={`relative glass rounded-2xl overflow-hidden flex flex-col
        hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 group
        border bg-gradient-to-br ${cardStyle}`}
    >
      {/* Featured star badge */}
      {project.featured && (
        <div className="absolute top-4 right-4 flex items-center gap-1 bg-surface-700/80 rounded-full px-2 py-0.5">
          <Star size={11} className="text-yellow-400 fill-yellow-400" />
          <span className="text-xs text-slate-300 font-medium">Featured</span>
        </div>
      )}

      <div className={`p-6 flex flex-col gap-4 ${compact ? '' : 'flex-1'}`}>
        {/* Title block */}
        <div className="flex items-start gap-3">
          <div className={`mt-1 w-2.5 h-2.5 rounded-full flex-shrink-0 ${dotClass}`} />
          <div>
            <h3 className="text-white font-bold text-base group-hover:text-brand-300 transition-colors">
              {project.title}
            </h3>
            <p className="text-slate-500 text-sm mt-0.5">{project.subtitle}</p>
          </div>
        </div>

        {/* Description bullets */}
        <ul className="space-y-2 flex-1" role="list">
          {(compact ? project.description.slice(0, 2) : project.description).map((line, i) => (
            <li key={i} className="flex gap-2.5 text-slate-400 text-sm leading-relaxed">
              <span className="mt-1.5 w-1 h-1 rounded-full bg-slate-600 flex-shrink-0" />
              <span>{line}</span>
            </li>
          ))}
        </ul>

        {/* Tags + link */}
        <div className="flex items-center justify-between gap-3 pt-3 border-t border-white/5 flex-wrap">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, compact ? 3 : 6).map((tag) => (
              <Badge key={tag} variant="neutral" size="sm">{tag}</Badge>
            ))}
          </div>
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title}`}
              className="text-slate-500 hover:text-brand-400 transition-colors flex-shrink-0"
            >
              <ExternalLink size={15} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
