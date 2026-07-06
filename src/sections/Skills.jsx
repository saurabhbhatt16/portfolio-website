import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiCode, 
  FiServer, 
  FiLayout, 
  FiDatabase, 
  FiCloud, 
  FiBookOpen 
} from 'react-icons/fi';

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: <FiCode className="text-2xl text-accentBlue" />,
    skills: ['Java', 'Python', 'C/C++', 'JavaScript', 'SQL', 'HTML5', 'CSS3']
  },
  {
    title: 'Frontend',
    icon: <FiLayout className="text-2xl text-accentPurple" />,
    skills: ['React.js', 'Tailwind CSS', 'JavaScript', 'HTML5', 'CSS3', 'Responsive Design']
  },
  {
    title: 'Backend',
    icon: <FiServer className="text-2xl text-emerald-400" />,
    skills: ['Spring Boot', 'Express.js', 'FastAPI', 'Node.js', 'RESTful APIs', 'Socket.IO']
  },
  {
    title: 'Databases',
    icon: <FiDatabase className="text-2xl text-amber-400" />,
    skills: ['MongoDB', 'MySQL', 'PostgreSQL', 'SQL Queries', 'Database Design']
  },
  {
    title: 'DevOps & Cloud',
    icon: <FiCloud className="text-2xl text-pink-400" />,
    skills: ['AWS', 'Docker', 'Kubernetes', 'Linux', 'Git', 'GitHub', 'CI/CD']
  },
  {
    title: 'Core Computer Science',
    icon: <FiBookOpen className="text-2xl text-rose-400" />,
    skills: ['Data Structures & Algorithms', 'OOPs Concepts', 'DBMS', 'Operating Systems', 'Computer Networks', 'SDLC']
  }
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08
    }
  }
};

const cardVariants = {
  hidden: { y: 20, opacity: 0 },
  show: { 
    y: 0, 
    opacity: 1,
    transition: { type: 'spring', damping: 22, stiffness: 120 } 
  }
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-primary/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Headings */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-accentBlue">
            Capabilities
          </span>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-white mt-1 uppercase tracking-tight">
            Technical Skills
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-accentPurple to-accentBlue mx-auto mt-4 rounded-full" />
        </div>

        {/* Skill Groups Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
        >
          {skillCategories.map((cat, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="glass-card p-6 rounded-2xl flex flex-col hover:border-white/10"
            >
              {/* Card Header */}
              <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-4">
                <div className="h-10 w-10 rounded-lg bg-white/5 flex items-center justify-center border border-white/5 shadow-inner">
                  {cat.icon}
                </div>
                <h3 className="font-heading font-bold text-base md:text-lg text-white">
                  {cat.title}
                </h3>
              </div>

              {/* Skills Badges Container */}
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, sIdx) => (
                  <motion.span
                    key={sIdx}
                    className="text-xs font-medium px-3 py-1.5 rounded-lg bg-[#0e0c25] text-slate-300 border border-white/5 cursor-default hover:text-white hover:border-accentPurple/25 hover:shadow-inner"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
