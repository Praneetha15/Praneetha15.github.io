import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { SectionHeader } from '../ui/SectionHeader';
import { useInView } from '../../hooks/useInView';

const CONTACT_LINKS = [
  {
    icon: Mail,
    label: 'Email',
    value: 'praneetha.pb1@gmail.com',
    href: 'mailto:praneetha.pb1@gmail.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '360-386-2376',
    href: 'tel:3603862376',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'United States',
    href: undefined,
  },
];

const SOCIAL_LINKS = [
  {
    icon: FaLinkedin,
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/praneethabandla',
    handle: 'linkedin.com/in/praneethabandla',
  },
  {
    icon: FaGithub,
    label: 'GitHub',
    href: 'https://github.com',
    handle: 'github.com',
  },
];

/**
 * Contact section — display-only contact info cards with a prominent CTA.
 */
export const Contact: React.FC = () => {
  const [ref, inView] = useInView();

  return (
    <section id="contact" className="py-24 bg-surface-900 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="Get in touch"
          title="Let's work together"
          subtitle="I'm currently open to full-time software engineering roles focused on AI systems, backend infrastructure, or full-stack product work."
        />

        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`grid md:grid-cols-2 gap-8 transition-all duration-700
            ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          {/* Left — contact details */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-lg mb-5">Contact details</h3>

            {CONTACT_LINKS.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex items-center gap-4 glass rounded-xl p-4 w-full overflow-hidden">
                <div className="w-10 h-10 rounded-lg bg-brand-500/10 flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-brand-400" />
                </div>
                <div>
                  <p className="text-slate-500 text-xs font-medium">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      className="text-white text-sm font-medium hover:text-brand-400 transition-colors truncate"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-white text-sm font-medium truncate">{value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Social */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              {SOCIAL_LINKS.map(({ icon: Icon, label, href, handle }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex items-center gap-2 glass rounded-xl px-3 py-3 min-w-0
                    hover:border-brand-500/30 hover:text-brand-400 transition-colors text-slate-400"
                >
                  <Icon size={16} className="flex-shrink-0" />
                  <span className="text-xs font-medium truncate">{handle}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right — CTA card */}
          <div className="glass rounded-2xl p-8 flex flex-col items-center justify-center text-center
            bg-gradient-to-br from-brand-500/10 to-accent-500/5 border-brand-500/20">
            <div className="w-16 h-16 rounded-2xl bg-brand-500/15 flex items-center justify-center mb-5">
              <Send size={28} className="text-brand-400" />
            </div>
            <h3 className="text-white font-bold text-xl mb-3">Ready to collaborate?</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Whether it's a full-time role, a contract project, or just a conversation about
              AI systems — my inbox is always open.
            </p>
            <a
              href="mailto:praneetha.pb1@gmail.com"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-semibold text-white
                bg-brand-500 hover:bg-brand-600 transition-colors shadow-lg shadow-brand-500/30
                w-full justify-center"
            >
              <Mail size={16} />
              Send me an email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
