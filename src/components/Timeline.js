'use client';

import { motion } from 'framer-motion';
import { FiBriefcase, FiBookOpen } from 'react-icons/fi';

const experiences = [
  {
    role: 'Lead Python & Full Stack Engineer',
    company: 'Nexus Cybernetics',
    period: '2024 - Present',
    desc: 'Architecting distributed analytical microservices and high-throughput Python pipelines. Decreased database query latency by 45% and designed glassmorphism dashboard interfaces using React and Next.js.',
    tags: ['Python', 'Django', 'FastAPI', 'React', 'Docker', 'AWS']
  },
  {
    role: 'Full Stack Software Developer',
    company: 'Quantum Systems',
    period: '2023 - 2024',
    desc: 'Developed scalable microservice gateways and modern responsive web applications. Built auto-scaling pipelines and orchestrated CI/CD workflows utilizing GitHub Actions and Docker containers.',
    tags: ['Python', 'Flask', 'PostgreSQL', 'React', 'Git', 'GitHub']
  },
  {
    role: 'Software Engineering Intern',
    company: 'Stardust Tech',
    period: '2022 - 2023',
    desc: 'Assisted in refining Python scripts and automating database optimization. Designed reusable REST API endpoints and worked extensively on testing and diagnostics suites.',
    tags: ['Python', 'SQL', 'HTML5', 'CSS3', 'Postman']
  }
];

const education = [
  {
    degree: 'M.S. in Computer Science',
    school: 'Apex Technological University',
    period: '2022 - 2024',
    desc: 'Specialized in Advanced Artificial Intelligence, Distributed System Architectures, and Database Engineering. Published research on neural network latency optimizations.',
    tags: ['Machine Learning', 'Big Data', 'Distributed Systems']
  },
  {
    degree: 'B.S. in Computer Engineering',
    school: 'Horizon State University',
    period: '2018 - 2022',
    desc: 'Graduated with Honors. Co-founder of the Competitive Programming student chapter. Conducted extensive laboratory research in embedded system designs.',
    tags: ['Data Structures', 'Algorithms', 'OS Kernels', 'Java']
  }
];

export default function Timeline() {
  return (
    <section 
      id="timeline" 
      className="relative min-h-screen py-24 flex items-center justify-center bg-[#050505] overflow-hidden"
    >
      {/* Background radial overlays */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-secondary/5 blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 grid-bg opacity-[0.05] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase font-mono tracking-widest text-[#8A2BE2] mb-3"
          >
            05. Career Progression
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold tracking-tight"
          >
            Timeline & <span className="bg-clip-text text-transparent bg-gradient-to-r from-secondary to-accent">History</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            className="h-[3px] bg-gradient-to-r from-secondary to-accent mx-auto mt-4 rounded-full shadow-[0_0_8px_#8A2BE2]"
          />
        </div>

        {/* Timeline Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* Work Experience */}
          <div className="flex flex-col gap-10">
            <div className="flex items-center gap-4 border-b border-white/5 pb-4 mb-4">
              <div className="w-10 h-10 rounded-lg glassmorphism flex justify-center items-center text-primary shadow-[0_0_10px_rgba(0,229,255,0.2)]">
                <FiBriefcase size={20} />
              </div>
              <h3 className="text-xl md:text-2xl font-bold font-sans text-white">Work Experience</h3>
            </div>

            <div className="relative pl-6 border-l border-primary/20 flex flex-col gap-10">
              {experiences.map((exp, idx) => (
                <motion.div
                  key={exp.role}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.15 }}
                  className="relative p-6 rounded-2xl glassmorphism border border-white/5 group hover:border-primary/20 hover:shadow-[0_0_20px_rgba(0,229,255,0.05)] transition-all duration-300"
                >
                  {/* Timeline Glowing Node */}
                  <span className="absolute -left-[32px] top-6 w-3.5 h-3.5 rounded-full bg-[#050505] border border-primary flex justify-center items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary group-hover:scale-125 transition-transform" />
                  </span>

                  <span className="text-xs font-mono font-bold text-primary mb-2 block">{exp.period}</span>
                  <h4 className="text-lg font-bold text-white mb-1 group-hover:text-primary transition-colors">{exp.role}</h4>
                  <span className="text-sm font-semibold text-white/70 mb-4 block">{exp.company}</span>
                  <p className="text-text-muted text-sm leading-relaxed mb-4">{exp.desc}</p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span 
                        key={tag} 
                        className="px-2 py-0.5 rounded-full bg-white/5 border border-white/5 text-[9px] font-mono text-text-muted hover:text-white transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="flex flex-col gap-10">
            <div className="flex items-center gap-4 border-b border-white/5 pb-4 mb-4">
              <div className="w-10 h-10 rounded-lg glassmorphism flex justify-center items-center text-accent shadow-[0_0_10px_rgba(0,255,200,0.2)]">
                <FiBookOpen size={20} />
              </div>
              <h3 className="text-xl md:text-2xl font-bold font-sans text-white">Education History</h3>
            </div>

            <div className="relative pl-6 border-l border-accent/20 flex flex-col gap-10">
              {education.map((edu, idx) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.15 }}
                  className="relative p-6 rounded-2xl glassmorphism border border-white/5 group hover:border-accent/20 hover:shadow-[0_0_20px_rgba(0,255,200,0.05)] transition-all duration-300"
                >
                  {/* Timeline Glowing Node */}
                  <span className="absolute -left-[32px] top-6 w-3.5 h-3.5 rounded-full bg-[#050505] border border-accent flex justify-center items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent group-hover:scale-125 transition-transform" />
                  </span>

                  <span className="text-xs font-mono font-bold text-accent mb-2 block">{edu.period}</span>
                  <h4 className="text-lg font-bold text-white mb-1 group-hover:text-accent transition-colors">{edu.degree}</h4>
                  <span className="text-sm font-semibold text-white/70 mb-4 block">{edu.school}</span>
                  <p className="text-text-muted text-sm leading-relaxed mb-4">{edu.desc}</p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {edu.tags.map((tag) => (
                      <span 
                        key={tag} 
                        className="px-2 py-0.5 rounded-full bg-white/5 border border-white/5 text-[9px] font-mono text-text-muted hover:text-white transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
