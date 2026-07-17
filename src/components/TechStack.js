'use client';

import { motion } from 'framer-motion';
import { 
  SiPython, SiReact, SiDjango, SiPostgresql, SiGit, 
  SiNextdotjs, SiDocker, SiFigma, SiGooglecloud 
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa';

const techs = [
  { name: 'Python', icon: SiPython, color: '#3776AB', glow: 'rgba(55, 118, 171, 0.4)' },
  { name: 'React', icon: SiReact, color: '#61DAFB', glow: 'rgba(97, 218, 251, 0.4)' },
  { name: 'Next.js', icon: SiNextdotjs, color: '#FFFFFF', glow: 'rgba(255, 255, 255, 0.4)' },
  { name: 'Django', icon: SiDjango, color: '#092E20', glow: 'rgba(9, 46, 32, 0.4)' },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1', glow: 'rgba(65, 105, 225, 0.4)' },
  { name: 'Git', icon: SiGit, color: '#F05032', glow: 'rgba(240, 80, 50, 0.4)' },
  { name: 'Docker', icon: SiDocker, color: '#2496ED', glow: 'rgba(36, 150, 237, 0.4)' },
  { name: 'Figma', icon: SiFigma, color: '#F24E1E', glow: 'rgba(242, 78, 30, 0.4)' },
  { name: 'AWS', icon: FaAws, color: '#FF9900', glow: 'rgba(255, 153, 0, 0.4)' },
  { name: 'Google Cloud', icon: SiGooglecloud, color: '#4285F4', glow: 'rgba(66, 133, 244, 0.4)' },
];

export default function TechStack() {
  // Duplicate array for seamless infinite scrolling loop
  const marqueeItems = [...techs, ...techs, ...techs];

  return (
    <section 
      id="tech-stack" 
      className="relative py-20 bg-[#050505] overflow-hidden border-y border-white/5"
    >
      {/* Self-contained CSS styles for smooth infinite marquee animation */}
      <style jsx global>{`
        @keyframes marquee-scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.3333%);
          }
        }
        .marquee-container {
          display: flex;
          width: max-content;
          animation: marquee-scroll 25s linear infinite;
        }
        .marquee-container:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Grid overlay background */}
      <div className="absolute inset-0 grid-bg opacity-[0.05] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full mb-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs uppercase font-mono tracking-widest text-accent mb-2"
        >
          03. Ecosystem Core
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-2xl md:text-4xl font-extrabold tracking-tight"
        >
          Technologies I <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent to-primary">Build With</span>
        </motion.h2>
      </div>

      {/* Marquee Wrapper */}
      <div className="relative w-full flex items-center overflow-hidden py-4 select-none">
        
        {/* Left side fading mask */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-[#050505] to-transparent z-20 pointer-events-none" />
        
        {/* Right side fading mask */}
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-[#050505] to-transparent z-20 pointer-events-none" />

        {/* Moving logos band */}
        <div className="marquee-container gap-6">
          {marqueeItems.map((tech, idx) => {
            const Icon = tech.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-3 px-6 py-4 rounded-xl glassmorphism border border-white/5 hover:border-white/10 transition-colors duration-300 group cursor-pointer"
                style={{
                  boxShadow: `0 4px 30px rgba(0, 0, 0, 0.4)`,
                }}
              >
                <div 
                  className="w-10 h-10 rounded-lg flex justify-center items-center relative transition-transform duration-300 group-hover:scale-105"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  }}
                >
                  {/* Glowing background behind icon on hover */}
                  <div 
                    className="absolute inset-0 rounded-lg filter blur-md opacity-0 group-hover:opacity-60 transition-opacity duration-300"
                    style={{ backgroundColor: tech.color }}
                  />
                  <Icon 
                    size={20} 
                    className="relative z-10 transition-colors duration-300" 
                    style={{ color: tech.color }} 
                  />
                </div>
                <span className="text-sm font-semibold tracking-wide text-white/80 group-hover:text-white transition-colors">
                  {tech.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
