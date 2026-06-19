'use client';

import React from 'react';
import { Award, ShieldCheck, Trophy, Sparkles } from 'lucide-react';

export default function Achievements() {
  const items = [
    {
      icon: <Trophy className="w-6 h-6 text-neon-cyan" />,
      title: 'Full Stack Development Milestone',
      issuer: 'Self-Directed Projects & Code Labs',
      description: 'Successfully architected and launched 7 full-featured applications, integrating stateful React components, real-time trackers, responsive stylesheets, and local browser persistence.',
      date: '2025 - 2026',
    },
    {
      icon: <Award className="w-6 h-6 text-neon-purple" />,
      title: 'Academic Performance & Coding',
      issuer: 'PSIT College of Higher Education',
      description: 'Maintained strong performance in Bachelor of Computer Applications (BCA) course modules including Object-Oriented Programming, Database Management (SQL), Data Structures, and Software Engineering.',
      date: '2024 - Present',
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-neon-cyan" />,
      title: 'Responsive Web Design Mastery',
      issuer: 'Frontend Engineering Core',
      description: 'Validated mastery of fluid grid layouts, flexible media assets, CSS variables, and modern Tailwind configuration schemes across mobile, tablet, and desktop interfaces.',
      date: '2025',
    },
  ];

  return (
    <section id="achievements" className="py-24 px-6 md:px-12 relative max-w-7xl mx-auto">
      {/* Background decoration */}
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-neon-purple/5 rounded-full blur-[120px] -z-10" />

      {/* Heading */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4 flex items-center justify-center gap-3">
          <Sparkles className="w-8 h-8 text-neon-purple animate-pulse" />
          Achievements & Certifications
        </h2>
        <div className="h-[3px] w-20 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto rounded-full" />
        <p className="text-slate-400 mt-4 max-w-md mx-auto font-medium">
          Key achievements and technical milestones in my academic journey and professional development.
        </p>
      </div>

      {/* Timeline Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="glass-panel p-8 rounded-2xl border border-white/5 hover:border-neon-purple/30 hover:shadow-[0_0_20px_rgba(189,0,255,0.1)] transition-all duration-500 flex flex-col justify-between"
          >
            <div>
              {/* Icon Container */}
              <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5 w-fit mb-6">
                {item.icon}
              </div>

              {/* Title & Issuer */}
              <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
              <p className="text-sm font-semibold text-neon-cyan mb-4">{item.issuer}</p>

              {/* Description */}
              <p className="text-slate-400 text-sm leading-relaxed font-medium mb-6">
                {item.description}
              </p>
            </div>

            {/* Date Footer */}
            <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">
              {item.date}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
