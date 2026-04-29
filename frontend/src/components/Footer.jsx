import React from 'react';
import { Heart, Twitter, Facebook, Linkedin, Github, ArrowUp } from 'lucide-react';

const SOCIAL = [
  { Icon: Linkedin, href: 'https://www.linkedin.com/in/gia-nagpal', label: 'LinkedIn' },
  { Icon: Github, href: 'https://github.com/gianagpal', label: 'GitHub' },
];

const NAV_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
];

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer
      data-testid="footer"
      className="relative bg-paper border-t border-slate-800/60 pt-14 pb-8 overflow-hidden"
    >
      {/* Decorative top line glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-brand/40 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Top row */}
        <div className="grid sm:grid-cols-3 gap-10 mb-12">

          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-blue-brand flex items-center justify-center text-sm font-bold text-white font-outfit shadow-glow-blue">
                GN
              </span>
              <span className="font-outfit font-semibold text-white text-lg">Gia Nagpal</span>
            </div>
            <p className="text-sm text-slate-400 font-dm-sans leading-relaxed max-w-xs">
              A passionate CS student building beautiful web experiences. Let's create something amazing together.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-outfit font-semibold text-white uppercase tracking-wider mb-4">Navigation</h4>
            <nav className="space-y-2.5">
              {NAV_LINKS.map(({ label, id }) => (
                <button
                  key={id}
                  onClick={() => scrollTo(id)}
                  className="block text-sm text-slate-400 hover:text-white font-dm-sans transition-colors duration-200 text-left"
                >
                  {label}
                </button>
              ))}
            </nav>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-sm font-outfit font-semibold text-white uppercase tracking-wider mb-4">Connect</h4>
            <div className="flex flex-wrap gap-2.5">
              {SOCIAL.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  data-testid={`footer-social-${label.toLowerCase()}`}
                  className="w-10 h-10 rounded-xl flex items-center justify-center border border-slate-700 text-slate-400 hover:text-white hover:border-blue-brand/50 hover:bg-blue-brand/10 transition-colors duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
            <p className="mt-4 text-xs text-slate-500 font-dm-sans">
              gianagpal08@gmail.com
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="section-divider mb-8" />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 font-dm-sans text-center sm:text-left">
            © {new Date().getFullYear()} Gia Nagpal. Made with{' '}
            <Heart size={12} className="inline text-red-500 mx-0.5" fill="currentColor" />
            and lots of coffee.
          </p>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            data-testid="footer-back-to-top"
            className="flex items-center gap-2 text-xs text-slate-400 hover:text-white font-dm-sans transition-colors duration-200 group"
          >
            Back to top
            <ArrowUp size={14} className="group-hover:-translate-y-0.5 transition-transform duration-200" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
