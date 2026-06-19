'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X, Download, Terminal } from 'lucide-react';

interface NavbarProps {
  onDownloadResume: () => void;
}

export default function Navbar({ onDownloadResume }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-dark-bg/85 backdrop-blur-md border-b border-white/5 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Brand */}
        <a href="#home" className="flex items-center gap-2 text-xl font-bold tracking-tight text-white group">
          <Terminal className="w-6 h-6 text-neon-cyan group-hover:rotate-12 transition-transform duration-300" />
          <span className="bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent group-hover:text-glow-cyan transition-all duration-300">
            Vansh.dev
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-slate-300 hover:text-neon-cyan font-medium transition-colors duration-300 relative group"
              >
                {link.name}
                <span className="absolute bottom-[-6px] left-0 w-0 h-[2px] bg-neon-cyan transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          <button
            onClick={onDownloadResume}
            className="flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple text-dark-bg font-bold text-sm hover:scale-105 hover:shadow-[0_0_15px_rgba(0,255,255,0.4)] transition-all duration-300"
          >
            <Download className="w-4 h-4" />
            Resume
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={onDownloadResume}
            className="p-2 rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple text-dark-bg hover:scale-105 transition-all duration-300"
            aria-label="Download Resume"
          >
            <Download className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white hover:text-neon-cyan transition-colors"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed top-[73px] left-0 w-full bg-dark-bg/95 border-b border-white/5 backdrop-blur-lg md:hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-screen opacity-100 py-6 visible' : 'max-h-0 opacity-0 overflow-hidden invisible'
        }`}
      >
        <div className="flex flex-col items-center gap-6 px-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-slate-300 hover:text-neon-cyan font-medium text-lg tracking-wide transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
