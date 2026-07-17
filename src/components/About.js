'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiTrendingUp, FiAward, FiCode, FiBriefcase } from 'react-icons/fi';

const stats = [
  { name: 'LeetCode Solved', value: 500, suffix: '+', icon: FiCode, color: 'text-primary' },
  { name: 'Projects Completed', value: 15, suffix: '+', icon: FiBriefcase, color: 'text-accent' },
  { name: 'Certifications', value: 10, suffix: '+', icon: FiAward, color: 'text-secondary' },
  { name: 'Tech Learned', value: 20, suffix: '+', icon: FiTrendingUp, color: 'text-primary' },
];

const personalTimeline = [
  { year: '2023', title: 'Explored Deep Learning & AI', desc: 'Researched NLP models and neural network implementations.' },
  { year: '2024', title: 'Full Stack Engineering Specialization', desc: 'Built multi-tier scalable applications with Django, React, and Python.' },
  { year: '2025', title: 'Creative Web and 3D UI Designs', desc: 'Blended advanced layout structures with interactive Three.js renderers.' },
];

function CountUp({ value, suffix, duration = 2 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!isInView) return;
    
    let start = 0;
    const end = value;
    if (start === end) return;

    let totalMiliseconds = duration * 1000;
    let incrementTime = Math.max(Math.floor(totalMiliseconds / end), 20);
    
    let timer = setInterval(() => {
      start += Math.ceil(end / 40); // larger step for fast animation
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="font-sans font-extrabold text-3xl sm:text-4xl md:text-5xl">
      {count}{suffix}
    </span>
  );
}

export default function About() {
  const containerRef = useRef(null);
  const isContainerInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section 
      id="about" 
      ref={containerRef}
      className="relative min-h-screen py-24 flex items-center justify-center bg-[#050505] overflow-hidden"
    >
      {/* Background glow overlay */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-secondary/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        {/* Title */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase font-mono tracking-widest text-primary mb-3"
          >
            01. Background & Metrics
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold tracking-tight"
          >
            About <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Me</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            className="h-[3px] bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full shadow-[0_0_8px_#00E5FF]"
          />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Intro & Bio */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 rounded-2xl glassmorphism border-white/5 relative overflow-hidden group shadow-[0_4px_30px_rgba(0,0,0,0.3)]"
            >
              {/* Card glowing spotlight effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <h3 className="text-xl md:text-2xl font-bold mb-4 font-sans text-white">
                Fusing Art and Logic to Architect Codebases
              </h3>
              <p className="text-text-muted leading-relaxed mb-6 font-sans text-sm md:text-base">
                I am a Python Developer and Full Stack Engineer focused on crafting premium web platforms. I engineer reliable APIs, configure cloud systems, and write modular frontend interfaces with rich typography and glowing aesthetic details.
              </p>
              <p className="text-text-muted leading-relaxed font-sans text-sm md:text-base">
                My objective is to build clean, fast, and scalable architectures that deliver meaningful user value while keeping code structures highly accessible and optimized.
              </p>

              {/* Glowing Corner Accents */}
              <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-primary/30" />
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-primary/30" />
            </motion.div>

            {/* Mini Milestone Timeline */}
            <div className="flex flex-col gap-6 pl-4 border-l border-white/10 relative">
              {personalTimeline.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative pl-6 flex flex-col gap-1"
                >
                  {/* Glowing Node Dot */}
                  <span className="absolute -left-[22px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#050505] border border-primary flex justify-center items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
                  </span>
                  
                  <span className="font-mono text-xs font-bold text-primary">{item.year}</span>
                  <h4 className="text-sm md:text-base font-bold text-white">{item.title}</h4>
                  <p className="text-text-muted text-xs md:text-sm">{item.desc}</p>
                </motion.div>
              ))}
            </div>

          </div>

          {/* Right Column: Glowing Counters Grid */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4 md:gap-6">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="p-6 md:p-8 rounded-2xl glassmorphism-card text-center flex flex-col justify-center items-center relative overflow-hidden group"
                >
                  {/* Micro gradient shine animation on hover */}
                  <div className="absolute top-0 -left-full w-1/2 h-full bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 group-hover:left-200% transition-all duration-1000" />
                  
                  {/* Glowing logo shadow */}
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-full glassmorphism flex justify-center items-center mb-4 text-white relative transition-colors duration-300 group-hover:border-primary/50 group-hover:shadow-[0_0_15px_rgba(0,229,255,0.2)]">
                    <Icon size={24} className={`${stat.color} transition-transform duration-500 group-hover:scale-110`} />
                  </div>
                  
                  {/* Number Count */}
                  <div className="text-white select-none">
                    <CountUp value={stat.value} suffix={stat.suffix} />
                  </div>
                  
                  {/* Stat Label */}
                  <span className="text-xs md:text-sm font-mono uppercase tracking-wider text-text-muted mt-2 block">
                    {stat.name}
                  </span>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
