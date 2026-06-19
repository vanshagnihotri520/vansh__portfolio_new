'use client';

import React, { useState, useEffect } from 'react';
import { FileText, ArrowRight, Mail } from 'lucide-react';

interface HeroProps {
  onDownloadResume: () => void;
}

export default function Hero({ onDownloadResume }: HeroProps) {
  const [text, setText] = useState('');
  const [loopNum, setLoopNum] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const toRotate = [
    'Full Stack Developer',
    'BCA Student @ PSIT',
    'Software Engineer',
    'Creative Thinker',
  ];
  const [delta, setDelta] = useState(150);

  useEffect(() => {
    const ticker = setInterval(() => {
      tick();
    }, delta);

    return () => clearInterval(ticker);
  }, [text, isDeleting, delta]);

  const tick = () => {
    const i = loopNum % toRotate.length;
    const fullText = toRotate[i];
    const updatedText = isDeleting
      ? fullText.substring(0, text.length - 1)
      : fullText.substring(0, text.length + 1);

    setText(updatedText);

    if (isDeleting) {
      setDelta(75); // speed up deleting
    }

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setDelta(1500); // delay before deleting
    } else if (isDeleting && updatedText === '') {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
      setDelta(150);
    }
  };

  return (
    <section id="home" className="min-h-screen flex flex-col justify-center items-center relative px-6 md:px-12 py-24 overflow-hidden">
      {/* Decorative Gradient Overlays */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 md:w-96 md:h-96 bg-neon-cyan/10 rounded-full blur-[100px] animate-pulse-slow -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 md:w-96 md:h-96 bg-neon-purple/10 rounded-full blur-[100px] animate-pulse-slow -z-10" />

      {/* Main Content */}
      <div className="max-w-4xl text-center z-10 flex flex-col items-center">
        {/* Intro tag */}
        <div className="px-4 py-2 rounded-full border border-neon-cyan/20 bg-neon-cyan/5 text-neon-cyan text-sm font-semibold tracking-wider uppercase mb-6 animate-float">
          Welcome to my portfolio
        </div>

        {/* Name */}
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 text-white">
          Hi, I'm{' '}
          <span className="bg-gradient-to-r from-neon-cyan via-blue-400 to-neon-purple bg-clip-text text-transparent text-glow-cyan">
            Vansh Agnihotri
          </span>
        </h1>

        {/* Dynamic Typing Title */}
        <h2 className="text-2xl md:text-4xl font-semibold text-slate-300 min-h-[48px] md:min-h-[60px] flex items-center justify-center mb-6">
          <span>I'm a&nbsp;</span>
          <span className="text-neon-cyan border-r-2 border-neon-cyan typing-cursor pr-1">
            {text}
          </span>
        </h2>

        {/* Headline */}
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl leading-relaxed mb-10 font-medium">
          "Building Modern Web Experiences with Creativity, Performance, and Innovation"
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-12 w-full sm:w-auto">
          <button
            onClick={onDownloadResume}
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-neon-cyan to-neon-purple text-dark-bg font-extrabold text-base hover:scale-105 hover:shadow-[0_0_25px_rgba(0,255,255,0.5)] transition-all duration-300 group"
          >
            <FileText className="w-5 h-5 group-hover:rotate-6 transition-transform" />
            Download Resume
          </button>
          
          <a
            href="#projects"
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md text-white font-bold text-base hover:bg-white/10 hover:border-neon-cyan/30 hover:shadow-[0_0_20px_rgba(0,255,255,0.15)] transition-all duration-300 group"
          >
            View Projects
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Social Quick Links */}
        <div className="flex gap-6 items-center">
          <a
            href="https://github.com/vanshagnihotri520"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full border border-white/5 bg-slate-900/30 text-slate-400 hover:text-neon-cyan hover:border-neon-cyan/40 hover:shadow-[0_0_15px_rgba(0,255,255,0.2)] transition-all duration-300"
            aria-label="GitHub"
          >
            <svg className="w-6 h-6 animate-float" style={{ animationDelay: '0.5s' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
          </a>
          <a
            href="https://www.linkedin.com/in/vanshagnihotri-0474903a6"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full border border-white/5 bg-slate-900/30 text-slate-400 hover:text-neon-purple hover:border-neon-purple/40 hover:shadow-[0_0_15px_rgba(189,0,255,0.2)] transition-all duration-300"
            aria-label="LinkedIn"
          >
            <svg className="w-6 h-6 animate-float" style={{ animationDelay: '1s' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect width="4" height="12" x="2" y="9" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
          <a
            href="mailto:vanshagnihotri520@gmail.com"
            className="p-3 rounded-full border border-white/5 bg-slate-900/30 text-slate-400 hover:text-neon-cyan hover:border-neon-cyan/40 hover:shadow-[0_0_15px_rgba(0,255,255,0.2)] transition-all duration-300"
            aria-label="Email"
          >
            <Mail className="w-6 h-6" />
          </a>
        </div>
      </div>
    </section>
  );
}
