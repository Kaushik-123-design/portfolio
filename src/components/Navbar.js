'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiGithub, FiLinkedin, FiLayers } from 'react-icons/fi';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#timeline' },
  { name: 'Stats', href: '#stats' },
  { name: 'Services', href: '#services' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Monitor scroll position for navbar transparency change
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ScrollSpy with Intersection Observer
  useEffect(() => {
    const observers = [];
    const elements = navLinks.map((link) => {
      const el = document.querySelector(link.href);
      return { id: link.href.substring(1), el };
    });

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -65% 0px', // Trigger active when section occupies middle screen
      threshold: 0,
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    elements.forEach((item) => {
      if (item.el) {
        observer.observe(item.el);
        observers.push({ el: item.el, observer });
      }
    });

    return () => {
      observers.forEach(({ el, observer }) => {
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(href.substring(1));
    }
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 w-full z-45 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#050505]/75 backdrop-blur-md border-b border-white/5 py-4 shadow-[0_4px_30px_rgba(0,0,0,0.5)]' 
          : 'bg-transparent py-6'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <a 
          href="#home" 
          onClick={(e) => handleLinkClick(e, '#home')}
          className="flex items-center gap-2 group font-sans text-xl md:text-2xl font-black uppercase tracking-wider text-white"
        >
          <span className="text-primary flex items-center relative">
            <FiLayers className="group-hover:rotate-180 transition-transform duration-500" />
            <span className="absolute inset-0 bg-primary/20 blur-md rounded-full scale-150 animate-pulse" />
          </span>
          Kaushik<span className="text-accent">.</span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-6 text-sm font-medium text-text-muted">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <li key={link.name} className="relative">
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`px-3 py-2 transition-colors duration-300 relative ${
                      isActive ? 'text-white font-bold' : 'hover:text-white'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.div
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary to-accent shadow-[0_0_8px_#00E5FF]"
                        layoutId="activeUnderline"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="h-5 w-[1px] bg-white/10 mx-2" />

          {/* Social Accents */}
          <div className="flex items-center gap-4">
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-text-muted hover:text-primary hover:scale-110 transition-all duration-300"
            >
              <FiGithub size={18} />
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-text-muted hover:text-secondary hover:scale-110 transition-all duration-300"
            >
              <FiLinkedin size={18} />
            </a>
          </div>
        </nav>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-white hover:text-primary transition-colors focus:outline-none relative z-50 p-2"
          aria-label="Toggle menu"
        >
          {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Glassmorphic Overlay Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-[#050505]/95 backdrop-blur-xl z-40 flex flex-col justify-center items-center lg:hidden"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.4, ease: 'easeInOut' }}
          >
            <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
            <ul className="flex flex-col gap-6 text-center text-xl font-medium tracking-wide">
              {navLinks.map((link, idx) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className={`relative px-4 py-2 block ${
                        isActive 
                          ? 'text-primary font-bold text-2xl border-b border-primary/20' 
                          : 'text-text-muted hover:text-white'
                      }`}
                    >
                      {link.name}
                    </a>
                  </motion.li>
                );
              })}
            </ul>

            <motion.div 
              className="flex gap-6 mt-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-3 rounded-full glassmorphism text-white hover:text-primary hover:border-primary/50 transition-colors"
              >
                <FiGithub size={20} />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-3 rounded-full glassmorphism text-white hover:text-secondary hover:border-secondary/50 transition-colors"
              >
                <FiLinkedin size={20} />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
