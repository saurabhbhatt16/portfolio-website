import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiCalendar, FiGlobe } from 'react-icons/fi';

const certificationsData = [
  {
    name: 'DevOps Professional Certificate',
    org: 'Oracle',
    date: 'Aug 2025',
    desc: 'Hands-on experience in cloud infrastructure deployment, CI/CD pipelines setup, container orchestration using Kubernetes/Docker, and infrastructure automation.'
  },
  {
    name: 'Data Structures and Algorithms Certification',
    org: 'Tutedude',
    date: 'Nov 2024',
    desc: 'Comprehensive training in core data structures (trees, graphs, stacks, queues), sorting/searching algorithms, algorithmic complexity, and dynamic programming.'
  },
  {
    name: 'Google Data Analytics Professional Certificate',
    org: 'Coursera (Google)',
    date: 'Nov 2021',
    desc: 'Specialized training in data collection, cleaning, processing, SQL database manipulation, spreadsheet data models, and visualization tools like Tableau.'
  }
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12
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

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 relative overflow-hidden bg-primary/20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Headings */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-accentBlue">
            Credentials
          </span>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-white mt-1 uppercase tracking-tight">
            Certifications
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-accentPurple to-accentBlue mx-auto mt-4 rounded-full" />
        </div>

        {/* Certifications Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
        >
          {certificationsData.map((cert, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="glass-card p-6 md:p-8 rounded-2xl flex flex-col justify-between hover:border-slate-800"
            >
              <div>
                {/* Award Icon & Org badge header */}
                <div className="flex justify-between items-start mb-6">
                  <div className="h-12 w-12 rounded-xl bg-amber-500/10 flex items-center justify-center border border-amber-500/20 shadow-inner">
                    <FiAward className="text-2xl text-amber-400" />
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded bg-[#0e0c25] text-amber-300 border border-amber-500/10">
                    Verified
                  </span>
                </div>

                {/* Cert Name */}
                <h3 className="font-heading font-bold text-lg text-white leading-snug">
                  {cert.name}
                </h3>

                {/* Organization & Date Row */}
                <div className="flex flex-wrap gap-x-4 gap-y-2 mt-3 text-slate-400 text-xs border-b border-white/5 pb-4 mb-4">
                  <div className="flex items-center gap-1">
                    <FiGlobe className="text-accentPurple text-sm" />
                    <span>{cert.org}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FiCalendar className="text-accentBlue text-sm" />
                    <span>{cert.date}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {cert.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
