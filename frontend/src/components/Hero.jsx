import React, { useState, useEffect } from 'react';
import { Twitter, Facebook, Linkedin, Github, ArrowDown, Download, ExternalLink } from 'lucide-react';

// ─── Typewriter effect for rotating roles ─────────────────────────────────────
const ROLES = ['Frontend Developer', 'CS Student', 'UI/UX Enthusiast', 'Problem Solver'];

const Typewriter = () => {
  const [text, setText] = useState('');
  const [idx, setIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[idx];
    const speed = deleting ? 55 : 100;

    const t = setTimeout(() => {
      if (!deleting && charIdx < current.length) {
        setText(current.slice(0, charIdx + 1));
        setCharIdx((c) => c + 1);
      } else if (deleting && charIdx > 0) {
        setText(current.slice(0, charIdx - 1));
        setCharIdx((c) => c - 1);
      } else if (!deleting && charIdx === current.length) {
        setTimeout(() => setDeleting(true), 1800);
      } else {
        setDeleting(false);
        setIdx((i) => (i + 1) % ROLES.length);
        setCharIdx(0);
      }
    }, speed);

    return () => clearTimeout(t);
  }, [charIdx, deleting, idx]);

  return (
    <span>
      <span className="text-blue-brand-light">{text}</span>
      <span className="animate-blink text-blue-brand">|</span>
    </span>
  );
};

// ─── Social links ──────────────────────────────────────────────────────────────
const SOCIAL = [
  { Icon: Linkedin, href: 'www.linkedin.com/in/gia-nagpal', label: 'LinkedIn' },
  { Icon: Github, href: 'https://github.com/gianagpal', label: 'GitHub' },
];

// ─── Hero Component ────────────────────────────────────────────────────────────
const Hero = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 120);
    return () => clearTimeout(t);
  }, []);

  const scrollToAbout = () =>
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });

  const anim = (delay = '') =>
    `transition-all duration-700 ${delay} ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`;

  return (
    <section
      id="home"
      data-testid="hero-section"
      className="relative min-h-screen flex items-center overflow-hidden hero-mesh-bg"
    >
      {/* Subtle dot grid */}
      <div className="absolute inset-0 grid-dots opacity-40" />

      {/* Blue glow top-right decorative blob */}
      <div
        className="absolute top-1/4 right-0 w-96 h-96 rounded-full blur-3xl opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #2738F5, transparent 70%)' }}
      />
      <div
        className="absolute bottom-1/4 left-0 w-64 h-64 rounded-full blur-3xl opacity-8 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #06b6d4, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-28 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* ── LEFT: Text Content ─────────────────────────────────────── */}
          <div className="space-y-7 order-2 lg:order-1">

            {/* Available badge */}
            <div className={`inline-flex items-center gap-2 px-4 py-2 bg-blue-950/60 border border-blue-800/40 rounded-full ${anim('delay-100')}`}>
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-slate-300 text-sm font-dm-sans">Available for opportunities</span>
            </div>

            {/* Name */}
            <div className={anim('delay-150')}>
              <p className="text-slate-400 font-dm-sans text-base mb-1 tracking-wide">Hello, I'm</p>
              <h1 className="font-outfit leading-tight" data-testid="hero-name">
                <span className="block text-5xl sm:text-6xl xl:text-7xl font-bold text-white">Gia</span>
                <span
                  className="block text-5xl sm:text-6xl xl:text-7xl font-bold"
                  style={{ color: '#2738F5', textShadow: '0 0 50px rgba(39,56,245,0.45)' }}
                >
                  Nagpal
                </span>
              </h1>
            </div>

            {/* Typewriter role */}
            <p className={`text-lg text-slate-300 font-dm-sans ${anim('delay-200')}`}>
              I'm a <Typewriter />
            </p>

            {/* Bio */}
            <p
              className={`text-slate-400 leading-relaxed max-w-md font-dm-sans ${anim('delay-300')}`}
              data-testid="hero-bio"
            >
              A passionate 3rd-year Computer Science student with a love for building
              clean, interactive web experiences. I turn ideas into digital solutions
              with code, creativity, and a lot of late-night caffeine.
            </p>

            {/* Social icons */}
            <div
              className={`flex items-center gap-3 ${anim('delay-400')}`}
              data-testid="hero-social-icons"
            >
              {SOCIAL.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={`social-icon-${label.toLowerCase()}`}
                  aria-label={label}
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-slate-700 text-slate-400 hover:text-white hover:border-blue-brand hover:bg-blue-brand/10 transition-colors duration-200"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>

            {/* CTA buttons */}
            <div
              className={`flex flex-wrap items-center gap-4 ${anim('delay-500')}`}
              data-testid="hero-cta-buttons"
            >
              <button
                onClick={scrollToAbout}
                data-testid="hero-about-btn"
                className="px-7 py-3 bg-blue-brand hover:bg-blue-brand-light text-white font-semibold font-dm-sans text-sm rounded-xl btn-blue-glow transition-colors duration-200"
              >
                More About Me
              </button>
              <a
                href="#"
                data-testid="hero-download-btn"
                className="px-7 py-3 border border-slate-600 hover:border-blue-brand/60 text-slate-300 hover:text-white font-semibold font-dm-sans text-sm rounded-xl flex items-center gap-2 transition-colors duration-200"
              >
                <Download size={15} />
                Download CV
              </a>
            </div>
          </div>

          {/* ── RIGHT: Profile avatar ──────────────────────────────────── */}
          <div
            className={`flex justify-center lg:justify-end order-1 lg:order-2 transition-all duration-1000 delay-200 ${visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
          >
            <div className="relative">
              {/* Deep glow behind avatar */}
              <div
                className="absolute -inset-10 rounded-full blur-3xl opacity-20 pointer-events-none"
                style={{ background: 'radial-gradient(circle, #2738F5 0%, transparent 70%)' }}
              />

              {/* Avatar container */}
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-[340px] lg:h-[340px] group">

                {/* Spinning conic gradient ring */}
                <div
                  className="absolute inset-0 rounded-full animate-spin-slow"
                  style={{
                    padding: '3px',
                    background: 'conic-gradient(from 0deg, #2738F5, #06b6d4, #ec4899, #5b6bf7, #2738F5)',
                    borderRadius: '50%',
                  }}
                >
                  <div className="w-full h-full rounded-full bg-navy" />
                </div>

                {/* Inner static ring */}
                <div
                  className="absolute inset-[5px] rounded-full"
                  style={{ border: '1px solid rgba(39,56,245,0.2)' }}
                />

                

                {/* Photo placeholder hint - remove once you add your photo */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-slate-800/90 border border-slate-700/50 backdrop-blur-sm text-xs text-slate-400 px-2 py-1 rounded-lg whitespace-nowrap font-dm-sans pointer-events-none">
                  <img src="frontend\src\assets\img\Profilephoto.jpeg" alt="My photot"></img>
                </div>
              </div>

              {/* Floating badge: top-right */}
              <div
                className="absolute -top-3 -right-5 glass-card rounded-2xl px-3.5 py-2.5 animate-float shadow-lg"
                data-testid="hero-badge-cs"
                style={{ animationDelay: '0s' }}
              >
                <p className="text-xs text-slate-500 font-dm-sans leading-none mb-0.5">Currently</p>
                <p className="text-sm font-semibold text-white font-outfit">3rd Year CS</p>
              </div>

              {/* Floating badge: bottom-left */}
              <div
                className="absolute -bottom-3 -left-5 glass-card rounded-2xl px-3.5 py-2.5 animate-float shadow-lg"
                data-testid="hero-badge-projects"
                style={{ animationDelay: '1.5s' }}
              >
                <p className="text-xs text-slate-500 font-dm-sans leading-none mb-0.5">Projects</p>
                <p className="text-sm font-semibold font-outfit" style={{ color: '#2738F5' }}>3+ Built</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className={`flex justify-center mt-20 transition-all duration-700 delay-700 ${visible ? 'opacity-100' : 'opacity-0'}`}>
          <button
            onClick={scrollToAbout}
            data-testid="hero-scroll-down"
            className="flex flex-col items-center gap-2 text-slate-600 hover:text-slate-400 transition-colors duration-200"
          >
            <span className="text-xs font-dm-sans tracking-[0.2em] uppercase">Scroll Down</span>
            <ArrowDown size={16} className="animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
