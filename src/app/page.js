'use client';

import { useState } from 'react';
import Loader from '@/components/Loader';
import CustomCursor from '@/components/CustomCursor';
import SmoothScroll from '@/components/SmoothScroll';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import TechStack from '@/components/TechStack';
import Projects from '@/components/Projects';
import Timeline from '@/components/Timeline';
import Credentials from '@/components/Credentials';
import Stats from '@/components/Stats';
import Services from '@/components/Services';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <Loader onComplete={() => setLoading(false)} />
      
      {!loading && (
        <>
          {/* Custom Dynamic Mouse Pointer */}
          <CustomCursor />
          
          {/* Smooth Scroll Orchestration */}
          <SmoothScroll>
            {/* Sticky Glass Navigation Bar */}
            <Navbar />
            
            {/* Portfolio Main Sections */}
            <main>
              {/* Fullscreen Hero Landing */}
              <Hero />
              
              {/* Profile Intro & Milestones Timeline */}
              <About />
              
              {/* Skill Matrix Grid (Tilt Cards) */}
              <Skills />
              
              {/* Infinite Logo Marquee */}
              <TechStack />
              
              {/* Selected Projects Grid */}
              <Projects />
              
              {/* Work & Academic Timelines */}
              <Timeline />
              
              {/* Certs & Achievements */}
              <Credentials />
              
              {/* LeetCode & GitHub Activity Grids */}
              <Stats />
              
              {/* Deliverable Services */}
              <Services />
              
              {/* Auto Sliding Client Testimonials */}
              <Testimonials />
              
              {/* Glassmorphic Contact Channel & Maps */}
              <Contact />
            </main>
            
            {/* Footer with Waves */}
            <Footer />
          </SmoothScroll>
        </>
      )}
    </>
  );
}
