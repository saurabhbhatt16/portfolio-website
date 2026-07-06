import React from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase } from 'react-icons/fi';

export default function Timeline({ experiences }) {
  return (
    <div className="relative border-l-2 border-slate-800 ml-4 md:ml-6 space-y-12 py-4">
      {experiences.map((exp, index) => (
        <div key={index} className="relative pl-8 md:pl-10">
          {/* Pulsing Timeline Node */}
          <span className="absolute -left-[11px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#0d0a2d] border-2 border-accentPurple ring-4 ring-[#030014]">
            <span className="h-1.5 w-1.5 rounded-full bg-accentPurple animate-ping"></span>
          </span>

          {/* Timeline Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: index * 0.1 }}
            className="glass-card p-6 md:p-8 rounded-xl relative hover:border-accentBlue/20"
          >
            {/* Top Info */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-white/5 pb-4 mb-4">
              <div>
                <span className="text-xs font-bold text-accentBlue uppercase tracking-wider">
                  {exp.duration}
                </span>
                <h3 className="font-heading font-extrabold text-xl text-white mt-1">
                  {exp.role}
                </h3>
                <h4 className="font-heading font-medium text-sm text-slate-300 mt-0.5">
                  {exp.company}
                </h4>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-400 bg-white/5 py-1 px-3 rounded-full w-max border border-white/5">
                <FiBriefcase className="text-accentPurple" />
                <span>{exp.location}</span>
              </div>
            </div>

            {/* Achievements Bullet Points */}
            <ul className="space-y-3">
              {exp.points.map((point, ptIdx) => (
                <li key={ptIdx} className="flex items-start gap-3 text-xs md:text-sm text-slate-400 leading-relaxed">
                  <span className="text-accentPurple mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accentPurple"></span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      ))}
    </div>
  );
}
