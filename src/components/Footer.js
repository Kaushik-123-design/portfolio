'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUp, FiGithub, FiLinkedin, FiLayers } from 'react-icons/fi';

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="relative bg-[#050505] border-t border-white/5 pt-16 pb-12 overflow-hidden">
      {/* Self-contained CSS wave animations */}
      <style jsx global>{`
        @keyframes wave-move {
          0% {
            transform: translateX(0) translateZ(0) scaleY(1);
          }
          50% {
            transform: translateX(-25%) translateZ(0) scaleY(0.85);
          }
          100% {
            transform: translateX(-50%) translateZ(0) scaleY(1);
          }
        }
        .wave-path-1 {
          animation: wave-move 12s linear infinite;
        }
        .wave-path-2 {
          animation: wave-move 8s linear infinite;
        }
      `}</style>

      {/* Animated Wave Background at the top */}
      <div className="absolute top-0 left-0 w-[200%] h-12 overflow-hidden pointer-events-none opacity-[0.06] z-0 select-none">
        <svg
          className="w-full h-full text-primary fill-current"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            className="wave-path-1"
            d="M0,60 C150,90 350,30 500,60 C650,90 850,30 1000,60 C1150,90 1350,30 1500,60 C1650,90 1850,30 2000,60 L2000,120 L0,120 Z"
          />
        </svg>
      </div>

      <div className="absolute top-0 left-0 w-[200%] h-12 overflow-hidden pointer-events-none opacity-[0.03] z-0 select-none">
        <svg
          className="w-full h-full text-secondary fill-current"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            className="wave-path-2"
            d="M0,45 C150,15 350,75 500,45 C650,15 850,75 1000,45 C1150,15 1350,75 1500,45 C1650,15 1850,75 2000,45 L2000,120 L0,120 Z"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center gap-10">
        
        {/* Top footer deck */}
        <div className="w-full flex flex-col md:flex-row justify-between items-center gap-8 border-b border-white/5 pb-10">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group font-sans text-xl font-bold uppercase tracking-wider text-white">
            <FiLayers className="text-primary group-hover:rotate-180 transition-transform duration-500" />
            Kaushik<span className="text-accent">.</span>
          </a>

          {/* Copyright descriptor */}
          <p className="text-xs font-mono text-text-muted">
            &copy; {new Date().getFullYear()} KAUSHIK. ALL RIGHTS RESERVED. INJECTION PROTOCOLS ACTIVE.
          </p>

          {/* Social icons */}
          <div className="flex gap-6 items-center">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-primary transition-colors hover:scale-110 duration-300"
              aria-label="GitHub Profile"
            >
              <FiGithub size={18} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-secondary transition-colors hover:scale-110 duration-300"
              aria-label="LinkedIn Profile"
            >
              <FiLinkedin size={18} />
            </a>
          </div>
        </div>

        {/* Bottom deck: Scroll progress trigger */}
        <div className="flex flex-col items-center">
          <button
            onClick={scrollToTop}
            className="px-5 py-3 rounded-full glassmorphism text-xs font-mono font-bold tracking-wider text-white hover:text-primary border border-white/5 hover:border-primary/40 flex items-center gap-2.5 transition-all duration-300 cursor-pointer interactive-glow hover:shadow-[0_0_15px_rgba(0,229,255,0.2)]"
          >
            BACK TO TOP
            <FiArrowUp className="animate-bounce" />
          </button>
        </div>

      </div>

      {/* Floating Bottom-Right Back To Top Widget */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            key="scrollTopBtn"
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 p-4 rounded-full bg-gradient-to-r from-primary to-accent text-bg-dark font-bold shadow-[0_0_20px_rgba(0,229,255,0.45)] hover:shadow-[0_0_25px_rgba(0,255,200,0.6)] cursor-pointer z-40 hover:scale-105 active:scale-95 transition-all"
            initial={{ opacity: 0, scale: 0.5, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 50 }}
            aria-label="Scroll to top"
          >
            <FiArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
