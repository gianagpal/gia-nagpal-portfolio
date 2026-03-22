import React, { useState, useEffect } from 'react';
import { Twitter, Facebook, Linkedin, Github, ArrowDown, Download, ExternalLink } from 'lucide-react';
import profilePhoto from '../assets/Profilephoto.jpeg';

// ─── Typewriter effect for rotating roles ─────────────────────────────────────
const ROLES = [
  'Full-Stack Developer',
  'Problem Solver',
  'Computer Programming Student',
  'Builder of Real-World Solutions'
];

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
  { Icon: Linkedin, href: 'https://www.linkedin.com/in/gia-nagpal', label: 'LinkedIn' },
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
            className={`text-slate-400 leading-relaxed max-w-xl font-dm-sans ${anim('delay-300')}`}
            data-testid="hero-bio"
>
  I’m a 3rd-year Computer Programming and Analysis student passionate about
  building meaningful digital solutions. My journey as a developer has been shaped
  by curiosity, continuous learning, and a desire to solve real-world problems
  through thoughtful design and code.
</p>

            <p className={`text-blue-300/90 font-dm-sans text-sm sm:text-base ${anim('delay-350')}`}>
  I don’t just build projects — I build solutions that aim to make an impact.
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
                Explore My Journey
              </button>
              <a
                href="/documents/Gia_Nagpal_resume.pdf"
                data-testid="hero-download-btn"
                className="px-7 py-3 border border-slate-600 hover:border-blue-brand/60 text-slate-300 hover:text-white font-semibold font-dm-sans text-sm rounded-xl flex items-center gap-2 transition-colors duration-200"
              >
                <Download size={15} />
                Download CV
              </a>
            </div>
          </div>

          {/* ── RIGHT: Profile avatar ──────────────────────────────────── */}
          <div className={`relative flex justify-center items-center ${anim('delay-500')}`}>
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-[26rem] md:h-[26rem]">
            
            {/* Outer glow ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-[3px] shadow-[0_0_40px_rgba(59,130,246,0.25)]">
              
              {/* Inner photo container */}
              <div className="relative w-full h-full rounded-full bg-[#020617] overflow-hidden">
                
                {/* Profile photo */}
                <img
                  src={profilePhoto}
                  alt="Gia Nagpal"
                  className="w-full h-full object-cover scale-105 hover:scale-110 transition-transform duration-500"
                />

                {/* Dark overlay for better blending */}
                <div className="absolute inset-0 bg-black/10"></div>
              </div>
            </div>

            {/* Top badge */}
            <div className="absolute top-4 -right-6 sm:right-0 bg-slate-900/90 border border-slate-700 text-white px-4 py-3 rounded-2xl shadow-lg backdrop-blur-md">
              <p className="text-slate-400 text-sm">Currently</p>
              <p className="font-semibold text-lg">3rd Year CPA</p>
            </div>

            {/* Bottom-left badge */}
            <div className="absolute bottom-6 -left-4 sm:left-0 bg-slate-900/90 border border-slate-700 text-white px-4 py-3 rounded-2xl shadow-lg backdrop-blur-md">
              <p className="text-slate-400 text-sm">Projects</p>
              <p className="font-semibold text-lg text-blue-400">10+ Built</p>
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
