import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Quote, 
  Target, 
  GraduationCap, 
  Globe2, 
  TrendingUp, 
  Lightbulb, 
  CheckCircle2,
  Award
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function AboutBento() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <section id="about" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col items-start mb-14 text-left">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.03] border border-champagne/30 text-champagne text-xs uppercase tracking-widest font-semibold mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Strategic Philosophy & Profile</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-editorial-white tracking-tight">
          Analytical Rigor Meets <br />
          <span className="gold-gradient-text italic font-normal">
            Creative Strategy
          </span>
        </h2>
      </div>

      {/* Asymmetric Bento Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-12 gap-6"
      >
        {/* Card 1: Main Strategic Narrative (Span 8 columns on desktop) */}
        <motion.div
          variants={itemVariants}
          className="md:col-span-8 glass-card glass-card-hover rounded-3xl p-8 sm:p-10 relative overflow-hidden flex flex-col justify-between"
        >
          {/* Subtle Ambient Accent */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-champagne/5 rounded-full blur-3xl pointer-events-none" />

          <div>
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-champagne">
                The Executive Narrative
              </span>
              <Quote className="w-6 h-6 text-champagne/40" />
            </div>

            <p className="font-serif text-xl sm:text-2xl text-editorial-white/95 leading-relaxed italic mb-8">
              "{personalInfo.aboutNarrative}"
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/5 text-left">
            <div className="flex items-start gap-2.5">
              <Target className="w-4 h-4 text-champagne mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="text-xs font-semibold text-editorial-white">Goal-Oriented</h4>
                <p className="text-[11px] text-editorial-muted">Deliberate execution with metrics that matter.</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <TrendingUp className="w-4 h-4 text-champagne mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="text-xs font-semibold text-editorial-white">Data-Informed</h4>
                <p className="text-[11px] text-editorial-muted">Empirical insights driving sound decision models.</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Lightbulb className="w-4 h-4 text-champagne mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="text-xs font-semibold text-editorial-white">Creative Vision</h4>
                <p className="text-[11px] text-editorial-muted">Transforming cold data into resonant brand stories.</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Card 2: Career Focus (Span 4 columns on desktop) */}
        <motion.div
          variants={itemVariants}
          className="md:col-span-4 glass-card glass-card-hover rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden"
        >
          <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-champagne/10 rounded-full blur-2xl pointer-events-none" />

          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-champagne">
                Career Trajectory
              </span>
              <Target className="w-5 h-5 text-champagne" />
            </div>

            <h3 className="font-serif text-2xl font-bold text-editorial-white mb-3">
              {personalInfo.careerFocus}
            </h3>

            <p className="text-xs text-editorial-muted leading-relaxed mb-6">
              Positioned at the nexus of quantitative business intelligence and commercial go-to-market strategy to solve enterprise challenges.
            </p>

            <div className="space-y-2.5">
              {personalInfo.careerFocusPillars.map((pillar, idx) => (
                <div 
                  key={idx}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-editorial-white/90"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-champagne" />
                  <span>{pillar}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-editorial-muted">
            <span>Consulting Readiness</span>
            <span className="text-champagne font-medium">Strategy & Growth</span>
          </div>
        </motion.div>

        {/* Card 3: Academic Highlight (Span 7 columns on desktop) */}
        <motion.div
          variants={itemVariants}
          className="md:col-span-7 glass-card glass-card-hover rounded-3xl p-8 relative overflow-hidden flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-champagne">
                Academic Distinction
              </span>
              <GraduationCap className="w-5 h-5 text-champagne" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 my-4">
              {/* BBA Highlight */}
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-champagne/20 relative">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-champagne px-2 py-0.5 rounded bg-champagne/10">
                    Chitkara University
                  </span>
                  <Award className="w-4 h-4 text-champagne" />
                </div>
                <div className="font-serif text-3xl sm:text-4xl font-bold text-champagne mb-1">
                  9.52 <span className="text-sm font-sans font-normal text-editorial-muted">CGPA</span>
                </div>
                <div className="text-xs font-semibold text-editorial-white mb-1">
                  Bachelor of Business Administration
                </div>
                <div className="text-[11px] text-editorial-muted">
                  Specialization in Retail Operations (2021–2024). Ranked among highest academic honors.
                </div>
              </div>

              {/* MBA Highlight */}
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 relative">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-editorial-white px-2 py-0.5 rounded bg-white/10">
                    LPU Scholar
                  </span>
                  <span className="text-[10px] text-emerald-400 font-mono">2026–2028</span>
                </div>
                <div className="font-serif text-2xl font-bold text-editorial-white mb-1">
                  MBA Candidate
                </div>
                <div className="text-xs font-semibold text-champagne-light mb-1">
                  Marketing & Business Analytics
                </div>
                <div className="text-[11px] text-editorial-muted">
                  Lovely Professional University. Mastering predictive analytics, marketing strategy & consumer behavioral modeling.
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs text-editorial-muted">
            <span>Also completed: PGDMM at Panjab University (63.26%)</span>
            <span className="text-champagne font-mono font-medium">Verified Records</span>
          </div>
        </motion.div>

        {/* Card 4: Languages Spoken (Span 5 columns on desktop) */}
        <motion.div
          variants={itemVariants}
          className="md:col-span-5 glass-card glass-card-hover rounded-3xl p-8 relative overflow-hidden flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-champagne">
                Linguistic Fluency
              </span>
              <Globe2 className="w-5 h-5 text-champagne" />
            </div>

            <h3 className="font-serif text-xl font-bold text-editorial-white mb-2">
              Cross-Cultural Communication
            </h3>
            <p className="text-xs text-editorial-muted mb-6">
              Effective multi-stakeholder collaboration across regional, national, and international teams.
            </p>

            <div className="space-y-3">
              {personalInfo.languages.map((lang, idx) => (
                <div 
                  key={idx}
                  className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-champagne/30 transition-all"
                >
                  <div>
                    <span className="text-sm font-semibold text-editorial-white block">
                      {lang.language}
                    </span>
                    <span className="text-[10px] text-editorial-muted">
                      {lang.level}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <span 
                        key={i}
                        className={`w-1.5 h-1.5 rounded-full ${
                          i < lang.stars ? 'bg-champagne' : 'bg-white/10'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-white/5 text-[10px] text-editorial-muted flex items-center justify-between">
            <span>Multilingual Advantage</span>
            <span className="text-champagne">4 Languages</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
