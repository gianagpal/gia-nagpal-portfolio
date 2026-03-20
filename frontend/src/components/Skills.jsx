import React from 'react';
import { useInView } from '../hooks/useInView';

// ─── Skills Data ───────────────────────────────────────────────────────────────
const SKILL_CATEGORIES = [
  {
    title: 'Frontend',
    color: '#2738F5',
    glow: 'rgba(39,56,245,0.2)',
    skills: [
      { name: 'React.js', level: 95 },
      { name: 'JavaScript', level: 80 },
      { name: 'HTML & CSS', level: 90 },
      { name: 'Java', level: 75 },
      { name: 'TypeScript', level: 82 },
    ],
  },
  {
    title: 'Backend',
    color: '#06b6d4',
    glow: 'rgba(6,182,212,0.2)',
    skills: [
      { name: 'Node.js', level: 85 },
      { name: 'Python', level: 75 },
      { name: 'Express.js', level: 65 },
      { name: 'MongoDB', level: 86 },
      { name: 'REST APIs', level: 72 },
    ],
  },
  {
    title: 'Tools & Design',
    color: '#ec4899',
    glow: 'rgba(236,72,153,0.2)',
    skills: [
      { name: 'Git & GitHub', level: 80 },
      { name: 'Figma', level: 70 },
      { name: 'VS Code', level: 92 },
      { name: 'Postman', level: 68 },
      { name: 'Linux', level: 60 },
    ],
  },
];

// ─── Skill bar with animation ──────────────────────────────────────────────────
const SkillBar = ({ name, level, color, visible, delay }) => (
  <div
    className="space-y-1.5"
    style={{ transitionDelay: delay }}
  >
    <div className="flex justify-between items-center">
      <span className="text-sm text-slate-300 font-dm-sans">{name}</span>
      <span className="text-xs text-slate-500 font-mono">{level}%</span>
    </div>
    <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-1000 ease-out"
        style={{
          width: visible ? `${level}%` : '0%',
          background: color,
          boxShadow: `0 0 8px ${color}`,
          transitionDelay: delay,
        }}
      />
    </div>
  </div>
);

// ─── Skills Component ──────────────────────────────────────────────────────────
const Skills = () => {
  const [ref, visible] = useInView(0.1);

  return (
    <section
      id="skills"
      data-testid="skills-section"
      className="relative py-28 bg-navy overflow-hidden"
    >
      {/* Background accent */}
      <div
        className="absolute bottom-0 left-0 w-80 h-80 rounded-full blur-3xl opacity-6 pointer-events-none"
        style={{ background: '#2738F5' }}
      />
      <div
        className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-5 pointer-events-none"
        style={{ background: '#06b6d4' }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section heading */}
        <div className="text-center mb-16">
          <p className="text-sm font-dm-sans text-blue-brand tracking-[0.2em] uppercase mb-3">What I work with</p>
          <h2 className="text-4xl sm:text-5xl font-outfit font-bold text-white">My Skills</h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-blue-brand" />
        </div>

        {/* Skills grid */}
        <div
          ref={ref}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SKILL_CATEGORIES.map(({ title, color, glow, skills }, catIdx) => (
            <div
              key={title}
              data-testid={`skill-category-${title.toLowerCase().replace(/\s+/g, '-')}`}
              className={`glass-card rounded-2xl p-6 transition-all duration-700 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: `${catIdx * 150}ms`,
                borderColor: `${color}18`,
                borderWidth: '1px',
                borderStyle: 'solid',
              }}
            >
              {/* Card header */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: glow, border: `1px solid ${color}30` }}
                >
                  <div className="w-3 h-3 rounded-full" style={{ background: color }} />
                </div>
                <div>
                  <h3 className="font-outfit font-bold text-white text-base">{title}</h3>
                  <p className="text-xs text-slate-500 font-dm-sans">{skills.length} skills</p>
                </div>
              </div>

              {/* Skill bars */}
              <div className="space-y-4">
                {skills.map(({ name, level }, i) => (
                  <SkillBar
                    key={name}
                    name={name}
                    level={level}
                    color={color}
                    visible={visible}
                    delay={`${catIdx * 150 + i * 80}ms`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech badges cloud */}
        <div className={`mt-14 text-center transition-all duration-700 delay-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <p className="text-slate-500 text-sm font-dm-sans mb-5 uppercase tracking-widest">Also familiar with</p>
          <div className="flex flex-wrap justify-center gap-2.5 max-w-2xl mx-auto">
            {[ "C#","React Native", "Kotlin", "Swift", "SQL", "MySQL", "PostgreSQL","Tailwind CSS", 'Docker',"OOP","Agile & Scrum"].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 text-sm font-dm-sans text-slate-300 rounded-xl border border-slate-700/60 hover:border-blue-brand/40 hover:text-white bg-slate-800/30 hover:bg-blue-950/30 transition-colors duration-200 cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
