'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import { FiArrowRight, FiDownload, FiMail, FiLinkedin, FiGithub } from 'react-icons/fi';

// Load Three.js 3D Sphere dynamically without SSR to avoid rendering errors
const Hero3D = dynamic(() => import('./Hero3D'), { ssr: false });

const words = [
  "Hi, I'm Kaushik",
  "Python Developer",
  "Full Stack Developer",
  "Problem Solver",
  "AI Enthusiast"
];

export default function Hero() {
  const [displayText, setDisplayText] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const canvasRef = useRef(null);

  // Typing Effect Logic
  useEffect(() => {
    let timer;
    const currentWord = words[wordIdx];
    const typingSpeed = isDeleting ? 30 : 75;

    const handleType = () => {
      if (!isDeleting) {
        setDisplayText((prev) => currentWord.substring(0, prev.length + 1));
        if (displayText === currentWord) {
          // Pause at full word
          timer = setTimeout(() => setIsDeleting(true), 1500);
        } else {
          timer = setTimeout(handleType, typingSpeed);
        }
      } else {
        setDisplayText((prev) => currentWord.substring(0, prev.length - 1));
        if (displayText === '') {
          setIsDeleting(false);
          setWordIdx((prev) => (prev + 1) % words.length);
        } else {
          timer = setTimeout(handleType, typingSpeed);
        }
      }
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, wordIdx]);

  // Starfield Particle Canvas Background Logic
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let animationId;
    let particles = [];
    const particleCount = 75;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5 + 0.5,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.4,
        color: i % 3 === 0 ? 'rgba(0, 229, 255, 0.4)' : i % 3 === 1 ? 'rgba(138, 43, 226, 0.4)' : 'rgba(0, 255, 200, 0.4)',
      });
    }

    // Animation Loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;

        // Bounce borders
        if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
        if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = p.radius * 4;
        ctx.shadowColor = p.color;
        ctx.fill();
      });

      // Connect near particles with lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 90) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(0, 229, 255, ${0.1 - distance / 900})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      ctx.shadowBlur = 0; // reset shadow
      animationId = requestAnimationFrame(animate);
    };
    
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  const scrollToSection = (id) => {
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background HTML5 Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />

      {/* Spotlights and Gradient Blobs */}
      <div className="absolute inset-0 spotlight z-0 pointer-events-none" />
      <div className="absolute inset-0 spotlight-purple z-0 pointer-events-none" />
      
      {/* Floating Aurora mesh */}
      <div className="absolute top-1/4 left-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full bg-primary/10 blur-[130px] animate-aurora pointer-events-none z-0" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full bg-secondary/10 blur-[130px] animate-aurora [animation-delay:4s] pointer-events-none z-0" />
      
      {/* Futuristic Moving Grid Overlay */}
      <div className="absolute inset-0 grid-bg opacity-[0.15] pointer-events-none z-0 animate-grid-move" />

      {/* Main Hero Container */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        
        {/* Left Side: Copywriting Content */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          
          {/* Welcome Tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glassmorphism border-primary/20 text-primary text-xs font-semibold tracking-wider uppercase mb-6 w-fit"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
            Welcome to the Future
          </motion.div>

          {/* Typing Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-tight select-text mb-4"
          >
            Engineering <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-secondary font-black">
              Digital Realities
            </span>
          </motion.h1>

          {/* Typing Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-12 md:h-16 flex items-center mb-6"
          >
            <span className="text-xl md:text-3xl text-white font-mono font-medium tracking-wide">
              {displayText}
              <span className="text-primary animate-pulse font-bold">|</span>
            </span>
          </motion.div>

          {/* Objective Statement */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-text-muted text-base md:text-lg max-w-xl leading-relaxed mb-10"
          >
            I build premium-grade web applications, optimize back-end system architectures, and create immersive interactive user experiences with futuristic aesthetics.
          </motion.p>

          {/* Call-to-Actions (CTAs) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-4 sm:gap-6 items-center"
          >
            <button
              onClick={() => scrollToSection('#projects')}
              className="px-6 py-3.5 rounded-lg bg-gradient-to-r from-primary to-accent text-bg-dark font-bold text-sm tracking-wide flex items-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(0,229,255,0.4)] hover:shadow-[0_0_30px_rgba(0,255,200,0.6)] hover:scale-[1.03] transition-all duration-300 interactive-glow"
            >
              View Projects
              <FiArrowRight size={16} />
            </button>
            
            <a
              href="/resume.pdf"
              download
              className="px-6 py-3.5 rounded-lg glassmorphism text-white border-white/10 hover:border-primary/40 font-semibold text-sm tracking-wide flex items-center gap-2 cursor-pointer hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(0,229,255,0.15)] transition-all duration-300 interactive-glow"
            >
              Download Resume
              <FiDownload size={16} />
            </a>

            <button
              onClick={() => scrollToSection('#contact')}
              className="p-3.5 rounded-lg glassmorphism text-white border-white/10 hover:border-secondary/40 hover:text-secondary cursor-pointer hover:scale-[1.03] transition-all duration-300 interactive-glow"
              aria-label="Contact me"
            >
              <FiMail size={18} />
            </button>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex gap-4 mt-12 items-center text-text-muted text-sm border-t border-white/5 pt-6 w-fit"
          >
            <span className="font-mono text-xs uppercase tracking-wider text-white/40 mr-2">FIND ME ON</span>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors hover:scale-115 duration-300"><FiGithub size={20} /></a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-colors hover:scale-115 duration-300"><FiLinkedin size={20} /></a>
          </motion.div>

        </div>

        {/* Right Side: Rotating 3D Sphere Canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
          className="lg:col-span-5 flex justify-center items-center h-full w-full"
        >
          <Hero3D />
        </motion.div>

      </div>

      {/* Animated Scroll Down Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer flex flex-col items-center gap-2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0], y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        onClick={() => scrollToSection('#about')}
      >
        <span className="text-[10px] tracking-widest text-text-muted font-mono uppercase">SCROLL</span>
        <div className="w-5 h-8 rounded-full border border-text-muted flex justify-center p-1">
          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
