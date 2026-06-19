'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Clear success message after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-12 relative max-w-7xl mx-auto">
      {/* Background decoration */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-neon-cyan/5 rounded-full blur-[120px] -z-10" />

      {/* Heading */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4 flex items-center justify-center gap-3">
          <Mail className="w-8 h-8 text-neon-cyan" />
          Get In Touch
        </h2>
        <div className="h-[3px] w-20 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto rounded-full" />
        <p className="text-slate-400 mt-4 max-w-md mx-auto font-medium">
          Have an opportunity, a question, or a project in mind? Reach out and I will reply as soon as possible!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        {/* Contact info grid */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="glass-panel p-8 rounded-2xl border border-white/5 space-y-6 flex-1">
            <h3 className="text-xl font-bold text-white mb-4">Contact Details</h3>
            
            <div className="space-y-6">
              {/* Email */}
              <div className="flex gap-4 items-start">
                <div className="p-3.5 rounded-xl bg-slate-900 border border-white/5 text-neon-cyan shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wide">Email</h4>
                  <a href="mailto:vanshagnihotri520@gmail.com" className="text-slate-200 font-bold hover:text-neon-cyan transition-colors">
                    vanshagnihotri520@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4 items-start">
                <div className="p-3.5 rounded-xl bg-slate-900 border border-white/5 text-neon-purple shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wide">Phone</h4>
                  <a href="tel:9569534925" className="text-slate-200 font-bold hover:text-neon-purple transition-colors">
                    +91 9569534925
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex gap-4 items-start">
                <div className="p-3.5 rounded-xl bg-slate-900 border border-white/5 text-neon-cyan shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wide">Location</h4>
                  <p className="text-slate-200 font-bold leading-relaxed">
                    H-607 Awas Vikas-1, VIP Line Keshavepuram, Kalyanpur, Kanpur, Uttar Pradesh, India
                  </p>
                </div>
              </div>

              {/* LinkedIn */}
              <div className="flex gap-4 items-start">
                <div className="p-3.5 rounded-xl bg-slate-900 border border-white/5 text-neon-purple shrink-0">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wide">LinkedIn</h4>
                  <a
                    href="https://www.linkedin.com/in/vanshagnihotri-0474903a6"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-200 font-bold hover:text-neon-purple transition-colors"
                  >
                    linkedin.com/in/vanshagnihotri-0474903a6
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Form Container */}
        <div className="lg:col-span-7">
          <div className="glass-panel p-8 rounded-2xl border border-white/5 h-full">
            <h3 className="text-xl font-bold text-white mb-6">Send Me a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-bold text-slate-400">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/60 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all"
                    placeholder="John Doe"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-bold text-slate-400">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/60 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-bold text-slate-400">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/60 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all"
                  placeholder="Internship opportunity / Freelance project"
                />
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-bold text-slate-400">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/60 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all resize-none"
                  placeholder="Write your message here..."
                />
              </div>

              {/* Success Notification */}
              {isSuccess && (
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 text-sm font-semibold">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>Your message was sent successfully! I will get back to you soon.</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full md:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-neon-cyan to-neon-purple text-dark-bg font-extrabold hover:scale-105 hover:shadow-[0_0_20px_rgba(0,255,255,0.4)] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:hover:scale-100"
              >
                {isSubmitting ? (
                  <span>Sending...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
