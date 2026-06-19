'use client';

import React, { useState } from 'react';
import { Briefcase, Layers, CheckCircle2, ExternalLink, X } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  features: string[];
  tech: string[];
  categories: string[];
  link?: string;
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 1,
      title: 'Multi-Currency Money Tracker',
      description: 'A smart finance tracking web app that helps users manage expenses and convert currencies in real-time.',
      features: ['Expense Tracking', 'Currency Conversion', 'Dashboard UI', 'Responsive Design'],
      tech: ['React', 'JavaScript', 'Tailwind CSS'],
      categories: ['React', 'JavaScript'],
    },
    {
      id: 2,
      title: 'Todo List Application',
      description: 'A modern task management application with local storage support and task status filters.',
      features: ['Add/Delete/Edit Tasks', 'Save Tasks in Browser (Local Storage)', 'Mobile Friendly UI', 'Dark Mode Interface'],
      tech: ['HTML', 'CSS', 'JavaScript'],
      categories: ['JavaScript', 'HTML/CSS'],
    },
    {
      id: 3,
      title: 'Gym Freaks — Transform Your Body',
      description: 'A fitness and gym landing page designed with modern animations, responsive layouts, and pricing packages.',
      features: ['Workout Sections', 'Trainer Details', 'Membership Plans', 'Smooth Scrolling'],
      tech: ['React', 'Tailwind CSS'],
      categories: ['React'],
    },
    {
      id: 4,
      title: 'Study Board',
      description: 'An educational productivity web app designed for students to organize tasks and notes.',
      features: ['Notes Management', 'Study Planner', 'Responsive Dashboard', 'Clean UI'],
      tech: ['JavaScript', 'React', 'Local Storage'],
      categories: ['React', 'JavaScript'],
    },
    {
      id: 5,
      title: 'Neon Quiz Scientific Calculator',
      description: 'A stylish neon-themed scientific calculator with double screen input and keyboard triggers.',
      features: ['Scientific Operations', 'Neon UI Design', 'Keyboard Support', 'Responsive Layout'],
      tech: ['HTML', 'CSS', 'JavaScript'],
      categories: ['JavaScript', 'HTML/CSS'],
    },
    {
      id: 6,
      title: 'Game Hub — Tic Tac Toe',
      description: 'A fun multiplayer Tic Tac Toe game with smooth slide-in indicators, animations, and score tracking.',
      features: ['Multiplayer Gameplay', 'Score Tracking', 'Responsive Design', 'Smooth Animations'],
      tech: ['JavaScript', 'CSS'],
      categories: ['JavaScript', 'HTML/CSS'],
    },
    {
      id: 7,
      title: 'Restaurant Website',
      description: 'A modern restaurant landing page with menu showcases, contact sections, and booking actions.',
      features: ['Food Menu', 'Contact Section', 'Responsive Design', 'Smooth Navigation'],
      tech: ['React', 'Tailwind CSS'],
      categories: ['React'],
    },
  ];

  const filters = ['All', 'React', 'JavaScript', 'HTML/CSS'];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.categories.includes(activeFilter));

  return (
    <section id="projects" className="py-24 px-6 md:px-12 relative max-w-7xl mx-auto">
      {/* Background decoration */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-neon-cyan/5 rounded-full blur-[120px] -z-10" />

      {/* Heading */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4 flex items-center justify-center gap-3">
          <Briefcase className="w-8 h-8 text-neon-cyan" />
          My Projects
        </h2>
        <div className="h-[3px] w-20 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto rounded-full" />
        <p className="text-slate-400 mt-4 max-w-md mx-auto font-medium">
          Hover over each card to explore features, or filter by category to see specific technologies.
        </p>
      </div>

      {/* Filters */}
      <div className="flex justify-center gap-3 md:gap-4 flex-wrap mb-12">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-5 py-2.5 rounded-full text-sm font-bold border transition-all duration-300 ${
              activeFilter === filter
                ? 'bg-gradient-to-r from-neon-cyan to-neon-purple text-dark-bg border-transparent shadow-[0_0_15px_rgba(0,255,255,0.3)]'
                : 'bg-white/5 text-slate-300 border-white/5 hover:border-neon-cyan/30 hover:text-white'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            onClick={() => setSelectedProject(project)}
            className="group glass-panel p-6 rounded-2xl border border-white/5 hover:border-neon-cyan/30 hover:shadow-[0_0_20px_rgba(0,255,255,0.1)] transition-all duration-500 cursor-pointer flex flex-col justify-between"
          >
            <div>
              {/* Folder Icon / Badges */}
              <div className="flex justify-between items-center mb-5">
                <Layers className="w-8 h-8 text-neon-cyan group-hover:text-neon-purple transition-colors duration-500" />
                <div className="flex gap-2">
                  {project.tech.slice(0, 2).map((t, idx) => (
                    <span key={idx} className="text-[10px] uppercase tracking-wider font-extrabold px-2.5 py-1 rounded-full bg-slate-900 border border-white/5 text-slate-400">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-neon-cyan transition-colors duration-300">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-slate-400 text-sm leading-relaxed mb-6 font-medium line-clamp-3">
                {project.description}
              </p>
            </div>

            {/* Read more footer */}
            <div className="pt-4 border-t border-white/5 flex justify-between items-center text-xs font-bold text-neon-cyan group-hover:text-white transition-colors">
              <span>View Features & Details</span>
              <ExternalLink className="w-4 h-4" />
            </div>
          </div>
        ))}
      </div>

      {/* Details Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-bg/80 backdrop-blur-md">
          <div className="relative w-full max-w-2xl glass-panel p-8 rounded-3xl border border-neon-cyan/20 animate-float" style={{ animationDuration: '6s' }}>
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-slate-900/50 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors border border-white/5"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Title */}
            <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-2 pr-10">
              {selectedProject.title}
            </h3>
            
            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              {selectedProject.tech.map((t, idx) => (
                <span key={idx} className="text-xs uppercase tracking-wider font-extrabold px-3 py-1 rounded-full bg-neon-cyan/5 border border-neon-cyan/20 text-neon-cyan">
                  {t}
                </span>
              ))}
            </div>

            {/* Description */}
            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Overview</h4>
                <p className="text-slate-200 leading-relaxed font-semibold">
                  {selectedProject.description}
                </p>
              </div>

              {/* Features List */}
              <div>
                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Key Features</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedProject.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-slate-300 font-medium text-sm">
                      <CheckCircle2 className="w-4 h-4 text-neon-purple shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Footer */}
            <div className="mt-8 pt-6 border-t border-white/5 flex justify-end">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-neon-cyan to-neon-purple text-dark-bg font-extrabold text-sm hover:scale-105 transition-transform"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
