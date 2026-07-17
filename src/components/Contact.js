'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiPhone, FiGithub, FiLinkedin, FiSend, FiCheckCircle } from 'react-icons/fi';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, sending, success

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('sending');
    // Simulate sending signal
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 6000);
    }, 2000);
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen py-24 flex items-center justify-center bg-[#050505] overflow-hidden"
    >
      {/* Background blobs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-[#8A2BE2]/5 blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-[#00E5FF]/5 blur-[160px] pointer-events-none" />
      <div className="absolute inset-0 grid-bg opacity-[0.05] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase font-mono tracking-widest text-primary mb-3"
          >
            10. Secure Channel
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold tracking-tight"
          >
            Contact <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-secondary">Connection</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            className="h-[3px] bg-gradient-to-r from-primary via-accent to-secondary mx-auto mt-4 rounded-full shadow-[0_0_8px_#00E5FF]"
          />
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">

          {/* Column A: Contact Form */}
          <div className="lg:col-span-7 flex">
            <div className="w-full p-8 md:p-10 rounded-2xl glassmorphism border border-white/5 relative overflow-hidden flex flex-col justify-center shadow-[0_4px_30px_rgba(0,0,0,0.5)]">

              <AnimatePresence mode="wait">
                {status !== 'success' ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-6"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-mono text-text-muted uppercase tracking-wider" htmlFor="name">Name</label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white font-sans text-sm focus:outline-none focus:border-primary/50 transition-colors"
                        placeholder="Enter your name"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-mono text-text-muted uppercase tracking-wider" htmlFor="email">Email Secure Address</label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white font-sans text-sm focus:outline-none focus:border-primary/50 transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-mono text-text-muted uppercase tracking-wider" htmlFor="message">Transmission Message</label>
                      <textarea
                        name="message"
                        id="message"
                        rows="5"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white font-sans text-sm focus:outline-none focus:border-primary/50 transition-colors resize-none"
                        placeholder="Enter your message details..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="mt-2 w-full py-4 rounded-lg bg-gradient-to-r from-primary via-accent to-secondary text-bg-dark font-bold text-sm tracking-wide flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(0,229,255,0.3)] hover:shadow-[0_0_30px_rgba(0,255,200,0.5)] hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 interactive-glow"
                    >
                      {status === 'sending' ? (
                        <>
                          <span className="w-4 h-4 border-2 border-bg-dark border-t-transparent rounded-full animate-spin" />
                          TRANSMITTING DATA...
                        </>
                      ) : (
                        <>
                          <FiSend />
                          TRANSMIT MESSAGE
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    className="flex flex-col items-center justify-center text-center py-12 gap-4"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="w-16 h-16 rounded-full glassmorphism flex justify-center items-center text-accent shadow-[0_0_20px_rgba(0,255,200,0.4)] mb-2">
                      <FiCheckCircle size={32} className="animate-pulse" />
                    </div>
                    <h3 className="text-2xl font-bold font-sans text-white">Signal Received</h3>
                    <p className="text-text-muted text-sm max-w-sm leading-relaxed">
                      Your transmission was routed successfully. I will decrypt and review your message within 24 hours.
                    </p>
                    <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden mt-2">
                      <motion.div
                        className="h-full bg-accent"
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 6 }}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

          {/* Column B: Maps and Contact Details */}
          <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
            {/* Custom Styled Map Panel */}
            <div className="p-1 rounded-2xl glassmorphism border border-white/5 relative overflow-hidden group flex-grow h-[260px] lg:h-auto shadow-[0_4px_30px_rgba(0,0,0,0.4)]">
              {/* Map container with inverted colors */}
              <iframe
                title="Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.2528082184!2d-74.11976373099039!3d40.69767006346743!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full rounded-2xl border-0"
                style={{
                  filter: 'invert(90%) hue-rotate(180deg) brightness(85%) contrast(90%) grayscale(40%)',
                  opacity: 0.8
                }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute top-4 left-4 px-3 py-1.5 rounded-lg glassmorphism border-white/10 text-xs font-mono font-bold tracking-wider text-white">
                LOC: SAN FRANCISCO, CA
              </div>
            </div>

            {/* Quick Links List */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href="mailto:kaushik@developer.com"
                className="p-5 rounded-xl glassmorphism border border-white/5 hover:border-primary/30 flex flex-col gap-2 group transition-all duration-300"
              >
                <FiMail size={18} className="text-primary group-hover:scale-110 transition-transform duration-300" />
                <span className="text-[10px] font-mono tracking-wider text-text-muted uppercase">EMAIL</span>
                <span className="text-xs font-semibold text-white truncate">kaushikrko005@gmail.com</span>
              </a>

              <a
                href="tel:+91 9841639866"
                className="p-5 rounded-xl glassmorphism border border-white/5 hover:border-primary/30 flex flex-col gap-2 group transition-all duration-300"
              >
                <FiPhone size={18} className="text-primary group-hover:scale-110 transition-transform duration-300" />
                <span className="text-[10px] font-mono tracking-wider text-text-muted uppercase">PHONE</span>
                <span className="text-xs font-semibold text-white truncate">+91 9841639866</span>
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-xl glassmorphism border border-white/5 hover:border-secondary/30 flex flex-col gap-2 group transition-all duration-300"
              >
                <FiLinkedin size={18} className="text-secondary group-hover:scale-110 transition-transform duration-300" />
                <span className="text-[10px] font-mono tracking-wider text-text-muted uppercase">LINKEDIN</span>
                <span className="text-xs font-semibold text-white truncate">linkedin.com/in/kaushik</span>
              </a>

              <a
                href="https://github.com/Kaushik-123-design"
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-xl glassmorphism border border-white/5 hover:border-accent/30 flex flex-col gap-2 group transition-all duration-300"
              >
                <FiGithub size={18} className="text-accent group-hover:scale-110 transition-transform duration-300" />
                <span className="text-[10px] font-mono tracking-wider text-text-muted uppercase">GITHUB</span>
                <span className="text-xs font-semibold text-white truncate">github.com/Kaushik-123-design</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
