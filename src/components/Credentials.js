'use client';

import { motion } from 'framer-motion';
import { FiAward, FiExternalLink, FiCompass, FiShield, FiTrendingUp } from 'react-icons/fi';
import { SiGooglecloud, SiPython, SiReact } from 'react-icons/si';

const certs = [
  {
    title: 'Professional Cloud Architect',
    issuer: 'Google Cloud (GCP)',
    date: '2025',
    icon: SiGooglecloud,
    color: 'text-[#4285F4]',
    link: 'https://credentials.com'
  },
  {
    title: 'Python Developer Certificate',
    issuer: 'Python Institute',
    date: '2024',
    icon: SiPython,
    color: 'text-[#3776AB]',
    link: 'https://credentials.com'
  },
  {
    title: 'Advanced React Architecture',
    issuer: 'Vercel Academy',
    date: '2024',
    icon: SiReact,
    color: 'text-[#61DAFB]',
    link: 'https://credentials.com'
  }
];

const achievements = [
  {
    title: 'LeetCode Top 5% Global Rank',
    desc: 'Maintained top tier rating in weekly contests and solved over 500 algorithmic challenges.',
    metric: '95th Percentile',
    icon: FiTrendingUp
  },
  {
    title: 'First Place Hackathon Winner',
    desc: 'Won the Nexus AI Hackathon by deploying a functional Python serverless microservice in 24 hours.',
    metric: '1st of 120 Teams',
    icon: FiCompass
  },
  {
    title: 'Open Source Contributor',
    desc: 'Merged 50+ pull requests into prominent Python tooling libraries and static analysis frameworks.',
    metric: '50+ Contributions',
    icon: FiShield
  }
];

export default function Credentials() {
  return (
    <section 
      id="credentials" 
      className="relative min-h-screen py-24 flex items-center justify-center bg-[#050505] overflow-hidden"
    >
      {/* Background neon dots grid */}
      <div className="absolute inset-0 grid-bg opacity-[0.06] pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 w-80 h-80 rounded-full bg-accent/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        
        {/* Section Heading */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase font-mono tracking-widest text-[#00FFC8] mb-3"
          >
            06. Badges & Milestones
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold tracking-tight"
          >
            Certificates & <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent to-primary">Honors</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            className="h-[3px] bg-gradient-to-r from-accent to-primary mx-auto mt-4 rounded-full shadow-[0_0_8px_#00FFC8]"
          />
        </div>

        {/* Dual Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Column A: Certifications */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            <h3 className="text-xl md:text-2xl font-bold font-sans text-white border-b border-white/5 pb-4 flex items-center gap-3">
              <FiAward className="text-accent" />
              Professional Certifications
            </h3>

            <div className="flex flex-col gap-5">
              {certs.map((cert, idx) => {
                const Icon = cert.icon;
                return (
                  <motion.div
                    key={cert.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.15 }}
                    className="p-5 rounded-xl glassmorphism border border-white/5 flex justify-between items-center gap-6 group hover:border-accent/30 hover:shadow-[0_0_20px_rgba(0,255,200,0.05)] transition-all duration-300"
                  >
                    <div className="flex items-center gap-4">
                      {/* Badge Icon */}
                      <div className="w-12 h-12 rounded-lg glassmorphism flex justify-center items-center relative group-hover:scale-105 transition-transform duration-300">
                        <Icon size={22} className={`${cert.color}`} />
                      </div>
                      
                      <div>
                        <h4 className="font-bold text-sm md:text-base text-white group-hover:text-accent transition-colors duration-300">
                          {cert.title}
                        </h4>
                        <span className="text-xs text-text-muted mt-1 block">
                          {cert.issuer} • Issued {cert.date}
                        </span>
                      </div>
                    </div>

                    {/* Verify Link */}
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-full bg-white/5 border border-white/5 text-text-muted hover:text-accent hover:border-accent/40 transition-colors"
                      aria-label="Verify Certificate"
                    >
                      <FiExternalLink size={16} />
                    </a>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Column B: Achievements */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            <h3 className="text-xl md:text-2xl font-bold font-sans text-white border-b border-white/5 pb-4 flex items-center gap-3">
              <FiAward className="text-primary" />
              Key Achievements
            </h3>

            <div className="flex flex-col gap-6">
              {achievements.map((ach, idx) => {
                const Icon = ach.icon;
                return (
                  <motion.div
                    key={ach.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: idx * 0.15 }}
                    className="p-6 rounded-xl glassmorphism border border-white/5 relative overflow-hidden group hover:border-primary/20 hover:shadow-[0_0_20px_rgba(0,229,255,0.05)] transition-all duration-300"
                  >
                    <div className="flex justify-between items-start gap-4 mb-3">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded bg-primary/10 text-primary">
                          <Icon size={18} />
                        </div>
                        <h4 className="font-bold text-sm md:text-base text-white group-hover:text-primary transition-colors">
                          {ach.title}
                        </h4>
                      </div>
                      
                      {/* Metric Tag */}
                      <span className="px-2.5 py-0.5 rounded bg-primary/15 text-primary text-[10px] font-mono font-bold tracking-wider uppercase border border-primary/20 shadow-[0_0_8px_rgba(0,229,255,0.2)]">
                        {ach.metric}
                      </span>
                    </div>
                    
                    <p className="text-text-muted text-xs md:text-sm leading-relaxed pl-1">
                      {ach.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
