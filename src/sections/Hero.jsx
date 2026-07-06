import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { HiArrowDown } from 'react-icons/hi';
import profileImg from '../assets/profile.jpg';

const roles = ['Backend Developer', 'Full Stack Developer', 'MERN Stack Developer'];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [subText, setSubText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer;
    const currentFullRole = roles[roleIdx];

    if (!isDeleting) {
      // Typing text
      timer = setTimeout(() => {
        setSubText(currentFullRole.substring(0, subText.length + 1));
        setTypingSpeed(100);
      }, typingSpeed);

      if (subText === currentFullRole) {
        // Pause at the end before deleting
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 1500);
      }
    } else {
      // Deleting text
      timer = setTimeout(() => {
        setSubText(currentFullRole.substring(0, subText.length - 1));
        setTypingSpeed(50);
      }, typingSpeed);

      if (subText === '') {
        setIsDeleting(false);
        setRoleIdx((prev) => (prev + 1) % roles.length);
      }
    }

    return () => clearTimeout(timer);
  }, [subText, isDeleting, roleIdx]);

  const handleScrollToProjects = (e) => {
    e.preventDefault();
    const element = document.getElementById('projects');
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      id="home" 
      className="min-h-screen flex items-center justify-center pt-24 pb-16 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Side: Headline & Bio Info */}
        <motion.div 
          className="lg:col-span-7 flex flex-col justify-center text-left"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          {/* Greeting Tag */}
          <motion.span 
            className="text-xs md:text-sm font-semibold tracking-widest text-accentBlue uppercase bg-accentBlue/10 border border-accentBlue/15 px-3 py-1.5 rounded-full w-max mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Welcome to my space
          </motion.span>

          {/* Headline */}
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.1]">
            Hi, I'm <br />
            <span className="text-gradient-purple-blue">Saurav Bhatt</span>
          </h1>

          {/* Typing Effect Container */}
          <div className="h-10 sm:h-12 mt-4 flex items-center">
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-slate-200">
              I am a{' '}
              <span className="text-accentPurple relative inline-block">
                {subText}
                <span className="absolute -right-1.5 top-0 bottom-0 w-[3px] bg-accentBlue animate-pulse" />
              </span>
            </h3>
          </div>

          {/* Bio Description */}
          <p className="text-sm sm:text-base text-slate-400 mt-6 max-w-xl leading-relaxed">
            A passionate Computer Science and Engineering student and software developer specializing in building scalable web backends, secure APIs, and responsive MERN/Spring Boot applications. Dedicated to writing clean, optimized code and solving complex algorithm challenges.
          </p>

          {/* Buttons Row */}
          <div className="mt-8 flex flex-wrap gap-4 items-center">
            {/* View Projects */}
            <a
              href="#projects"
              onClick={handleScrollToProjects}
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-accentPurple to-accentBlue text-white font-medium text-sm hover:shadow-glow hover:brightness-110 transition-all cursor-pointer"
            >
              View Projects
            </a>
            
            {/* Download Resume */}
            <a
              href="/Saurav_Bhatt_Resume.pdf"
              download="Saurav_Bhatt_Resume.pdf"
              className="px-6 py-3 rounded-lg border border-white/10 hover:border-white/20 text-white font-medium text-sm bg-white/5 hover:bg-white/10 transition-all flex items-center gap-2 cursor-pointer"
            >
              Download Resume
            </a>
          </div>

          {/* Social Links Row */}
          <div className="mt-10 flex gap-4 items-center">
            <span className="text-xs uppercase font-bold tracking-widest text-slate-500">Connect:</span>
            <div className="flex gap-3">
              {[
                { icon: <FaLinkedin />, url: 'https://linkedin.com/in/sauravbhatt16', label: 'LinkedIn' },
                { icon: <FaGithub />, url: 'https://github.com/SaurabhBhatt16', label: 'GitHub' },
                { icon: <SiLeetcode />, url: 'https://leetcode.com/u/Saurav_bhatt/', label: 'LeetCode' },
                { icon: <FaEnvelope />, url: 'mailto:saurabh.bhatt16.4.4@gmail.com', label: 'Email' }
              ].map((soc, i) => (
                <a
                  key={i}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 w-10 rounded-full border border-white/5 bg-[#0b0821] hover:border-accentPurple/30 text-slate-400 hover:text-white transition-all flex items-center justify-center text-lg hover:-translate-y-1 hover:shadow-card cursor-pointer"
                  aria-label={soc.label}
                >
                  {soc.icon}
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Side: Animated Avatar Card */}
        <motion.div 
          className="lg:col-span-5 flex justify-center items-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
        >
          {/* Avatar Container with Rotating Frame */}
          <div className="relative group">
            {/* Outer Rotating Gradient Border (Framer Motion) */}
            <motion.div 
              className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-accentPurple to-accentBlue opacity-30 group-hover:opacity-75 blur-md transition duration-1000"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 15, ease: 'linear' }}
            />

            {/* Inner Rotating Card Outline */}
            <div className="absolute inset-0 rounded-2xl bg-[#030014] border border-white/10 scale-[1.01]" />

            {/* Avatar Frame holding Image */}
            <motion.div 
              className="relative h-[300px] w-[260px] sm:h-[350px] sm:w-[300px] rounded-2xl overflow-hidden bg-slate-900 border border-white/15 flex items-center justify-center"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
            >
              <img 
                src={profileImg} 
                alt="Saurav Bhatt" 
                className="w-full h-full object-cover grayscale-[15%] group-hover:grayscale-0 transition-all duration-500" 
              />
              
              {/* Overlay Glass Panel Tag */}
              <div className="absolute bottom-4 left-4 right-4 py-2 px-3 rounded-lg bg-black/50 backdrop-blur-md border border-white/10 text-center">
                <span className="text-[10px] text-accentBlue uppercase font-bold tracking-widest">
                  Available for opportunities
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Animated Scroll Indicator at bottom */}
      <div className="absolute bottom-10 left-0 right-0 flex justify-center z-10 pointer-events-none">
        <motion.div 
          className="flex flex-col items-center gap-1.5"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut', delay: 1 }}
        >
          <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Scroll Down</span>
          <div className="h-9 w-6 rounded-full border-2 border-slate-700 flex justify-center p-1.5">
            <motion.div 
              className="h-1.5 w-1.5 rounded-full bg-accentBlue"
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
