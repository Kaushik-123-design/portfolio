'use client';

import { motion } from 'framer-motion';
import { FiGithub, FiStar, FiGitBranch, FiExternalLink, FiBarChart2 } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';

// Generate simulated contribution data (53 weeks * 7 days = 371 days)
const generateContributions = () => {
  const data = [];
  const levels = [0, 1, 2, 3, 4];
  for (let i = 0; i < 371; i++) {
    // Semi-random level weighted towards lower numbers
    const rand = Math.random();
    let level = 0;
    if (rand > 0.85) level = 4;
    else if (rand > 0.7) level = 3;
    else if (rand > 0.5) level = 2;
    else if (rand > 0.25) level = 1;
    data.push(level);
  }
  return data;
};

const contributions = generateContributions();

// Glowing colors based on intensity
const gitColors = {
  0: 'bg-[#121214]',
  1: 'bg-[#00E5FF]/20 shadow-[0_0_4px_rgba(0,229,255,0.1)]',
  2: 'bg-[#00E5FF]/40 shadow-[0_0_8px_rgba(0,229,255,0.2)]',
  3: 'bg-[#00E5FF]/70 shadow-[0_0_12px_rgba(0,229,255,0.4)]',
  4: 'bg-[#00FFC8] shadow-[0_0_16px_rgba(0,255,200,0.6)]'
};

const leetColors = {
  0: 'bg-[#121214]',
  1: 'bg-[#F28C28]/20 shadow-[0_0_4px_rgba(242,140,40,0.1)]',
  2: 'bg-[#F28C28]/40 shadow-[0_0_8px_rgba(242,140,40,0.2)]',
  3: 'bg-[#F28C28]/70 shadow-[0_0_12px_rgba(242,140,40,0.4)]',
  4: 'bg-[#FFA500] shadow-[0_0_16px_rgba(255,165,0,0.6)]'
};

const pinnedRepos = [
  {
    name: 'aetheria-core',
    desc: 'Core neural network inference optimizations and async FastAPI endpoints for local LLM routing.',
    lang: 'Python',
    langColor: 'bg-[#3776AB]',
    stars: 142,
    forks: 28
  },
  {
    name: 'hyperion-kv',
    desc: 'Distributed partitioned key-value cache engine utilizing gRPC replication consensus routines.',
    lang: 'Python',
    langColor: 'bg-[#3776AB]',
    stars: 85,
    forks: 12
  }
];

export default function Stats() {
  return (
    <section 
      id="stats" 
      className="relative min-h-screen py-24 flex items-center justify-center bg-[#050505] overflow-hidden"
    >
      {/* Background grids */}
      <div className="absolute inset-0 grid-bg opacity-[0.06] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        
        {/* Section Heading */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase font-mono tracking-widest text-primary mb-3"
          >
            07. Code Diagnostics
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold tracking-tight"
          >
            Activity & <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-secondary">Metrics</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            className="h-[3px] bg-gradient-to-r from-primary via-accent to-secondary mx-auto mt-4 rounded-full shadow-[0_0_8px_#00E5FF]"
          />
        </div>

        {/* Diagnostic Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Column 1: LeetCode Stats */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="p-6 rounded-2xl glassmorphism border border-white/5 flex flex-col gap-6 relative overflow-hidden group">
              <div className="flex justify-between items-center border-b border-white/5 pb-4">
                <span className="flex items-center gap-3 font-bold text-lg font-sans text-white">
                  <SiLeetcode className="text-[#FFA500]" />
                  LeetCode Analytics
                </span>
                <a 
                  href="https://leetcode.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-text-muted hover:text-[#FFA500] transition-colors"
                >
                  leetcode.com/kaushik
                </a>
              </div>

              {/* Progress Summary */}
              <div className="grid grid-cols-12 gap-4 items-center">
                {/* Circular indicator */}
                <div className="col-span-5 flex justify-center items-center relative">
                  <svg className="w-24 h-24 transform -rotate-90">
                    <circle cx="48" cy="48" r="40" stroke="rgba(255,255,255,0.05)" strokeWidth="6" fill="transparent" />
                    <motion.circle 
                      cx="48" 
                      cy="48" 
                      r="40" 
                      stroke="#FFA500" 
                      strokeWidth="6" 
                      fill="transparent" 
                      strokeDasharray={2 * Math.PI * 40}
                      initial={{ strokeDashoffset: 2 * Math.PI * 40 }}
                      whileInView={{ strokeDashoffset: (2 * Math.PI * 40) * (1 - 524 / 2800) }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5 }}
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="font-extrabold text-xl text-white">524</span>
                    <span className="text-[10px] text-text-muted font-mono uppercase">Solved</span>
                  </div>
                </div>

                {/* Difficulty Bars */}
                <div className="col-span-7 flex flex-col gap-3 font-sans">
                  {/* Easy */}
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-emerald-400 font-semibold">Easy</span>
                      <span className="text-white/80">180 <span className="text-white/40">/ 700</span></span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-emerald-400" 
                        initial={{ width: 0 }} 
                        whileInView={{ width: '25.7%' }} 
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                      />
                    </div>
                  </div>

                  {/* Medium */}
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#FFA500] font-semibold">Medium</span>
                      <span className="text-white/80">280 <span className="text-white/40">/ 1400</span></span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-[#FFA500]" 
                        initial={{ width: 0 }} 
                        whileInView={{ width: '20%' }} 
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                      />
                    </div>
                  </div>

                  {/* Hard */}
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-rose-500 font-semibold">Hard</span>
                      <span className="text-white/80">64 <span className="text-white/40">/ 700</span></span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-rose-500" 
                        initial={{ width: 0 }} 
                        whileInView={{ width: '9.1%' }} 
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Mini orange LeetCode activity graph */}
              <div className="flex flex-col gap-2 border-t border-white/5 pt-4">
                <span className="text-xs font-mono text-text-muted">WEEKLY COMPETITION INTENSITY</span>
                <div className="grid grid-cols-24 gap-1.5 mt-1">
                  {contributions.slice(0, 96).map((lvl, idx) => (
                    <div 
                      key={idx} 
                      className={`aspect-square w-full rounded-sm ${leetColors[lvl]} transition-all duration-300`} 
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: GitHub Graph & Pinned Repos */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* GitHub Heatmap Card */}
            <div className="p-6 rounded-2xl glassmorphism border border-white/5 flex flex-col gap-4 relative overflow-hidden">
              <div className="flex justify-between items-center border-b border-white/5 pb-4">
                <span className="flex items-center gap-3 font-bold text-lg font-sans text-white">
                  <FiGithub className="text-primary" />
                  GitHub Commits
                </span>
                <a 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-xs font-mono text-text-muted hover:text-primary transition-colors"
                >
                  github.com/kaushik
                </a>
              </div>

              {/* Grid band representation of 53 weeks */}
              <div className="overflow-x-auto select-none py-2">
                <div className="grid grid-flow-col grid-rows-7 gap-[3px] w-max">
                  {contributions.map((lvl, idx) => (
                    <div
                      key={idx}
                      className={`w-[9px] h-[9px] rounded-[1px] ${gitColors[lvl]} hover:scale-125 hover:border hover:border-white/20 transition-all duration-150`}
                      title={`Commit level: ${lvl}`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center text-[10px] font-mono text-text-muted border-t border-white/5 pt-3">
                <span>1,245 Commits in the last year</span>
                <div className="flex items-center gap-1">
                  <span>Less</span>
                  <div className="w-2.5 h-2.5 rounded-[1px] bg-[#121214]" />
                  <div className="w-2.5 h-2.5 rounded-[1px] bg-[#00E5FF]/20" />
                  <div className="w-2.5 h-2.5 rounded-[1px] bg-[#00E5FF]/40" />
                  <div className="w-2.5 h-2.5 rounded-[1px] bg-[#00E5FF]/70" />
                  <div className="w-2.5 h-2.5 rounded-[1px] bg-[#00FFC8]" />
                  <span>More</span>
                </div>
              </div>
            </div>

            {/* Pinned Repositories Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pinnedRepos.map((repo, idx) => (
                <motion.div
                  key={repo.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="p-5 rounded-xl glassmorphism border border-white/5 hover:border-primary/20 hover:shadow-[0_0_20px_rgba(0,229,255,0.04)] relative overflow-hidden group flex flex-col justify-between gap-5 transition-all duration-300"
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-center">
                      <span className="flex items-center gap-2 font-mono text-sm font-bold text-white group-hover:text-primary transition-colors">
                        <FiGithub size={14} className="text-text-muted" />
                        {repo.name}
                      </span>
                      <a 
                        href="https://github.com" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-text-muted hover:text-primary transition-colors"
                        aria-label="Repository link"
                      >
                        <FiExternalLink size={14} />
                      </a>
                    </div>
                    <p className="text-text-muted text-xs leading-relaxed">
                      {repo.desc}
                    </p>
                  </div>

                  <div className="flex items-center gap-5 text-xs font-mono text-white/50 border-t border-white/5 pt-3">
                    <div className="flex items-center gap-1.5">
                      <span className={`w-2.5 h-2.5 rounded-full ${repo.langColor}`} />
                      <span>{repo.lang}</span>
                    </div>
                    <div className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer">
                      <FiStar size={12} />
                      <span>{repo.stars}</span>
                    </div>
                    <div className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer">
                      <FiGitBranch size={12} />
                      <span>{repo.forks}</span>
                    </div>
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
