import React from 'react';
import { BriefcaseBusiness } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const HIGHLIGHTS = [
  'Explained programming concepts and problem-solving techniques',
  'Helped students strengthen understanding and confidence',
  'Communicated technical ideas in a clear and simple way',
  'Supported collaborative and inclusive learning',
];

const Experience = () => {
  const [ref, visible] = useInView(0.15);

  return (
    <section
      id="experience"
      data-testid="experience-section"
      className="relative py-20 bg-paper overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-sm font-dm-sans text-blue-brand tracking-[0.2em] uppercase mb-3">
            Experience
          </p>
          <h2 className="text-3xl sm:text-4xl font-outfit font-bold text-white">
            Peer Tutor
          </h2>
          <div className="mt-3 mx-auto w-14 h-1 rounded-full bg-blue-brand" />
        </div>

        {/* Card */}
        <div
          ref={ref}
          className={`glass-card rounded-2xl border border-slate-800/60 p-6 sm:p-8 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Header */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-blue-950/40 border border-blue-800/30 flex items-center justify-center">
              <BriefcaseBusiness size={20} className="text-blue-brand" />
            </div>
            <div>
              <h3 className="text-lg font-outfit font-semibold text-white">
                Peer Tutor
              </h3>
              <p className="text-slate-400 text-xs font-dm-sans">
                George Brown College
              </p>
            </div>
          </div>

          {/* Description */}
          <p className="text-slate-400 font-dm-sans text-sm leading-relaxed mb-5">
            As a Peer Tutor, I support students in understanding programming concepts,
            improving problem-solving skills, and building confidence in their learning
            through clear and approachable explanations.
          </p>

          {/* Highlights */}
          <ul className="grid sm:grid-cols-2 gap-3">
            {HIGHLIGHTS.map((item) => (
              <li
                key={item}
                className="text-slate-300 text-sm font-dm-sans flex gap-2"
              >
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-brand shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Experience;