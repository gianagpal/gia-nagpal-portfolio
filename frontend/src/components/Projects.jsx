import React, { useState } from 'react';
import { ExternalLink, Github, Code2 } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import dashboard from '../assets/dashboard.png';
import financialimg from '../assets/financialimg.png';

// ─── Projects Data ─────────────────────────────────────────────────────────────
const PROJECTS = [
  {
  id: 1,
  title: 'Pebble - Elderly Care Coordination App',
  description:
    'Pebble is a full-stack elderly care coordination platform designed to connect seniors, caregivers, and family members in one place. It features real-time health check-ins, task and medication tracking, emergency alerts (SOS), and collaborative care group management. Built with a modern, scalable architecture to ensure accessibility, reliability, and ease of use for all users.',
  tags: ['React Native', 'Node.js', 'MongoDB', 'Express', 'Expo', 'JWT'],
  image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
  github: 'https://github.com/whatnirja/pebble',
  live: 'https://www.youtube.com/watch?v=zmEs4p2W5Yw',
  accent: '#2738F5',
},
  {
  id: 2,
  title: 'HuntQuest - Location-Based Scavenger Hunt App',
  description:
    'HuntQuest is an Android-based scavenger hunt application that transforms real-world locations into interactive challenges. Using GPS and Google Maps integration, users can explore, unlock location-based tasks, and track progress in real time. The app features dynamic quests, reward systems, and an engaging gamified experience.',
  tags: ['Kotlin', 'Android', 'Google Maps API', 'Jetpack Compose', 'Room DB'],
  image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
  github: 'https://github.com/rishamsandhuu/comp3074-project',
  live: 'https://www.youtube.com/watch?v=_rISidrS4aY',
  accent: '#10B981',
},
  {
  id: 3,
  title: 'Storm Predictor - iOS Weather Risk App',
  description:
    'Storm Predictor is an iOS application that analyzes real-time weather data to predict storm risks and provide users with a simplified risk index. Designed for safety and awareness, the app delivers alerts, visual forecasts, and location-based insights to help users prepare for extreme weather conditions.',
  tags: ['Swift', 'SwiftUI', 'iOS', 'Weather API', 'Core Location'],
  image: 'https://images.unsplash.com/photo-1500673922987-e212871fec22?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
  github: 'https://github.com/whatnirja/G30-project',
  live: 'https://www.youtube.com/watch?v=1EeTY3xlOO4',
  accent: '#5C6BC0',
},
{
  id: 4,
  title: 'Gomoku - Strategy Board Game',
  description:
    'A modern web-based implementation of the classic Gomoku (Five-in-a-Row) strategy game, built with React for an interactive and responsive user experience. The game features real-time gameplay, win detection algorithms, and optional AI opponent logic, demonstrating strong problem-solving and algorithmic design skills.',
  tags: ['React', 'JavaScript', 'Game Logic', 'Algorithms', 'CSS'],
  image: 'https://images.unsplash.com/photo-1611996575749-79a3a250f948?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
  github: 'https://github.com/rishamsandhuu/gomuko',
  live: '#',
  accent: '#F59E0B',
},
{
  id: 5,
  title: 'HR Management & Payroll System',
  description:
  'Developed a JavaFX-based desktop application for HR management and payroll processing. The system allows efficient management of employee records and automates payroll calculations, showcasing object-oriented design, data handling, and user-friendly interface development.',
  tags: ['Java', 'JavaFX', 'OOP', 'Desktop App', 'Payroll System'],
  image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
  github: '#',
  live: '#',
  accent: '#8B5CF6',
}
];



// ─── Project Card ──────────────────────────────────────────────────────────────
const ProjectCard = ({ project, delay, visible }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      data-testid={`project-card-${project.id}`}
      className={`group relative rounded-2xl overflow-hidden glass-card transition-all duration-700 hover:-translate-y-2 hover:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.6)] ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: delay, borderColor: `${project.accent}18` }}
    >
      {/* Project image */}
      <div className="relative h-48 overflow-hidden">
        {!imgError ? (
          <img
            src={project.image}
            alt={project.title}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{ background: `linear-gradient(135deg, ${project.accent}20, #0f172a)` }}
          >
            <Code2 size={40} style={{ color: project.accent, opacity: 0.5 }} />
          </div>
        )}

        {/* Overlay on hover */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4"
          style={{ background: `linear-gradient(to bottom, ${project.accent}90, rgba(2,6,23,0.9))` }}
        >
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            data-testid={`project-${project.id}-github`}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center text-white backdrop-blur-sm transition-colors duration-200"
          >
            <Github size={18} />
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            data-testid={`project-${project.id}-live`}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center text-white backdrop-blur-sm transition-colors duration-200"
          >
            <ExternalLink size={18} />
          </a>
        </div>

        {/* Accent badge */}
        <div
          className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-xs font-mono text-white/80"
          style={{ background: `${project.accent}30`, border: `1px solid ${project.accent}40` }}
        >
          0{project.id}
        </div>
      </div>

      {/* Card body */}
      <div className="p-6">
        <h3 className="font-outfit font-bold text-white text-lg mb-2 group-hover:text-blue-brand-light transition-colors duration-200">
          {project.title}
        </h3>
        <p className="text-slate-400 text-sm font-dm-sans leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-xs font-dm-sans rounded-lg"
              style={{
                color: project.accent,
                background: `${project.accent}12`,
                border: `1px solid ${project.accent}25`,
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Footer links */}
        <div className="flex items-center gap-4 pt-4 border-t border-slate-800/60">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white font-dm-sans transition-colors duration-200"
          >
            <Github size={14} />
            Source Code
          </a>
          { <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-dm-sans transition-colors duration-200"
            style={{ color: project.accent }}
          >
            <ExternalLink size={14} />
            Watch Demo
          </a> }
        </div>
      </div>
    </div>
  );
};



// ─── Projects Component ────────────────────────────────────────────────────────
const Projects = () => {
  const [ref, visible] = useInView(0.1);

  return (
    <section
      id="projects"
      data-testid="projects-section"
      className="relative py-28 bg-paper overflow-hidden"
    >
      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] blur-3xl opacity-5 pointer-events-none rounded-full"
        style={{ background: 'radial-gradient(circle, #2738F5, #06b6d4)' }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section heading */}
        <div className="text-center mb-16">
          <p className="text-sm font-dm-sans text-blue-brand tracking-[0.2em] uppercase mb-3">What I've built</p>
          <h2 className="text-4xl sm:text-5xl font-outfit font-bold text-white">My Projects</h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-blue-brand" />
        </div>

        <div ref={ref}>
        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              delay={`${i * 150}ms`}
              visible={visible}
            />
          ))}
        </div>

</div>
      </div>
    </section>
  );
};

export default Projects;
