'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const projects = [
  {
    title: 'Aetheria AI Portal',
    desc: 'An AI-powered predictive programming dashboard and auto-complete agent leveraging local LLM endpoints for contextual code analysis.',
    image: '/project_aetheria.png',
    tags: ['Python', 'PyTorch', 'FastAPI', 'React', 'Docker'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    color: 'from-[#00E5FF] to-[#8A2BE2]'
  },
  {
    title: 'Hyperion Distributed DB',
    desc: 'A high-throughput, partitioned key-value datastore featuring auto-replication, consensus nodes, and a sleek diagnostic metrics client.',
    image: '/project_hyperion.png',
    tags: ['Python', 'Flask', 'Redis', 'gRPC', 'Kubernetes'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    color: 'from-[#8A2BE2] to-[#00FFC8]'
  },
  {
    title: 'Nebula Analytics Canvas',
    desc: 'A premium financial visualization dashboard utilizing Three.js wireframes, custom shaders, and GSAP timelines for hardware-accelerated charting.',
    image: '/project_nebula.png',
    tags: ['Next.js', 'Three.js', 'GSAP', 'Tailwind CSS', 'Framer Motion'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    color: 'from-[#00FFC8] to-[#00E5FF]'
  }
];

export default function Projects() {
  return (
    <section 
      id="projects" 
      className="relative min-h-screen py-24 flex items-center justify-center bg-[#050505] overflow-hidden"
    >
      {/* Background styling */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full bg-[#8A2BE2]/5 blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-[#00E5FF]/5 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase font-mono tracking-widest text-primary mb-3"
          >
            04. Selected Works
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold tracking-tight"
          >
            Featured <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-secondary">Projects</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            className="h-[3px] bg-gradient-to-r from-primary via-accent to-secondary mx-auto mt-4 rounded-full shadow-[0_0_8px_#00FFC8]"
          />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: idx * 0.15, ease: 'easeOut' }}
              className="flex flex-col rounded-2xl glassmorphism border border-white/5 relative overflow-hidden group transition-all duration-300 hover:border-white/10 hover:shadow-[0_10px_40px_rgba(0,229,255,0.08)] cursor-pointer"
            >
              {/* Animated Top Border Line */}
              <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${project.color} z-20`} />

              {/* Card Image and Overlay */}
              <div className="relative w-full h-[200px] overflow-hidden bg-black/40">
                {/* Visual Glow Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent z-10 opacity-70" />
                
                {/* Scale Image on hover */}
                <div className="w-full h-full relative transition-transform duration-500 group-hover:scale-105">
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill 
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-center opacity-85 group-hover:opacity-100 transition-opacity duration-500"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Content Panel */}
              <div className="p-6 md:p-8 flex flex-col flex-grow justify-between gap-6 relative z-10 bg-[#050505]/40 backdrop-blur-sm">
                
                {/* Title + Desc */}
                <div className="flex flex-col gap-3">
                  <h3 className="text-xl font-bold font-sans text-white group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-text-muted text-sm leading-relaxed font-sans">
                    {project.desc}
                  </p>
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/5 text-[10px] font-mono text-text-muted hover:text-white hover:border-white/10 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 border-t border-white/5 pt-5 mt-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-4 py-2.5 rounded-lg glassmorphism text-xs font-semibold text-white/90 hover:text-white border-white/5 hover:border-primary/40 flex items-center justify-center gap-2 hover:scale-[1.02] hover:shadow-[0_0_15px_rgba(0,229,255,0.1)] transition-all duration-300 interactive-glow"
                  >
                    <FiGithub size={14} />
                    GitHub
                  </a>
                  
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex-1 px-4 py-2.5 rounded-lg bg-gradient-to-r ${project.color} text-bg-dark font-bold text-xs flex items-center justify-center gap-2 hover:scale-[1.02] shadow-[0_0_15px_rgba(0,229,255,0.25)] hover:shadow-[0_0_20px_rgba(0,255,200,0.4)] transition-all duration-300 interactive-glow`}
                  >
                    <FiExternalLink size={14} />
                    Live Demo
                  </a>
                </div>

              </div>

              {/* Glowing Corner Accents */}
              <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/5 group-hover:border-primary/30 transition-colors" />
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/5 group-hover:border-primary/30 transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
