import React from 'react';
import { ArrowUp, Sparkles, Heart, ShieldCheck } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#0B0B0E] pt-16 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-champagne/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start justify-between">
          
          {/* Brand & Monogram (Col 6) */}
          <div className="md:col-span-6 flex flex-col items-start text-left">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#252530] to-[#121217] border border-champagne/40 flex items-center justify-center shadow-md">
                <span className="font-serif font-bold text-champagne text-base">
                  {personalInfo.monogram}
                </span>
              </div>
              <div>
                <span className="font-serif text-lg font-bold text-editorial-white block">
                  {personalInfo.name}
                </span>
                <span className="text-xs text-editorial-muted">
                  {personalInfo.title}
                </span>
              </div>
            </div>
            <p className="text-xs text-editorial-muted max-w-md font-light leading-relaxed">
              Synthesizing market intelligence, statistical modeling, and brand leadership to unlock enterprise growth in dynamic environments.
            </p>
          </div>

          {/* Quick Links (Col 3) */}
          <div className="md:col-span-3 text-left">
            <span className="text-xs font-semibold uppercase tracking-widest text-champagne block mb-4">
              Directory
            </span>
            <ul className="space-y-2 text-xs text-editorial-muted">
              <li>
                <a href="#about" className="hover:text-champagne transition-colors">Strategic Philosophy</a>
              </li>
              <li>
                <a href="#research" className="hover:text-champagne transition-colors">Research & Verified Credentials</a>
              </li>
              <li>
                <a href="#skills" className="hover:text-champagne transition-colors">Tri-Pillar Skills Matrix</a>
              </li>
              <li>
                <a href="#timeline" className="hover:text-champagne transition-colors">Academic & Career Timeline</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-champagne transition-colors">Initiate Contact</a>
              </li>
            </ul>
          </div>

          {/* Back to Top & Institutional Note (Col 3) */}
          <div className="md:col-span-3 flex flex-col md:items-end justify-between h-full gap-4">
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 text-editorial-white text-xs font-medium border border-white/10 hover:border-champagne/40 transition-all group"
            >
              <span>Return to Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-champagne group-hover:-translate-y-0.5 transition-transform" />
            </button>

            <div className="text-left md:text-right">
              <span className="text-[10px] uppercase tracking-wider text-editorial-muted block">
                Scholarly Affiliation
              </span>
              <span className="text-xs text-editorial-white/80 font-medium">
                Lovely Professional University
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Sub-Footer Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-editorial-muted">
          <div>
            &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span className="text-editorial-muted/70 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Official Verified Portfolio</span>
            </span>
            <span className="text-editorial-muted/40">•</span>
            <span className="text-champagne/80 font-mono">
              Obsidian & Champagne Edition
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
