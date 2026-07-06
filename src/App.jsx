import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Certifications from './sections/Certifications';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import ScrollToTop from './components/ScrollToTop';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Show premium loader for 1.5 seconds
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loader"
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030014]"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
          >
            {/* Elegant Spinning Outer Ring */}
            <div className="relative flex items-center justify-center">
              <div className="h-24 w-24 rounded-full border-2 border-t-accentPurple border-r-accentBlue border-b-transparent border-l-transparent animate-spin duration-1000"></div>
              {/* Inner Pulsing Core */}
              <div className="absolute h-16 w-16 rounded-full border border-white/10 flex items-center justify-center bg-primary/80 glow-purple">
                <span className="text-xl font-bold font-heading text-gradient-purple-blue">SB</span>
              </div>
            </div>

            {/* Glowing Text Animation */}
            <motion.div
              className="mt-6 text-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.3 } }}
            >
              <h2 className="text-lg font-heading font-medium tracking-widest text-slate-300 uppercase">
                Saurav Bhatt
              </h2>
              <p className="text-xs text-slate-500 mt-1 tracking-wider">
                Full Stack & Backend Developer
              </p>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            className="relative min-h-screen text-slate-100 selection:bg-accentPurple/30 selection:text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.5 } }}
          >
            {/* Ambient Background Circles */}
            <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
              {/* Top Left Glow */}
              <div className="absolute -left-[10%] -top-[10%] h-[500px] w-[500px] rounded-full bg-accentPurple opacity-[0.07] blur-[120px] glow-purple animate-pulse duration-[8000ms]"></div>
              {/* Mid Right Glow */}
              <div className="absolute -right-[5%] top-[30%] h-[600px] w-[600px] rounded-full bg-accentBlue opacity-[0.06] blur-[150px] glow-blue animate-pulse duration-[10000ms]"></div>
              {/* Bottom Left Glow */}
              <div className="absolute -left-[5%] bottom-[10%] h-[500px] w-[500px] rounded-full bg-accentPurple opacity-[0.05] blur-[130px] glow-purple animate-pulse duration-[9000ms]"></div>
              
              {/* Subtle Grid Backdrop */}
              <div 
                className="absolute inset-0 bg-[linear-gradient(to_right,#1f1a3a_1px,transparent_1px),linear-gradient(to_bottom,#1f1a3a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-[0.08]"
                style={{ maskImage: 'radial-gradient(ellipse 60% 50% at 50% 50%, #000 70%, transparent 100%)', WebkitMaskImage: 'radial-gradient(ellipse 60% 50% at 50% 50%, #000 70%, transparent 100%)' }}
              ></div>
            </div>

            {/* Layout Content */}
            <div className="relative z-10">
              <Navbar />
              <main>
                <Hero />
                <About />
                <Experience />
                <Skills />
                <Projects />
                <Certifications />
                <Contact />
              </main>
              <Footer />
              <ScrollToTop />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
