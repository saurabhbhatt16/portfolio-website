import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProjectModal from '../components/ProjectModal';

import resumeImg from '../assets/project_resume.png';
import symptomImg from '../assets/project_symptom.png';
import elearningImg from '../assets/project_elearning.png';
import taskflowImg from '../assets/project_taskflow.png';

const projectsData = [
  {
    id: 1,
    title: 'Smart Resume Builder with ATS & Job Matching',
    subtitle: 'Full Stack Web Platform',
    date: 'Jan 2026',
    desc: 'An automated full-stack resume platform featuring real-time ATS keyword matching, scoring, and automated job description alignment tracking.',
    tags: ['Java', 'Spring Boot', 'React', 'MySQL', 'JWT', 'REST API'],
    achievements: [
      'Engineered a full-stack resume platform serving 500+ users with ATS scoring and job matching, improving alignment by 35%.',
      'Created and tested keyword analysis comparing 100+ job descriptions, increasing skill match accuracy by 40%.',
      'Integrated JWT-secured APIs, debugged 20+ endpoints, and enabled PDF export for ATS resumes.'
    ],
    features: [
      'ATS Resume Optimization Score',
      'Automated Keyword Density Checker',
      'Multi-Role JWT Web Token Authentication',
      'Direct PDF Export with clean formatting'
    ],
    category: ['Full Stack', 'Backend'],
    image: resumeImg,
    github: 'https://github.com/SaurabhBhatt16'
  },
  {
    id: 2,
    title: 'SymptoNarrator: AI Health Platform',
    subtitle: 'Full Stack & AI Healthcare Application',
    date: 'Oct 2025',
    desc: 'A full-stack healthcare platform connecting patients, doctors, and admins through AI-assisted reports, smart slot-based bookings, real-time chat, and clinical consultation workflows.',
    tags: ['React', 'Node.js', 'Express', 'Python', 'Flask', 'Prisma ORM', 'PostgreSQL', 'Socket.IO', 'scikit-learn', 'Redux Toolkit'],
    achievements: [
      'Built an AI symptom analysis engine mapping patient reports to medical specialist recommendations with custom classification models.',
      'Engineered a specialist-prioritized doctor search filtering by selectable date/time slots and a complete appointment lifecycle manager (pending, accepted, rejected, completed).',
      'Implemented real-time appointment-scoped chat and consultation support powered by Socket.IO streams.',
      'Created role-based dashboard control views supporting separate portals for patients, doctors, and admins.'
    ],
    features: [
      'AI specialist recommendation classifier (scikit-learn, pandas)',
      'Slot-prioritized doctor search & scheduling manager',
      'Prisma ORM & PostgreSQL database persistence',
      'Real-time consultation chat channels (Socket.IO)',
      'Multi-role custom analytical dashboards'
    ],
    category: ['Full Stack', 'AI & NLP', 'Backend'],
    image: symptomImg,
    github: 'https://github.com/SaurabhBhatt16'
  },
  {
    id: 3,
    title: 'Interactive E-Learning Platform',
    subtitle: 'MERN Stack Web App',
    date: 'Jun 2025',
    desc: 'A comprehensive distance learning portal supporting online courses, mock quizzes, real-time scoring, and dashboard study tracking metrics.',
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT', 'Tailwind'],
    achievements: [
      'Designed e-learning platform supporting 300+ users with courses, quizzes, and real-time progress tracking.',
      'Validated JWT-based authentication across 3 roles, ensuring 100% secure access and session reliability.',
      'Optimized course modules and dashboards, improving engagement by 30% and reducing load time by 20%.'
    ],
    features: [
      'Dynamic quiz grading and performance dashboard',
      'Three-level multi-role authentication (Admin, Instructor, Student)',
      'Optimized data caching for fast resource loading',
      'Interactive visual graphs using responsive containers'
    ],
    category: ['Full Stack', 'Backend'],
    image: elearningImg,
    github: 'https://github.com/SaurabhBhatt16'
  },
  {
    id: 4,
    title: 'TaskFlow: Simple Task Manager',
    subtitle: 'Node & React Application',
    date: 'Jan 2025',
    desc: 'A clean, lightweight task manager designed to help teams sync weekly schedules and maintain project timeline checklists.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'CSS Grid'],
    achievements: [
      'Developed full-stack task planner managing 15–20 weekly tasks for 50+ users via dashboard.',
      'Refined workflows through testing, improving completion by 30% and reducing delays by 40%.',
      'Stabilized task data handling, improving system response by 20% and user productivity consistency.'
    ],
    features: [
      'Weekly interactive schedule planner board',
      'Responsive drag-and-drop simulated tracking list',
      'Stable Mongo database validation schema',
      'Lightweight package footprint for fast loading'
    ],
    category: ['Full Stack', 'Backend'],
    image: taskflowImg,
    github: 'https://github.com/SaurabhBhatt16'
  }
];

const categories = ['All', 'Full Stack', 'Backend', 'AI & NLP'];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = selectedCategory === 'All'
    ? projectsData
    : projectsData.filter(proj => proj.category.includes(selectedCategory));

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-primary">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Headings */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-accentBlue">
            Portfolio
          </span>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-white mt-1 uppercase tracking-tight">
            Featured Projects
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-accentPurple to-accentBlue mx-auto mt-4 rounded-full" />
        </div>

        {/* Filter Categories Bar */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat, i) => (
            <button
              key={i}
              onClick={() => setSelectedCategory(cat)}
              className={`font-heading text-xs md:text-sm font-semibold px-4 py-2 rounded-full border transition-all duration-300 focus:outline-none cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-accentPurple to-accentBlue border-transparent text-white shadow-glow'
                  : 'bg-white/5 border-white/5 text-slate-400 hover:text-white hover:border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="glass-card rounded-2xl overflow-hidden flex flex-col justify-between group cursor-pointer hover:border-white/10"
                onClick={() => setSelectedProject(project)}
              >
                {/* Project Banner Image */}
                <div className="relative aspect-video overflow-hidden bg-slate-950 border-b border-white/5">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030014]/90 via-transparent to-transparent opacity-60"></div>
                  
                  {/* Floating Date Badge */}
                  <span className="absolute top-4 left-4 text-[10px] font-bold px-2.5 py-1 rounded bg-[#030014]/80 text-accentBlue uppercase tracking-wider border border-white/5">
                    {project.date}
                  </span>
                </div>

                {/* Card Content info */}
                <div className="p-6 md:p-8 flex flex-col justify-between flex-1">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-accentPurple">
                      {project.subtitle}
                    </span>
                    <h3 className="font-heading font-extrabold text-xl text-white mt-1 group-hover:text-gradient-purple-blue transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 mt-3 leading-relaxed line-clamp-2">
                      {project.desc}
                    </p>
                  </div>

                  {/* Tech stack badges footer in card */}
                  <div className="mt-6 pt-4 border-t border-white/5 flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 4).map((tag, i) => (
                      <span 
                        key={i} 
                        className="text-[10px] font-semibold px-2 py-0.5 rounded bg-white/5 text-slate-400 border border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/5 text-accentBlue">
                        +{project.tags.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Modal display portal */}
        <AnimatePresence>
          {selectedProject && (
            <ProjectModal
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
