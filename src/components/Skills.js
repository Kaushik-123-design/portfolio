'use client';

import { motion } from 'framer-motion';
import { 
  SiPython, SiOpenjdk, SiJavascript, SiHtml5, SiCss, SiPostgresql,
  SiReact, SiFlask, SiDjango, SiGit, SiGithub, SiFigma, SiPostman 
} from 'react-icons/si';
import { TbBrandVscode } from 'react-icons/tb';

const skillCategories = [
  {
    title: 'Programming Languages',
    colorClass: 'from-[#00E5FF]/20 to-transparent',
    borderColor: 'group-hover:border-[#00E5FF]/50',
    shadowColor: 'rgba(0, 229, 255, 0.15)',
    skills: [
      { name: 'Python', level: 95, icon: SiPython, color: 'text-[#3776AB]' },
      { name: 'Java', level: 85, icon: SiOpenjdk, color: 'text-[#007396]' },
      { name: 'JavaScript', level: 90, icon: SiJavascript, color: 'text-[#F7DF1E]' },
      { name: 'HTML5', level: 95, icon: SiHtml5, color: 'text-[#E34F26]' },
      { name: 'CSS3', level: 90, icon: SiCss, color: 'text-[#1572B6]' },
      { name: 'SQL', level: 88, icon: SiPostgresql, color: 'text-[#4169E1]' },
    ]
  },
  {
    title: 'Frameworks & Libraries',
    colorClass: 'from-[#8A2BE2]/20 to-transparent',
    borderColor: 'group-hover:border-[#8A2BE2]/50',
    shadowColor: 'rgba(138, 43, 226, 0.15)',
    skills: [
      { name: 'React / Next.js', level: 90, icon: SiReact, color: 'text-[#61DAFB]' },
      { name: 'Django', level: 88, icon: SiDjango, color: 'text-[#092E20]' },
      { name: 'Flask', level: 80, icon: SiFlask, color: 'text-white' },
    ]
  },
  {
    title: 'Tools & Ecosystems',
    colorClass: 'from-[#00FFC8]/20 to-transparent',
    borderColor: 'group-hover:border-[#00FFC8]/50',
    shadowColor: 'rgba(0, 255, 200, 0.15)',
    skills: [
      { name: 'Git', level: 92, icon: SiGit, color: 'text-[#F05032]' },
      { name: 'GitHub', level: 95, icon: SiGithub, color: 'text-white' },
      { name: 'VS Code', level: 95, icon: TbBrandVscode, color: 'text-[#007ACC]' },
      { name: 'Figma', level: 80, icon: SiFigma, color: 'text-[#F24E1E]' },
      { name: 'Postman', level: 85, icon: SiPostman, color: 'text-[#FF6C37]' },
    ]
  }
];

function SkillCard({ skill, shadowColor, borderColor, colorClass }) {
  const Icon = skill.icon;

  // Performant Mousemove 3D Card Tilt Calculation
  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Max rotation 12deg
    const rotateX = ((centerY - y) / centerY) * 12;
    const rotateY = ((x - centerX) / centerX) * 12;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
  };

  const handleMouseLeave = (e) => {
    const card = e.currentTarget;
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`p-6 rounded-2xl glassmorphism border border-white/5 relative overflow-hidden group transition-all duration-300 ease-out select-none`}
      style={{ 
        transformStyle: 'preserve-3d',
        transition: 'transform 0.1s ease-out, border-color 0.3s, box-shadow 0.3s'
      }}
    >
      {/* Background Gradient Hover Light */}
      <div 
        className={`absolute inset-0 bg-gradient-to-br ${colorClass} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} 
      />

      {/* 3D Content Container */}
      <div style={{ transform: 'translateZ(30px)' }} className="relative z-10 flex flex-col gap-4">
        {/* Header (Icon + Name) */}
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg glassmorphism flex justify-center items-center">
            <Icon size={22} className={`${skill.color} group-hover:scale-110 transition-transform duration-300`} />
          </div>
          <div>
            <h4 className="font-bold text-sm md:text-base text-white">{skill.name}</h4>
            <span className="text-[10px] font-mono tracking-wider text-text-muted">{skill.level}% Proficiency</span>
          </div>
        </div>

        {/* Custom Progress Bar */}
        <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden border border-white/10 mt-1">
          <motion.div
            className="h-full bg-gradient-to-r from-primary to-accent"
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Visual Corner Highlights */}
      <div className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-white/10 group-hover:border-primary/50 transition-colors" />
      <div className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-white/10 group-hover:border-primary/50 transition-colors" />
    </div>
  );
}

export default function Skills() {
  return (
    <section 
      id="skills" 
      className="relative min-h-screen py-24 flex items-center justify-center bg-[#050505] overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0 grid-bg opacity-[0.08] pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full bg-primary/5 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] rounded-full bg-secondary/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        {/* Section Heading */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase font-mono tracking-widest text-secondary mb-3"
          >
            02. Tech Proficiency
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold tracking-tight"
          >
            Skills & <span className="bg-clip-text text-transparent bg-gradient-to-r from-secondary to-accent">Abilities</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            className="h-[3px] bg-gradient-to-r from-secondary to-accent mx-auto mt-4 rounded-full shadow-[0_0_8px_#8A2BE2]"
          />
        </div>

        {/* Categories Stack */}
        <div className="flex flex-col gap-16">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
            >
              {/* Category Header */}
              <h3 className="text-lg md:text-xl font-bold font-mono tracking-wide text-white border-l-2 border-primary pl-4 mb-8">
                {category.title}
              </h3>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {category.skills.map((skill) => (
                  <SkillCard 
                    key={skill.name} 
                    skill={skill}
                    shadowColor={category.shadowColor}
                    borderColor={category.borderColor}
                    colorClass={category.colorClass}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
