import React from 'react';
import { Download, MapPin, GraduationCap, Code2, Heart } from 'lucide-react';
import { useInView } from '../hooks/useInView';

// ─── Stats grid ────────────────────────────────────────────────────────────────
const STATS = [
  { value: '3rd', label: 'Year of College', icon: GraduationCap },
  { value: '3+', label: 'Projects Built', icon: Code2 },
  { value: '10+', label: 'Technologies', icon: Heart },
  { value: '2+', label: 'Years of Coding', icon: Code2 },
];

// ─── About Component ───────────────────────────────────────────────────────────
const About = () => {
  const [leftRef, leftVisible] = useInView(0.2);
  const [rightRef, rightVisible] = useInView(0.2);

  return (
    <section
      id="about"
      data-testid="about-section"
      className="relative py-28 bg-paper overflow-hidden"
    >
      {/* Decorative gradient */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full opacity-20 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, #2738F5, transparent)' }}
      />
      <div
        className="absolute -top-20 -right-40 w-96 h-96 rounded-full blur-3xl opacity-5 pointer-events-none"
        style={{ background: '#2738F5' }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section heading */}
        <div className="text-center mb-16">
          <p className="text-sm font-dm-sans text-blue-brand tracking-[0.2em] uppercase mb-3">Get to know me</p>
          <h2 className="text-4xl sm:text-5xl font-outfit font-bold text-white">About Me</h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-blue-brand" />
        </div>

        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* ── LEFT: Stats ─────────────────────────────────────────────── */}
          <div
            ref={leftRef}
            className={`transition-all duration-700 ${leftVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
          >
            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {STATS.map(({ value, label, icon: Icon }) => (
                <div
                  key={label}
                  data-testid={`about-stat-${label.toLowerCase().replace(/\s+/g, '-')}`}
                  className="glass-card rounded-2xl p-5 group hover:border-blue-brand/30 transition-colors duration-200"
                  style={{ borderColor: 'rgba(39,56,245,0.12)' }}
                >
                  <p
                    className="text-3xl font-bold font-outfit mb-1 group-hover:text-blue-brand-light transition-colors duration-200"
                    style={{ color: '#2738F5' }}
                  >
                    {value}
                  </p>
                  <p className="text-sm text-slate-400 font-dm-sans">{label}</p>
                </div>
              ))}
            </div>

            {/* Decorative code snippet */}
            <div className="glass-card rounded-2xl p-5 border-slate-800/60">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-3 h-3 rounded-full bg-red-500/70" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <span className="w-3 h-3 rounded-full bg-green-500/70" />
                <span className="ml-2 text-xs text-slate-500 font-mono">gia.js</span>
              </div>
              <div className="font-mono text-sm space-y-1 leading-relaxed">
                <p><span className="text-blue-400">const</span> <span className="text-emerald-400">gia</span> <span className="text-slate-400">= {'{'}</span></p>
                <p className="pl-4"><span className="text-slate-300">name:</span> <span className="text-yellow-300">"Gia Nagpal"</span><span className="text-slate-400">,</span></p>
                <p className="pl-4"><span className="text-slate-300">role:</span> <span className="text-yellow-300">"CS Student"</span><span className="text-slate-400">,</span></p>
                <p className="pl-4"><span className="text-slate-300">passion:</span> <span className="text-yellow-300">"Full Stack dev"</span><span className="text-slate-400">,</span></p>
                <p className="pl-4"><span className="text-slate-300">available:</span> <span className="text-blue-brand-light">true</span><span className="text-slate-400">,</span></p>
                <p><span className="text-slate-400">{'}'}</span><span className="text-slate-400">;</span></p>
              </div>
            </div>
          </div>

          {/* ── RIGHT: Story ─────────────────────────────────────────────── */}
          <div
            ref={rightRef}
            className={`space-y-6 transition-all duration-700 delay-200 ${rightVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-outfit font-bold text-white">
                Hi there! I'm <span className="text-blue-brand">Gia Nagpal</span>
              </h3>
              <p className="text-slate-400 leading-relaxed font-dm-sans">
                I'm a 3rd-year Computer Science student with a deep passion for frontend
                development and user experience design. I believe that great software
                isn't just functional — it should feel intuitive and look beautiful.
              </p>
              <p className="text-slate-400 leading-relaxed font-dm-sans">
                When I'm not writing code, I'm exploring design trends, working on
                personal projects, or learning the latest technologies. I'm constantly
                pushing myself to build things that make a real impact.
              </p>
            </div>

            {/* Info badges */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-slate-300 font-dm-sans">
                <GraduationCap size={18} className="text-blue-brand shrink-0" />
                <span className="text-sm">Computer Programming and Analysis — 3rd Year</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300 font-dm-sans">
                <MapPin size={18} className="text-blue-brand shrink-0" />
                <span className="text-sm">Toronto, ON</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300 font-dm-sans">
                <Heart size={18} className="text-blue-brand shrink-0" />
                <span className="text-sm">Open to internships & freelance projects</span>
              </div>
            </div>

            {/* Tech interests */}
            <div>
              <p className="text-sm text-slate-500 font-dm-sans mb-3 uppercase tracking-wider">Interests</p>
              <div className="flex flex-wrap gap-2">
                {['React.js', 'UI/UX Design', 'TypeScript', 'Node.js', 'Open Source'].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 text-xs font-dm-sans text-blue-brand-light rounded-lg bg-blue-950/50 border border-blue-800/30 hover:border-blue-brand/50 transition-colors duration-200 cursor-default"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Download CV */}
            <a
              href="#"
              data-testid="about-download-cv"
              className="inline-flex items-center gap-2 px-7 py-3 bg-blue-brand hover:bg-blue-brand-light text-white font-semibold font-dm-sans text-sm rounded-xl btn-blue-glow transition-colors duration-200"
            >
              <Download size={15} />
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
