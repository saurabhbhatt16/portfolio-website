import React from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiLayers, FiServer } from 'react-icons/fi';

const services = [
  {
    title: 'Software Developer',
    icon: <FiCode className="text-3xl text-accentBlue" />,
    desc: 'Solving complex computational problems and building robust software solutions using clean code, object-oriented principles, and optimized algorithms.',
    techs: ['Java', 'Python', 'C/C++', 'DSA', 'OOPs', 'SDLC']
  },
  {
    title: 'Full Stack Developer',
    icon: <FiLayers className="text-3xl text-accentPurple" />,
    desc: 'Developing end-to-end web architectures, combining highly interactive frontend interfaces with secure and high-performance server layers.',
    techs: ['React.js', 'Node.js', 'Spring Boot', 'MongoDB', 'MySQL', 'REST APIs']
  },
  {
    title: 'Backend Developer',
    icon: <FiServer className="text-3xl text-emerald-400" />,
    desc: 'Engineering low-latency, scalable server architectures, secure authentication systems, and optimized relational and non-relational databases.',
    techs: ['Java', 'Spring Boot', 'Python', 'FastAPI', 'PostgreSQL', 'MySQL']
  }
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

const cardVariants = {
  hidden: { y: 30, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring', damping: 20, stiffness: 100 }
  }
};

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-primary/20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* Section Headings */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            className="text-xs font-bold uppercase tracking-widest text-accentBlue"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Overview
          </motion.span>
          <motion.h2
            className="font-heading font-extrabold text-3xl md:text-4xl text-white mt-1 uppercase tracking-tight"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Services
          </motion.h2>
          <div className="h-1 w-12 bg-gradient-to-r from-accentPurple to-accentBlue mx-auto mt-4 rounded-full" />

          <motion.p
            className="text-sm sm:text-base text-slate-400 mt-6 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            I am a Computer Science and Engineering student at Graphic Era Hill University with a solid grounding in software design, database structures, and systems architecture. Over the course of my projects, I have developed a strong aptitude for building highly responsive frontends and low-latency API backends. I focus on translating complex data requirements into secure, performant, and elegant web solutions.
          </motion.p>
        </div>

        {/* Service Cards Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="glass-card p-8 rounded-2xl flex flex-col justify-between hover:border-slate-800"
            >
              <div>
                {/* Service Icon */}
                <div className="h-14 w-14 rounded-xl bg-white/5 flex items-center justify-center mb-6 border border-white/5 shadow-inner">
                  {service.icon}
                </div>

                {/* Service Title */}
                <h3 className="font-heading font-bold text-xl text-white">
                  {service.title}
                </h3>

                {/* Service Description */}
                <p className="text-xs sm:text-sm text-slate-400 mt-3 leading-relaxed">
                  {service.desc}
                </p>
              </div>

              {/* Technologies list */}
              <div className="mt-8 pt-4 border-t border-white/5">
                <div className="flex flex-wrap gap-1.5">
                  {service.techs.map((tech, i) => (
                    <span
                      key={i}
                      className="text-[10px] font-medium px-2 py-0.5 rounded bg-white/5 text-slate-400 border border-white/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
