import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { 
  Sparkles, 
  GraduationCap, 
  Briefcase, 
  Award, 
  Calendar, 
  Building2, 
  CheckCircle2,
  TrendingUp 
} from 'lucide-react';
import { careerTimeline } from '../data/portfolioData';

export default function Timeline() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section id="timeline" ref={containerRef} className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-champagne/5 rounded-full blur-[150px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col items-center text-center mb-20 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.03] border border-champagne/30 text-champagne text-xs uppercase tracking-widest font-semibold mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Milestones & Proven Trajectory</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-editorial-white tracking-tight mb-4">
          Academic Rigor & <br />
          <span className="gold-gradient-text italic font-normal">
            Professional Evolution
          </span>
        </h2>
        <p className="text-sm text-editorial-muted font-light leading-relaxed">
          From achieving 9.52 CGPA academic distinction in BBA to corporate leadership stints at Nike and Reliance, leading to current MBA scholar studies at LPU.
        </p>
      </div>

      {/* Vertical Timeline Container */}
      <div className="relative max-w-5xl mx-auto">
        {/* Background Grey Guide Line */}
        <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 -translate-x-1/2 bg-white/10 hidden sm:block" />

        {/* Dynamic Scroll-Progress Gold Line */}
        <motion.div
          style={{ scaleY, transformOrigin: "top" }}
          className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 -translate-x-1/2 bg-gradient-to-b from-champagne-light via-champagne to-champagne-dark shadow-[0_0_15px_rgba(212,175,55,0.6)] hidden sm:block z-0"
        />

        {/* Mobile Left Guide Line */}
        <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-white/10 sm:hidden" />
        <motion.div
          style={{ scaleY, transformOrigin: "top" }}
          className="absolute left-4 top-2 bottom-2 w-0.5 bg-champagne sm:hidden shadow-[0_0_10px_rgba(212,175,55,0.8)]"
        />

        {/* Timeline Items */}
        <div className="space-y-12 sm:space-y-16">
          {careerTimeline.map((item, index) => {
            const isEven = index % 2 === 0;
            const isAcademic = item.type === 'Academic';

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={`relative flex flex-col sm:flex-row items-start ${
                  isEven ? 'sm:flex-row-reverse' : ''
                } group`}
              >
                {/* Center Node / Dot */}
                <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 top-1.5 sm:top-6 z-10">
                  <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-[#121217] border-2 border-champagne shadow-[0_0_15px_rgba(212,175,55,0.4)] group-hover:scale-125 transition-transform duration-300">
                    {isAcademic ? (
                      <GraduationCap className="w-3.5 h-3.5 text-champagne" />
                    ) : (
                      <Briefcase className="w-3.5 h-3.5 text-champagne" />
                    )}
                  </div>
                </div>

                {/* Content Box */}
                <div className={`w-full sm:w-1/2 pl-12 sm:pl-0 ${
                  isEven ? 'sm:pr-12' : 'sm:pl-12'
                }`}>
                  <div className="glass-card glass-card-hover rounded-3xl p-6 sm:p-7 relative overflow-hidden border border-white/10 hover:border-champagne/40 transition-all">
                    
                    {/* Period & Category Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-champagne/15 border border-champagne/30 text-champagne text-xs font-semibold">
                        <Calendar className="w-3 h-3" />
                        <span>{item.period}</span>
                      </span>

                      <span className="text-[11px] font-mono text-editorial-muted">
                        {item.metrics}
                      </span>
                    </div>

                    {/* Title & Role */}
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-editorial-white group-hover:text-champagne transition-colors mb-1">
                      {item.title}
                    </h3>

                    <div className="flex items-center gap-2 text-xs font-medium text-champagne mb-4">
                      <Building2 className="w-3.5 h-3.5" />
                      <span>{item.organization}</span>
                      <span className="text-editorial-muted">•</span>
                      <span className="text-editorial-muted">{item.role}</span>
                    </div>

                    {/* Highlight Description */}
                    <p className="text-xs sm:text-sm text-editorial-muted leading-relaxed font-light mb-4">
                      {item.highlight}
                    </p>

                    {/* Badge pill */}
                    <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-editorial-white/80 flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-champagne" />
                        <span>{item.badge}</span>
                      </span>
                      <span className="text-[10px] text-editorial-muted uppercase tracking-wider">
                        {item.type}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
