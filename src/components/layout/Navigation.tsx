import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useScrollSpy } from '../../hooks/useScrollSpy';

const NAV_ITEMS = [
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Education',  href: '#education' },
  { label: 'Contact',    href: '#contact' },
];

const SECTION_IDS = NAV_ITEMS.map((n) => n.href.slice(1));

/**
 * Sticky top navigation with scroll-spy active state and mobile drawer.
 */
export const Navigation: React.FC = () => {
  const [scrolled, setScrolled]   = useState(false);
  const [mobileOpen, setMobile]   = useState(false);
  const activeId                  = useScrollSpy(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobile(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300
        ${scrolled
          ? 'bg-surface-900/90 backdrop-blur-lg border-b border-surface-600/50 shadow-lg shadow-black/20'
          : 'bg-transparent'}`}
    >
      <nav
        className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16"
        aria-label="Primary navigation"
      >
        {/* Logo wordmark */}
        <a
          href="#hero"
          onClick={(e) => { e.preventDefault(); handleNavClick('#hero'); }}
          className="text-white font-bold text-lg tracking-tight hover:text-brand-400 transition-colors"
        >
          Praneetha<span className="text-brand-400">.</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1" role="list">
          {NAV_ITEMS.map(({ label, href }) => {
            const id      = href.slice(1);
            const isActive = activeId === id;
            return (
              <li key={id}>
                <a
                  href={href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(href); }}
                  className={`relative px-4 py-2 rounded-md text-sm font-medium transition-colors
                    ${isActive
                      ? 'text-brand-400'
                      : 'text-slate-400 hover:text-white'}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {label}
                  {isActive && (
                    <span className="absolute inset-x-2 -bottom-px h-px bg-brand-400 rounded-full" />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* CTA */}
        <a
          href="mailto:praneetha.pb1@gmail.com"
          className="hidden md:inline-flex items-center gap-2 px-4 py-1.5 rounded-full
            text-sm font-semibold text-white border border-brand-500/50
            hover:bg-brand-500/10 hover:border-brand-400 transition-all"
        >
          Hire me
        </a>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobile(!mobileOpen)}
          className="md:hidden text-slate-400 hover:text-white transition-colors"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-surface-800 border-b border-surface-600/50">
          <ul className="px-6 py-4 space-y-1" role="list">
            {NAV_ITEMS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(href); }}
                  className="block py-2.5 px-3 rounded-lg text-slate-300 hover:text-white hover:bg-surface-700 transition-colors text-sm font-medium"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};
