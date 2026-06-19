'use client';

import React from 'react';
import { Code2, Layout, Database, Wrench, Settings } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: <Layout className="w-6 h-6 text-neon-cyan" />,
      color: 'border-neon-cyan',
      shadow: 'shadow-[0_0_15px_rgba(0,255,255,0.15)]',
      skills: [
        { name: 'HTML5', level: 95 },
        { name: 'CSS3 / Tailwind CSS', level: 90 },
        { name: 'JavaScript (ES6+)', level: 85 },
        { name: 'React.js', level: 80 },
      ],
    },
    {
      title: 'Programming Languages',
      icon: <Code2 className="w-6 h-6 text-neon-purple" />,
      color: 'border-neon-purple',
      shadow: 'shadow-[0_0_15px_rgba(189,0,255,0.15)]',
      skills: [
        { name: 'C', level: 80 },
        { name: 'C++', level: 75 },
        { name: 'Python', level: 70 },
      ],
    },
    {
      title: 'Database & Systems',
      icon: <Database className="w-6 h-6 text-neon-cyan" />,
      color: 'border-neon-cyan',
      shadow: 'shadow-[0_0_15px_rgba(0,255,255,0.15)]',
      skills: [
        { name: 'SQL', level: 80 },
        { name: 'Relational Database Design', level: 75 },
      ],
    },
    {
      title: 'Tools & Concepts',
      icon: <Wrench className="w-6 h-6 text-neon-purple" />,
      color: 'border-neon-purple',
      shadow: 'shadow-[0_0_15px_rgba(189,0,255,0.15)]',
      skills: [
        { name: 'GitHub & Git Version Control', level: 85 },
        { name: 'VS Code Editor', level: 90 },
        { name: 'Progressive Web Apps (PWA)', level: 75 },
        { name: 'Responsive Web Design', level: 95 },
        { name: 'Browser Local Storage API', level: 80 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-24 px-6 md:px-12 relative max-w-7xl mx-auto">
      {/* Background decoration */}
      <div className="absolute top-1/3 left-0 w-72 h-72 bg-neon-cyan/5 rounded-full blur-[100px] -z-10" />

      {/* Heading */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4 flex items-center justify-center gap-3">
          <Settings className="w-8 h-8 text-neon-purple animate-spin-slow" style={{ animationDuration: '8s' }} />
          Technical Skills
        </h2>
        <div className="h-[3px] w-20 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto rounded-full" />
        <p className="text-slate-400 mt-4 max-w-md mx-auto font-medium">
          A showcase of programming languages, libraries, tools, and development concepts I specialize in.
        </p>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skillCategories.map((category, idx) => (
          <div
            key={idx}
            className={`glass-panel p-8 rounded-2xl border ${category.color} border-opacity-20 hover:border-opacity-60 transition-all duration-500`}
          >
            {/* Category Header */}
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5">
                {category.icon}
              </div>
              <h3 className="text-xl font-bold text-white">{category.title}</h3>
            </div>

            {/* Category Skills */}
            <div className="space-y-5">
              {category.skills.map((skill, sIdx) => (
                <div key={sIdx} className="space-y-2">
                  <div className="flex justify-between items-center text-sm font-semibold">
                    <span className="text-slate-300">{skill.name}</span>
                    <span className="text-slate-400">{skill.level}%</span>
                  </div>
                  
                  {/* Skill Meter */}
                  <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden border border-white/5">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${
                        idx % 2 === 0 ? 'from-neon-cyan to-blue-500' : 'from-neon-purple to-pink-500'
                      }`}
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
