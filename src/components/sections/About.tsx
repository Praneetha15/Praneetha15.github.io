import React from 'react';
import { MapPin, GraduationCap, Cpu, Globe } from 'lucide-react';
import { useInView } from '../../hooks/useInView';
import { SectionHeader } from '../ui/SectionHeader';

const HIGHLIGHTS = [
  { icon: GraduationCap, label: 'MS Computer Science', sub: 'University of Florida' },
  { icon: Cpu,           label: 'AI & Systems',        sub: 'RAG · Agents · Distributed' },
  { icon: Globe,         label: 'Full-Stack',           sub: 'React · Node · FastAPI' },
  { icon: MapPin,        label: 'United States',         sub: 'Open to opportunities' },
];

/**
 * About section with a brief personal bio and four highlight cards.
 */
export const About: React.FC = () => {
  const [ref, inView] = useInView();

  return (
    <section id="about" className="py-24 bg-surface-800 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="About me"
          title="Building the future with code & AI"
          subtitle="I'm a software engineer passionate about shipping high-impact systems — from multi-agent AI orchestration to low-latency infrastructure."
        />

        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`grid lg:grid-cols-2 gap-12 items-center transition-all duration-700
            ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          {/* Bio */}
          <div className="space-y-5 text-slate-400 leading-relaxed text-base">
            <p>
              I'm a <span className="text-white font-medium">Master's in Computer Science graduate from the University of Florida</span>,
              specializing in software engineering and AI systems — working across the full stack, from designing serverless
              backends and shipping production React applications to building AI-powered data pipelines.
            </p>
            <p>
              My core focus is <span className="text-brand-400 font-medium">full-stack architecture and AI systems</span> —
              designing scalable systems end to end, building multi-agent pipelines on AWS and Azure, fine-tuning
              LLM-powered workflows, and deploying production systems that handle real traffic.
            </p>
            <p>
              I take ownership of everything I build — thinking through the entire lifecycle from day one, writing consistent
              and maintainable code with{' '}
              <span className="text-accent-400 font-medium">observability and monitoring built in from the start</span>, so the
              system stays reliable and scalable long after it ships.
            </p>
          </div>

          {/* Highlight cards */}
          <div className="grid grid-cols-2 gap-4">
            {HIGHLIGHTS.map(({ icon: Icon, label, sub }) => (
              <div
                key={label}
                className="glass rounded-xl p-5 flex flex-col gap-3 hover:border-brand-500/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-brand-500/10 flex items-center justify-center">
                  <Icon size={20} className="text-brand-400" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{label}</p>
                  <p className="text-slate-500 text-xs mt-0.5">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
