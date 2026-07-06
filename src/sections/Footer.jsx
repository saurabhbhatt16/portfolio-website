import React from 'react';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { HiArrowUp } from 'react-icons/hi';

const quickLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' }
];

export default function Footer() {
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-[#030012] border-t border-white/5 py-12 relative overflow-hidden">
      {/* Visual background gradient reflection */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[250px] h-[50px] bg-accentPurple/10 blur-[80px]"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center">
        
        {/* Navigation & Social Row */}
        <div className="w-full flex flex-col md:flex-row justify-between items-center gap-8 border-b border-white/5 pb-8 mb-8">
          {/* Logo Name */}
          <div className="text-center md:text-left">
            <h3 className="font-heading font-extrabold text-lg text-white">
              Saurav Bhatt
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Backend & Full Stack Developer
            </p>
          </div>

          {/* Quick links list */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
            {quickLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(e, link.id)}
                className="text-xs text-slate-400 hover:text-white transition-colors cursor-pointer font-medium tracking-wide"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Social connections */}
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
                className="h-8 w-8 rounded-full border border-white/5 bg-[#0b0821] hover:border-accentPurple/20 text-slate-400 hover:text-white transition-all flex items-center justify-center text-sm cursor-pointer"
                aria-label={soc.label}
              >
                {soc.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Copyrights & Back To Top */}
        <div className="w-full flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <span>
            &copy; {new Date().getFullYear()} Saurav Bhatt. All rights reserved.
          </span>

          <a
            href="#home"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 hover:text-slate-300 transition-colors cursor-pointer group"
          >
            <span>Back To Top</span>
            <HiArrowUp className="text-sm group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </footer>
  );
}
