'use client';

import React from 'react';
import ParticleBackground from '../components/ParticleBackground';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Achievements from '../components/Achievements';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home() {
  React.useEffect(() => {
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/service-worker.js')
        .then((reg) => console.log('Service Worker registered successfully:', reg.scope))
        .catch((err) => console.error('Service Worker registration failed:', err));
    }
  }, []);

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/vansh-agnihotri-resume.txt';
    link.download = 'Vansh_Agnihotri_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="relative min-h-screen bg-dark-bg text-slate-100 selection:bg-neon-cyan selection:text-dark-bg overflow-x-hidden grid-bg">
      {/* Dynamic Interactive Particle Field */}
      <ParticleBackground />

      {/* Floating Gradient Orbs */}
      <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-neon-cyan/5 rounded-full blur-[150px] pointer-events-none -z-10 animate-pulse-slow" />
      <div className="absolute top-[50%] right-[-10%] w-[500px] h-[500px] bg-neon-purple/5 rounded-full blur-[150px] pointer-events-none -z-10 animate-pulse-slow" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-[10%] left-[-5%] w-[400px] h-[400px] bg-neon-pink/5 rounded-full blur-[130px] pointer-events-none -z-10 animate-pulse-slow" style={{ animationDelay: '4s' }} />

      {/* Main Layout Navigation */}
      <Navbar onDownloadResume={handleDownloadResume} />

      {/* Section Content */}
      <main className="relative z-10">
        {/* Hero Section */}
        <Hero onDownloadResume={handleDownloadResume} />

        {/* Separator Divider Line */}
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        </div>

        {/* About & Education Section */}
        <About />

        {/* Separator Divider Line */}
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        </div>

        {/* Skills Section */}
        <Skills />

        {/* Separator Divider Line */}
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        </div>

        {/* Projects Showcase */}
        <Projects />

        {/* Separator Divider Line */}
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        </div>

        {/* Achievements & Certifications */}
        <Achievements />

        {/* Separator Divider Line */}
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        </div>

        {/* Contact Form Section */}
        <Contact />
      </main>

      {/* Footer & Back to Top */}
      <Footer />
    </div>
  );
}
