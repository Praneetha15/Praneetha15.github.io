import React from 'react';
import { Heart } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

/**
 * Site-wide footer with social links and copyright.
 */
export const Footer: React.FC = () => (
  <footer className="border-t border-surface-600/40 bg-surface-900 py-8 mt-0">
    <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="text-slate-500 text-sm flex items-center gap-1.5">
        Built with <Heart size={13} className="text-brand-400 fill-brand-400" /> by Praneetha B
      </p>

      <div className="flex items-center gap-4">
        <a
          href="https://linkedin.com/in/praneethabandla"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          className="text-slate-500 hover:text-brand-400 transition-colors"
        >
          <FaLinkedin size={18} />
        </a>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          className="text-slate-500 hover:text-brand-400 transition-colors"
        >
          <FaGithub size={18} />
        </a>
      </div>

      <p className="text-slate-600 text-xs">
        &copy; {new Date().getFullYear()} Praneetha B. All rights reserved.
      </p>
    </div>
  </footer>
);
