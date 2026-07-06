import React from 'react';
import { motion } from 'framer-motion';
import Timeline from '../components/Timeline';

const experiences = [
  {
    company: 'Prodigy InfoTech',
    role: 'Developer Intern — Full Stack Developer',
    duration: 'Oct 2025 – Nov 2025',
    location: 'Dehradun, Uttarakhand',
    points: [
      'Delivered a real-time chat application using MERN and Socket.IO that handled more than 1,000+ concurrent messages during testing.',
      'Implemented a secure authentication system with JWT and bcrypt, improving login reliability and reducing unauthorized access risks by 40%.',
      'Configured server routing and database queries, debugging API bottlenecks to reduce page load times by 20%.'
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-primary">
      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Headings */}
        <div className="text-center md:text-left mb-16">
          <motion.span 
            className="text-xs font-bold uppercase tracking-widest text-accentBlue"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            My Journey
          </motion.span>
          <motion.h2 
            className="font-heading font-extrabold text-3xl md:text-4xl text-white mt-1 uppercase tracking-tight"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Work Experience
          </motion.h2>
          <div className="h-1 w-12 bg-gradient-to-r from-accentPurple to-accentBlue mt-4 rounded-full mx-auto md:mx-0" />
        </div>

        {/* Timeline Component Wrapper */}
        <div className="mt-8">
          <Timeline experiences={experiences} />
        </div>
      </div>
    </section>
  );
}
