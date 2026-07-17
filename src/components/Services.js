'use client';

import { motion } from 'framer-motion';
import { FiMonitor, FiCode, FiLayers, FiServer } from 'react-icons/fi';

const services = [
  {
    title: 'Web Development',
    desc: 'Crafting responsive, secure frontend web architectures utilizing Next.js, React, and Tailwind CSS. Implementing immersive animations using Framer Motion and GSAP.',
    icon: FiMonitor,
    glowColor: 'rgba(0, 229, 255, 0.15)',
    borderColor: 'group-hover:border-[#00E5FF]/40',
    iconColor: 'text-[#00E5FF]'
  },
  {
    title: 'Python Development',
    desc: 'Engineering scalable backend architectures, multi-threaded pipelines, data diagnostics engines, and machine learning model integrations.',
    icon: FiCode,
    glowColor: 'rgba(138, 43, 226, 0.15)',
    borderColor: 'group-hover:border-[#8A2BE2]/40',
    iconColor: 'text-[#8A2BE2]'
  },
  {
    title: 'UI Design & Prototyping',
    desc: 'Designing dark-themed, glassmorphic layout wireframes and aesthetic interactive models in Figma. Creating custom SVG assets and vector layouts.',
    icon: FiLayers,
    glowColor: 'rgba(0, 255, 200, 0.15)',
    borderColor: 'group-hover:border-[#00FFC8]/40',
    iconColor: 'text-[#00FFC8]'
  },
  {
    title: 'API Development',
    desc: 'Building modular RESTful and gRPC API endpoints with FastAPI and Django REST framework. Creating secure databases with PostgreSQL and Redis.',
    icon: FiServer,
    glowColor: 'rgba(0, 229, 255, 0.15)',
    borderColor: 'group-hover:border-[#00E5FF]/40',
    iconColor: 'text-[#00E5FF]'
  }
];

function ServiceCard({ service }) {
  const Icon = service.icon;

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Max 10 degrees tilt
    const rotateX = ((centerY - y) / centerY) * 10;
    const rotateY = ((x - centerX) / centerX) * 10;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = (e) => {
    const card = e.currentTarget;
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="p-8 rounded-2xl glassmorphism border border-white/5 relative overflow-hidden group select-none flex flex-col justify-between gap-6 transition-all duration-300 ease-out"
      style={{
        transformStyle: 'preserve-3d',
        boxShadow: '0 4px 30px rgba(0,0,0,0.4)',
        transition: 'transform 0.1s ease-out, border-color 0.3s, box-shadow 0.3s'
      }}
    >
      {/* Glow Hover background */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle 200px at center, ${service.glowColor}, transparent 80%)`
        }}
      />

      <div style={{ transform: 'translateZ(30px)' }} className="relative z-10 flex flex-col gap-5">
        {/* Glowing Icon Container */}
        <div className="w-12 h-12 rounded-xl glassmorphism flex justify-center items-center text-white relative transition-colors duration-300 group-hover:border-white/10 shadow-[0_4px_10px_rgba(0,0,0,0.3)]">
          <Icon size={24} className={`${service.iconColor} transition-transform duration-300 group-hover:scale-105`} />
        </div>

        {/* Title & Desc */}
        <div className="flex flex-col gap-2">
          <h3 className="text-xl font-bold font-sans text-white group-hover:text-primary transition-colors duration-300">
            {service.title}
          </h3>
          <p className="text-text-muted text-sm md:text-base leading-relaxed">
            {service.desc}
          </p>
        </div>
      </div>

      {/* Visual edge line */}
      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/5 group-hover:border-primary/20" />
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/5 group-hover:border-primary/20" />
    </div>
  );
}

export default function Services() {
  return (
    <section 
      id="services" 
      className="relative min-h-screen py-24 flex items-center justify-center bg-[#050505] overflow-hidden"
    >
      {/* Background gradients */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] rounded-full bg-[#00E5FF]/5 blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-[#8A2BE2]/5 blur-[160px] pointer-events-none" />
      <div className="absolute inset-0 grid-bg opacity-[0.05] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase font-mono tracking-widest text-accent mb-3"
          >
            08. Professional Services
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold tracking-tight"
          >
            What I <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent to-secondary">Deliver</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            className="h-[3px] bg-gradient-to-r from-accent to-secondary mx-auto mt-4 rounded-full shadow-[0_0_8px_#00FFC8]"
          />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {services.map((service) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
            >
              <ServiceCard service={service} />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
