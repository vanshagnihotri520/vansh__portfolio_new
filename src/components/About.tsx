'use client';

import React from 'react';
import { User, GraduationCap, MapPin, Mail, Phone, ExternalLink } from 'lucide-react';

export default function About() {
  const contactInfo = [
    { icon: <MapPin className="w-5 h-5 text-neon-cyan" />, label: 'Address', value: 'Kanpur, Uttar Pradesh, India' },
    { icon: <Mail className="w-5 h-5 text-neon-purple" />, label: 'Email', value: 'vanshagnihotri520@gmail.com', href: 'mailto:vanshagnihotri520@gmail.com' },
    { icon: <Phone className="w-5 h-5 text-neon-cyan" />, label: 'Phone', value: '+91 9569534925', href: 'tel:9569534925' },
    { icon: <GraduationCap className="w-5 h-5 text-neon-purple" />, label: 'College', value: 'PSIT College of Higher Education' },
  ];

  return (
    <section id="about" className="py-24 px-6 md:px-12 relative max-w-7xl mx-auto">
      {/* Background decoration */}
      <div className="absolute top-10 right-0 w-80 h-80 bg-neon-purple/5 rounded-full blur-[120px] -z-10" />

      {/* Heading */}
      <div className="text-center md:text-left mb-16">
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4 flex items-center justify-center md:justify-start gap-3">
          <User className="w-8 h-8 text-neon-cyan" />
          About Me
        </h2>
        <div className="h-[3px] w-20 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto md:mx-0 rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Summary & Objective */}
        <div className="lg:col-span-7 space-y-8">
          <div className="glass-panel p-8 rounded-2xl border border-white/5 space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-neon-cyan" />
              Professional Summary
            </h3>
            <p className="text-slate-300 leading-relaxed font-medium">
              Hello, I’m Vansh Agnihotri, a BCA student at PSIT College of Higher Education with a strong interest in Full Stack Development and Software Engineering. I enjoy building modern web applications that solve real-world problems and improve productivity.
            </p>
            <p className="text-slate-300 leading-relaxed font-medium">
              My focus is on creating clean user interfaces, responsive designs, and efficient backend systems that deliver smooth user experiences. I continuously improve my development skills by building projects and exploring new technologies.
            </p>
          </div>

          <div className="glass-panel p-8 rounded-2xl border border-white/5 space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-neon-purple" />
              Career Objective
            </h3>
            <p className="text-slate-300 leading-relaxed font-medium italic">
              "To secure an internship or entry-level software development role where I can apply my technical skills, improve my development expertise, and contribute to impactful digital solutions."
            </p>
          </div>
        </div>

        {/* Contact Info Card & Education */}
        <div className="lg:col-span-5 space-y-8">
          {/* Quick Contact Info */}
          <div className="glass-panel p-8 rounded-2xl border border-white/5 space-y-6">
            <h3 className="text-xl font-bold text-white">Contact Info</h3>
            <div className="space-y-4">
              {contactInfo.map((info, idx) => (
                <div key={idx} className="flex items-center gap-4 py-2 border-b border-white/5 last:border-0">
                  <div className="p-3 rounded-xl bg-slate-900/50 border border-white/5">
                    {info.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">{info.label}</p>
                    {info.href ? (
                      <a
                        href={info.href}
                        className="text-slate-200 font-semibold hover:text-neon-cyan transition-colors truncate block"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-slate-200 font-semibold truncate">{info.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education Timeline */}
          <div className="glass-panel p-8 rounded-2xl border border-white/5 space-y-6">
            <h3 className="text-xl font-bold text-white">Education</h3>
            <div className="relative border-l-2 border-neon-cyan/40 pl-6 ml-2 py-2 space-y-4">
              {/* Timeline marker */}
              <div className="absolute -left-[9px] top-4 w-4 h-4 rounded-full bg-neon-cyan border-4 border-dark-bg" />
              
              <div>
                <span className="px-3 py-1 rounded-full bg-neon-cyan/10 border border-neon-cyan/20 text-neon-cyan text-xs font-bold">
                  BCA Program
                </span>
                <h4 className="text-lg font-bold text-white mt-2">
                  PSIT College of Higher Education
                </h4>
                <p className="text-slate-300 font-semibold mt-1">
                  Bachelor of Computer Applications (BCA)
                </p>
                <p className="text-slate-400 text-sm font-medium mt-1">
                  Specialization: Computer Science
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
