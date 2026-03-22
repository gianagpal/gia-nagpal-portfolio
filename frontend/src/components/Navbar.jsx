import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';

// ─── Navigation Links ─────────────────────────────────────────────────────────
const NAV_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Documents', id: 'documents' },
  { label: 'Contact', id: 'contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // ── Scroll listener: add glass bg after 20px ──────────────────────────────
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // ── Active section tracker ─────────────────────────────────────────────────
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id); });
      },
      { threshold: 0.4 }
    );
    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <nav
      data-testid="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-2' : 'py-4'}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div
          className={`flex items-center justify-between px-5 py-3 rounded-2xl transition-all duration-300 ${
            isScrolled
              ? 'bg-slate-900/90 backdrop-blur-xl border border-slate-700/40 shadow-xl shadow-black/30'
              : 'bg-transparent'
          }`}
        >
          {/* Logo */}
          <button
            onClick={() => scrollTo('home')}
            data-testid="navbar-logo"
            className="flex items-center gap-2.5 group"
          >
            <span className="w-9 h-9 rounded-xl bg-blue-brand flex items-center justify-center text-sm font-bold text-white font-outfit group-hover:bg-blue-brand-light transition-colors duration-200 shadow-glow-blue">
              GN
            </span>
            <span className="hidden sm:block font-outfit font-semibold text-white text-base group-hover:text-blue-brand-light transition-colors duration-200">
              Gia Nagpal
            </span>
          </button>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ label, id }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                data-testid={`nav-link-${id}`}
                className={`px-4 py-2 rounded-xl text-sm font-medium font-dm-sans transition-colors duration-200 ${
                  activeSection === id
                    ? 'text-blue-brand-light bg-blue-950/50'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Hire Me + Mobile toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => scrollTo('contact')}
              data-testid="navbar-hire-btn"
              className="hidden md:flex items-center px-5 py-2.5 bg-blue-brand text-white text-sm font-semibold font-dm-sans rounded-xl btn-blue-glow hover:bg-blue-brand-light transition-colors duration-200"
            >
              Hire Me
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              data-testid="navbar-mobile-toggle"
              className="md:hidden text-slate-300 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition-colors duration-200"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div className="md:hidden mt-2 bg-slate-900/95 backdrop-blur-xl border border-slate-700/40 rounded-2xl p-3 shadow-xl">
            {NAV_LINKS.map(({ label, id }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="w-full text-left px-4 py-3 text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-xl text-sm font-dm-sans transition-colors duration-200"
              >
                {label}
              </button>
            ))}
            <button
              onClick={() => scrollTo('contact')}
              className="w-full mt-2 px-4 py-3 bg-blue-brand hover:bg-blue-brand-light text-white text-center font-semibold font-dm-sans rounded-xl text-sm transition-colors duration-200"
            >
              Hire Me
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
