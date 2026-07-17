'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const bootSequence = [
  'INITIALIZING QUANTUM CORE...',
  'LOADING PYTHON RUNTIME ENVIRONMENT...',
  'IMPORTING FRAMER MOTION & THREE.JS SHADERS...',
  'CONNECTING TO LEETCODE & GITHUB APIS...',
  'ENABLING GLASSMORPHIC CONTROLS...',
  'OPTIMIZING NEON ACCENTS...',
  'PORTFOLIO BOOT COMPLETED SUCCESSFULLY.'
];

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [currentLine, setCurrentLine] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Increment progress
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        // Random incremental speed
        const increment = Math.floor(Math.random() * 4) + 1;
        return Math.min(prev + increment, 100);
      });
    }, 35);

    return () => clearInterval(progressInterval);
  }, []);

  useEffect(() => {
    // Cycle lines based on progress thresholds
    const lineIndex = Math.min(
      Math.floor((progress / 100) * bootSequence.length),
      bootSequence.length - 1
    );
    setCurrentLine(lineIndex);

    if (progress === 100) {
      const timeout = setTimeout(() => {
        setVisible(false);
        if (onComplete) {
          setTimeout(onComplete, 600); // Allow fadeout animation to complete
        }
      }, 800);
      return () => clearTimeout(timeout);
    }
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 bg-[#050505] z-[99999] flex flex-col justify-center items-center px-4 font-mono select-none"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          {/* Animated Background Mesh */}
          <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-[120px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-secondary/10 blur-[120px] animate-pulse" />

          {/* Diagnostic Console Box */}
          <div className="w-full max-w-xl p-8 rounded-lg glassmorphism relative z-10 border border-primary/20 shadow-[0_0_50px_rgba(0,229,255,0.05)]">
            {/* Header */}
            <div className="flex justify-between items-center border-b border-primary/20 pb-3 mb-6 text-xs text-primary/70">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#00FFC8] animate-ping" />
                SYSTEM DIAGNOSTIC v2.0.7
              </span>
              <span>HOST: KAUSHIK.DEV</span>
            </div>

            {/* Scrolling boot lines */}
            <div className="h-28 overflow-hidden text-xs md:text-sm text-text-muted mb-8 flex flex-col justify-end gap-1.5">
              {bootSequence.slice(0, currentLine + 1).map((line, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={idx === currentLine ? 'text-[#00FFC8] font-bold' : 'opacity-40'}
                >
                  &gt; {line}
                </motion.div>
              ))}
            </div>

            {/* Percentage Indicator */}
            <div className="flex justify-between items-end mb-2">
              <span className="text-xs text-text-muted">SYSTEM BOOT PROGRESS</span>
              <span className="text-xl md:text-2xl font-bold font-sans text-primary shadow-[0_0_10px_rgba(0,229,255,0.5)]">
                {progress}%
              </span>
            </div>

            {/* Progress Bar Track */}
            <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden border border-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-primary via-secondary to-accent"
                style={{ width: `${progress}%` }}
                layoutId="progressBar"
              />
            </div>

            {/* Glowing Accent Corners */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
