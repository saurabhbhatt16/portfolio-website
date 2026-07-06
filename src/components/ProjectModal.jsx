import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiX, HiExternalLink } from 'react-icons/hi';
import { FiGithub } from 'react-icons/fi';

export default function ProjectModal({ project, onClose }) {
  // Prevent body scrolling when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto no-scrollbar">
      {/* Backdrop */}
      <motion.div
        className="fixed inset-0 bg-black/85 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      {/* Modal Card */}
      <motion.div
        className="relative w-full max-w-4xl bg-[#090622] rounded-2xl border border-white/10 overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row max-h-[90vh] md:max-h-[85vh]"
        initial={{ scale: 0.9, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 30 }}
        transition={{ type: 'spring', damping: 25, stiffness: 220 }}
      >
        {/* Close Button */}
        <button
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/40 hover:bg-white/10 text-slate-300 hover:text-white transition-colors focus:outline-none"
          onClick={onClose}
          aria-label="Close modal"
        >
          <HiX className="text-xl" />
        </button>

        {/* Project Image Overlay (Left / Top) */}
        <div className="w-full md:w-1/2 relative bg-slate-950 flex flex-col items-center justify-center min-h-[220px] md:min-h-0 py-8 px-6 border-b md:border-b-0 md:border-r border-white/5">
          {/* Neon mesh background inside image frame */}
          <div className="absolute inset-0 bg-gradient-to-tr from-accentPurple/10 to-accentBlue/10 opacity-30"></div>
          
          {/* Simulated Laptop Frame Mockup */}
          <div className="w-full max-w-sm relative z-10 p-2 rounded-xl bg-black border border-white/15 shadow-2xl">
            <div className="aspect-video rounded-lg overflow-hidden bg-primary/90 flex flex-col items-center justify-center relative group border border-white/5">
              {project.image ? (
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover" 
                />
              ) : (
                <div className="text-center p-4">
                  <div className="text-4xl text-accentPurple mb-2 animate-bounce">💻</div>
                  <h4 className="font-heading font-bold text-sm tracking-wide">{project.title}</h4>
                  <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-widest">{project.subtitle}</p>
                </div>
              )}
            </div>
            {/* Keyboard base simulator */}
            <div className="h-2 w-16 mx-auto bg-slate-700/50 rounded-b-md mt-1"></div>
          </div>
          
          {/* Tech badges in left panel */}
          <div className="mt-6 flex flex-wrap justify-center gap-2 relative z-10 px-4">
            {project.tags.map((tag, i) => (
              <span 
                key={i} 
                className="text-[10px] md:text-xs font-semibold px-3 py-1 rounded-full bg-accentPurple/10 text-accentPurple border border-accentPurple/15"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Project Details (Right / Bottom) */}
        <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col overflow-y-auto no-scrollbar justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="text-[10px] uppercase font-bold tracking-widest text-accentBlue">
                {project.date}
              </span>
            </div>
            <h3 className="font-heading font-extrabold text-2xl text-white mt-1">
              {project.title}
            </h3>
            
            <p className="text-sm text-slate-400 mt-3 leading-relaxed">
              {project.desc}
            </p>

            {/* Achievements */}
            <div className="mt-6">
              <h4 className="font-heading font-bold text-sm text-slate-200 uppercase tracking-wider mb-2">
                Key Achievements
              </h4>
              <ul className="space-y-2">
                {project.achievements.map((ach, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs md:text-sm text-slate-400">
                    <span className="text-accentBlue mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accentBlue"></span>
                    <span>{ach}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Key Features */}
            {project.features && project.features.length > 0 && (
              <div className="mt-6">
                <h4 className="font-heading font-bold text-sm text-slate-200 uppercase tracking-wider mb-2">
                  Technical Features
                </h4>
                <ul className="space-y-1.5">
                  {project.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs md:text-sm text-slate-400">
                      <span className="text-accentPurple text-xs">⚡</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Action Links */}
          <div className="mt-8 pt-4 border-t border-white/5 flex gap-4">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-[#120f2e] border border-white/10 hover:border-white/20 text-white font-medium text-sm py-2.5 px-4 rounded-lg hover:bg-slate-800/50 transition-colors cursor-pointer"
              >
                <FiGithub />
                <span>Source Code</span>
              </a>
            )}
            <a
              href={project.demo || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-accentPurple to-accentBlue text-white font-medium text-sm py-2.5 px-4 rounded-lg hover:shadow-glow hover:brightness-110 transition-all cursor-pointer"
            >
              <HiExternalLink />
              <span>Live Project</span>
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
