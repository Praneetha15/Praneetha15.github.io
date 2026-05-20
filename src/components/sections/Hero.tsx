import React from 'react';
import { ArrowDown, Mail, Download } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

/**
 * Hero section — first viewport with name, tagline, CTA buttons, and profile image slot.
 */
export const Hero: React.FC = () => {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-surface-900 bg-hero-mesh"
    >
      {/* Decorative radial blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-accent-500/8 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-24 flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-24">
        {/* Left — text content */}
        <div className="flex-1 text-center lg:text-left">
          <p className="text-brand-400 text-sm font-semibold tracking-widest uppercase mb-4 animate-fade-in">
            Software Engineer · AI Systems · Full-Stack
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
            Hi, I&apos;m{' '}
            <span className="gradient-text whitespace-nowrap">Praneetha B</span>
          </h1>

          <p className="text-slate-400 text-lg md:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
            Software Engineer specializing in full-stack architecture and AI systems — from
            serverless backends and React applications to multi-agent pipelines and LLM-powered
            workflows at scale.
          </p>

          {/* CTA row */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10">
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white
                bg-brand-500 hover:bg-brand-600 transition-colors shadow-lg shadow-brand-500/25"
            >
              <Mail size={16} />
              Get in touch
            </a>
            <a
              href="https://drive.google.com/uc?export=download&id=1HjXCR2XqAihwarOP-VPdnRCv1L8_H0ou"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white
                border border-surface-500 hover:border-brand-500/60 hover:bg-surface-700 transition-colors"
            >
              <Download size={16} />
              Download CV
            </a>
          </div>

          {/* Social icons */}
          <div className="flex items-center justify-center lg:justify-start gap-5">
            <a
              href="https://linkedin.com/in/praneethabandla"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-slate-500 hover:text-brand-400 transition-colors"
            >
              <FaLinkedin size={22} />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-slate-500 hover:text-brand-400 transition-colors"
            >
              <FaGithub size={22} />
            </a>
            <a
              href="mailto:praneetha.pb1@gmail.com"
              aria-label="Email"
              className="text-slate-500 hover:text-brand-400 transition-colors"
            >
              <Mail size={22} />
            </a>
          </div>
        </div>

        {/* Right — profile image */}
        <div className="flex-shrink-0 animate-float">
          <div className="relative w-48 h-48 sm:w-64 sm:h-64 lg:w-80 lg:h-80">
            {/* Glow ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-brand-500 to-accent-500 p-0.5 animate-glow-pulse">
              <div className="w-full h-full rounded-full bg-surface-800 flex items-center justify-center overflow-hidden">
                {/* ── Drop your headshot here ── */}
                <img
                  src={`${import.meta.env.BASE_URL}assets/profile.png`}
                  alt="Praneetha B"
                  className="w-full h-full object-cover rounded-full"
                  onError={(e) => {
                    /* Fallback monogram when image is absent */
                    (e.currentTarget as HTMLImageElement).style.display = 'none';
                    (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex';
                  }}
                />
                {/* Monogram fallback */}
                <div
                  className="hidden w-full h-full items-center justify-center text-5xl font-bold gradient-text"
                  aria-hidden="true"
                >
                  PB
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <button
        onClick={scrollToAbout}
        aria-label="Scroll to About section"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-500
          hover:text-brand-400 transition-colors animate-bounce"
      >
        <ArrowDown size={22} />
      </button>
    </section>
  );
};
