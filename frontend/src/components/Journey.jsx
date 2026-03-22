import React from 'react';
import { GraduationCap, Code2, Lightbulb, Rocket } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const JOURNEY_STEPS = [
  {
    title: 'Where I Started',
    icon: GraduationCap,
    text: `I began my journey in Computer Programming and Analysis at George Brown College, building a strong foundation in programming and problem solving while exploring different areas of technology.`,
  },
  {
    title: 'What I Learned',
    icon: Code2,
    text: `Through coursework and projects, I developed skills in full-stack development, mobile apps, databases, and UI/UX design, along with teamwork and adaptability.`,
  },
  {
    title: 'What I Build Now',
    icon: Lightbulb,
    text: `I now build projects that focus on solving real-world problems, combining clean design with practical functionality to create meaningful user experiences.`,
  },
  {
    title: 'Where I’m Going',
    icon: Rocket,
    text: `I aim to grow into a well-rounded developer building scalable, user-focused solutions while continuously learning and taking on impactful challenges.`,
  },
];

const Journey = () => {
  const [headerRef, headerVisible] = useInView(0.2);
  const [timelineRef, timelineVisible] = useInView(0.15);
  const [philosophyRef, philosophyVisible] = useInView(0.2);

  return (
    <section
      id="journey"
      data-testid="journey-section"
      className="relative py-28 bg-paper overflow-hidden"
    >
      {/* Background accents */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full opacity-20 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, transparent, #2738F5, transparent)',
        }}
      />
      <div
        className="absolute -top-24 left-[-6rem] w-80 h-80 rounded-full blur-3xl opacity-10 pointer-events-none"
        style={{ background: '#2738F5' }}
      />
      <div
        className="absolute bottom-[-5rem] right-[-4rem] w-80 h-80 rounded-full blur-3xl opacity-10 pointer-events-none"
        style={{ background: '#7C3AED' }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div
          ref={headerRef}
          className={`text-center mb-18 transition-all duration-700 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-sm font-dm-sans text-blue-brand tracking-[0.2em] uppercase mb-3">
            Growth & Evolution
          </p>
          <h2 className="text-4xl sm:text-5xl font-outfit font-bold text-white">
            My Journey
          </h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-blue-brand" />
          <p className="mt-6 text-slate-400 max-w-3xl mx-auto leading-relaxed font-dm-sans">
            A journey of growth as a developer and problem solver, driven by learning, exploration, and real-world challenges.
          </p>
        </div>

        {/* Timeline */}
        <div
          ref={timelineRef}
          className="relative max-w-5xl mx-auto"
        >
          {/* Center line for md+ */}
          <div
            className="hidden md:block absolute left-1/2 top-0 h-full w-px -translate-x-1/2 opacity-30"
            style={{
              background: 'linear-gradient(to bottom, transparent, #2738F5, transparent)',
            }}
          />

          <div className="space-y-10">
            {JOURNEY_STEPS.map((step, index) => {
              const Icon = step.icon;
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={step.title}
                  className={`relative transition-all duration-700 ${
                    timelineVisible
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: `${index * 120}ms` }}
                >
                  {/* Mobile layout */}
                  <div className="md:hidden">
                    <div className="flex items-start gap-4">
                      <div className="relative z-10 shrink-0 mt-1">
                        <div className="w-12 h-12 rounded-2xl flex items-center justify-center border border-blue-800/40 bg-blue-950/40 shadow-[0_0_25px_rgba(39,56,245,0.15)]">
                          <Icon size={20} className="text-blue-brand" />
                        </div>
                      </div>

                      <div className="glass-card rounded-2xl p-6 border-slate-800/60 flex-1">
                        <p className="text-xs uppercase tracking-[0.2em] text-blue-brand font-dm-sans mb-2">
                          Step {index + 1}
                        </p>
                        <h3 className="text-xl font-outfit font-semibold text-white mb-3">
                          {step.title}
                        </h3>
                        <p className="text-slate-400 leading-relaxed font-dm-sans">
                          {step.text}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Desktop alternating layout */}
                  <div className="hidden md:grid md:grid-cols-2 md:gap-12 items-center">
                    <div className={`${isLeft ? 'block' : 'invisible'}`}>
                      {isLeft && (
                        <div className="glass-card rounded-2xl p-7 border-slate-800/60">
                          <p className="text-xs uppercase tracking-[0.2em] text-blue-brand font-dm-sans mb-2">
                            Step {index + 1}
                          </p>
                          <h3 className="text-2xl font-outfit font-semibold text-white mb-3">
                            {step.title}
                          </h3>
                          <p className="text-slate-400 leading-relaxed font-dm-sans">
                            {step.text}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className={`${!isLeft ? 'block' : 'invisible'}`}>
                      {!isLeft && (
                        <div className="glass-card rounded-2xl p-7 border-slate-800/60">
                          <p className="text-xs uppercase tracking-[0.2em] text-blue-brand font-dm-sans mb-2">
                            Step {index + 1}
                          </p>
                          <h3 className="text-2xl font-outfit font-semibold text-white mb-3">
                            {step.title}
                          </h3>
                          <p className="text-slate-400 leading-relaxed font-dm-sans">
                            {step.text}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Center icon */}
                    <div className="absolute left-1/2 top-8 -translate-x-1/2 z-10">
                      <div className="w-14 h-14 rounded-2xl flex items-center justify-center border border-blue-800/40 bg-slate-950 shadow-[0_0_25px_rgba(39,56,245,0.18)]">
                        <Icon size={22} className="text-blue-brand" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Philosophy */}
        <div
          ref={philosophyRef}
          className={`mt-20 transition-all duration-700 ${
            philosophyVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="glass-card rounded-3xl p-8 sm:p-10 border-slate-800/60 max-w-4xl mx-auto text-center relative overflow-hidden">
            <div
              className="absolute inset-x-0 top-0 h-px opacity-40"
              style={{
                background: 'linear-gradient(to right, transparent, #2738F5, transparent)',
              }}
            />

            <p className="text-sm font-dm-sans text-blue-brand tracking-[0.2em] uppercase mb-4">
              My Approach to Development
            </p>

            <p className="text-slate-300 leading-relaxed font-dm-sans text-base sm:text-lg">
              I believe that technology should go beyond functionality and create
              meaningful experiences. As a developer, I aim to build solutions that
              are intuitive, accessible, and impactful. My journey has taught me that
              growth comes from curiosity, persistence, and continuous learning, and I
              strive to apply these values in every project I build as I continue to
              evolve into a well-rounded software developer.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;