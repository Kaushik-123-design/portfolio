'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiMessageSquare } from 'react-icons/fi';

const reviews = [
  {
    name: 'Sarah Jenkins',
    role: 'Director of Product, Nexus Cybernetics',
    avatar: 'SJ',
    quote: "Kaushik's ability to bridge complex, high-throughput Python backends with sleek, modern interfaces is rare. He helped us overhaul our analytics engine, saving us countless latency hours.",
    color: 'border-primary/20 hover:border-primary/40'
  },
  {
    name: 'David Chen',
    role: 'Infrastructure Tech Lead, Quantum Labs',
    avatar: 'DC',
    quote: "The distributed caching pipeline Kaushik architected resolved our API throughput bottleneck within weeks. He handles code design, testing, and cloud deployment with absolute autonomy.",
    color: 'border-secondary/20 hover:border-secondary/40'
  },
  {
    name: 'Elena Rostova',
    role: 'Founder & CEO, Stardust Creative',
    avatar: 'ER',
    quote: "From initial Figma wireframes to final deployment, Kaushik exceeded expectations. His attention to detail in animations, responsiveness, and clean codebase is outstanding.",
    color: 'border-accent/20 hover:border-accent/40'
  }
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const handleNext = useCallback(() => {
    setIndex((prev) => (prev + 1) % reviews.length);
  }, []);

  const handlePrev = useCallback(() => {
    setIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  }, []);

  // Auto-play interval
  useEffect(() => {
    const timer = setInterval(handleNext, 6000);
    return () => clearInterval(timer);
  }, [handleNext]);

  return (
    <section 
      id="testimonials" 
      className="relative py-24 flex items-center justify-center bg-[#050505] overflow-hidden"
    >
      {/* Background spotlights */}
      <div className="absolute inset-0 grid-bg opacity-[0.04] pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-80 h-80 rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 w-full">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase font-mono tracking-widest text-secondary mb-3"
          >
            09. Industry Feedback
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-4xl font-extrabold tracking-tight"
          >
            Client <span className="bg-clip-text text-transparent bg-gradient-to-r from-secondary to-accent">Testimonials</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            className="h-[3px] bg-gradient-to-r from-secondary to-accent mx-auto mt-4 rounded-full shadow-[0_0_8px_#8A2BE2]"
          />
        </div>

        {/* Carousel Slide Area */}
        <div className="relative min-h-[300px] md:min-h-[260px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              className={`w-full p-8 md:p-12 rounded-2xl glassmorphism border ${reviews[index].color} flex flex-col gap-6 relative shadow-[0_4px_30px_rgba(0,0,0,0.5)]`}
            >
              {/* Quote bubble absolute icon */}
              <div className="absolute right-8 top-8 text-white/5 pointer-events-none select-none">
                <FiMessageSquare size={120} />
              </div>

              {/* Review Text */}
              <blockquote className="text-base md:text-lg italic text-white/90 leading-relaxed font-sans relative z-10">
                "{reviews[index].quote}"
              </blockquote>

              {/* Reviewer Meta */}
              <div className="flex items-center gap-4 border-t border-white/5 pt-5 relative z-10">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex justify-center items-center font-bold text-sm text-bg-dark shadow-[0_0_10px_rgba(0,229,255,0.4)]">
                  {reviews[index].avatar}
                </div>
                <div>
                  <cite className="not-italic font-bold font-sans text-sm md:text-base text-white block">
                    {reviews[index].name}
                  </cite>
                  <span className="text-xs text-text-muted mt-0.5 block">
                    {reviews[index].role}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Buttons and Indicators */}
        <div className="flex justify-between items-center mt-8 px-2">
          {/* Active indicator dots */}
          <div className="flex gap-2">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setIndex(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  index === idx 
                    ? 'bg-primary w-6 shadow-[0_0_8px_#00E5FF]' 
                    : 'bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Nav Controls */}
          <div className="flex gap-4">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full glassmorphism text-white hover:text-primary hover:border-primary/50 transition-all duration-300 interactive-glow"
              aria-label="Previous testimonial"
            >
              <FiChevronLeft size={16} />
            </button>
            <button
              onClick={handleNext}
              className="p-3 rounded-full glassmorphism text-white hover:text-primary hover:border-primary/50 transition-all duration-300 interactive-glow"
              aria-label="Next testimonial"
            >
              <FiChevronRight size={16} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
