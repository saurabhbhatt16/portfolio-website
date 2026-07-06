import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiMapPin, FiSend } from 'react-icons/fi';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const formRef = useRef();
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: '', // 'success' or 'error'
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value
    });
    // Clear status when typing
    if (status.type) setStatus({ type: '', message: '' });
  };

  const validateForm = () => {
    if (!form.name.trim()) return 'Name is required';
    if (!form.email.trim()) return 'Email is required';
    
    // Email regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) return 'Please enter a valid email address';
    
    if (!form.subject.trim()) return 'Subject is required';
    if (form.subject.trim().length < 3) return 'Subject must be at least 3 characters';
    
    if (!form.message.trim()) return 'Message is required';
    if (form.message.trim().length < 10) return 'Message must be at least 10 characters';
    
    return null;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const error = validateForm();
    if (error) {
      setStatus({ type: 'error', message: error });
      return;
    }

    setLoading(true);

    // Grab environment variables or use fallback placeholders
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_default';
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_default';
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'public_key_default';

    const templateParams = {
      from_name: form.name,
      to_name: 'Saurav Bhatt',
      from_email: form.email,
      subject: form.subject,
      message: form.message
    };

    emailjs
      .send(serviceId, templateId, templateParams, publicKey)
      .then(
        () => {
          setLoading(false);
          setStatus({
            type: 'success',
            message: 'Thank you! Your message has been sent successfully.'
          });
          setForm({
            name: '',
            email: '',
            subject: '',
            message: ''
          });
        },
        (error) => {
          setLoading(false);
          console.error(error);
          setStatus({
            type: 'error',
            message: 'A system error occurred. Please try emailing directly at saurabh.bhatt16.4.4@gmail.com'
          });
        }
      );
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-primary">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Headings */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-accentBlue">
            Get in touch
          </span>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-white mt-1 uppercase tracking-tight">
            Contact Me
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-accentPurple to-accentBlue mx-auto mt-4 rounded-full" />
        </div>

        {/* Contact Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left panel: Info Details (lg: 5cols) */}
          <motion.div 
            className="lg:col-span-5 flex flex-col justify-between"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <h3 className="font-heading font-bold text-2xl text-white">
                Let's discuss something great
              </h3>
              <p className="text-sm text-slate-400 mt-4 leading-relaxed max-w-md">
                I am always open to discussing new projects, backend optimization opportunities, database architecture, or developer internships. Drop me a message and I'll get back to you shortly!
              </p>

              {/* Info contacts stack */}
              <div className="mt-8 space-y-6">
                {[
                  { icon: <FiMail className="text-accentPurple text-xl" />, label: 'Email Me', val: 'saurabh.bhatt16.4.4@gmail.com', href: 'mailto:saurabh.bhatt16.4.4@gmail.com' },
                  { icon: <FiMapPin className="text-emerald-400 text-xl" />, label: 'Location', val: 'Dehradun, Uttarakhand, India', href: '#' }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/5 shadow-inner shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block">
                        {item.label}
                      </span>
                      {item.href !== '#' ? (
                        <a href={item.href} className="text-sm md:text-base font-semibold text-slate-200 hover:text-white transition-colors cursor-pointer">
                          {item.val}
                        </a>
                      ) : (
                        <span className="text-sm md:text-base font-semibold text-slate-200">
                          {item.val}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Subtle floating glow graphic card */}
            <div className="hidden lg:block relative p-6 rounded-2xl bg-gradient-to-tr from-accentPurple/10 to-accentBlue/10 border border-white/5 glow-purple mt-8 overflow-hidden">
              <div className="absolute top-0 right-0 h-16 w-16 bg-accentPurple/20 blur-xl"></div>
              <h4 className="font-heading font-bold text-sm text-white">MERN Stack Developer</h4>
              <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
                Check out my LeetCode or GitHub to review code structures, active repositories, and algorithmic problem-solving logs.
              </p>
            </div>
          </motion.div>

          {/* Right panel: Validated Form (lg: 7cols) */}
          <motion.div 
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
          >
            <form 
              ref={formRef} 
              onSubmit={handleSubmit}
              className="glass-card p-8 rounded-2xl flex flex-col gap-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-xs font-semibold text-slate-300 tracking-wider">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="bg-[#0e0c25] border border-white/5 rounded-lg px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-accentPurple transition-colors"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-xs font-semibold text-slate-300 tracking-wider">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="bg-[#0e0c25] border border-white/5 rounded-lg px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-accentPurple transition-colors"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="text-xs font-semibold text-slate-300 tracking-wider">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Internship opportunity / Collaboration"
                  className="bg-[#0e0c25] border border-white/5 rounded-lg px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-accentPurple transition-colors"
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-xs font-semibold text-slate-300 tracking-wider">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Hi Saurav, I would love to connect..."
                  className="bg-[#0e0c25] border border-white/5 rounded-lg px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-accentPurple transition-colors resize-none"
                />
              </div>

              {/* Alert Message Box */}
              <AnimatePresence>
                {status.message && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className={`p-3 rounded-lg text-xs md:text-sm border font-medium ${
                      status.type === 'success'
                        ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                        : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
                    }`}
                  >
                    {status.message}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Send Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full md:w-max px-6 py-3 rounded-lg bg-gradient-to-r from-accentPurple to-accentBlue text-white font-semibold text-sm hover:shadow-glow hover:brightness-110 flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <div className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin"></div>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <FiSend className="text-sm" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
