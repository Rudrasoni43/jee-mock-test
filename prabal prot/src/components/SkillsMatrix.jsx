import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Compass, 
  BarChart3, 
  Palette, 
  CheckCircle2, 
  Layers, 
  Cpu, 
  Share2,
  TrendingUp
} from 'lucide-react';
import { skillsMatrix } from '../data/portfolioData';

const iconMap = {
  Compass: Compass,
  BarChart3: BarChart3,
  Sparkles: Palette,
};

export default function SkillsMatrix() {
  const [activeTab, setActiveTab] = useState('all');

  const filteredPillars = activeTab === 'all' 
    ? skillsMatrix 
    : skillsMatrix.filter(p => p.id === activeTab);

  return (
    <section id="skills" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background Glow */}
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-champagne/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.03] border border-champagne/30 text-champagne text-xs uppercase tracking-widest font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Core Competencies & Toolchain</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-editorial-white tracking-tight">
            Skills & Tools <br />
            <span className="gold-gradient-text italic font-normal">
              Tri-Pillar Matrix
            </span>
          </h2>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1.5 p-1 rounded-full bg-white/[0.03] border border-white/5 overflow-x-auto">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
              activeTab === 'all'
                ? 'bg-champagne text-obsidian font-semibold shadow-sm'
                : 'text-editorial-muted hover:text-editorial-white'
            }`}
          >
            All Pillars
          </button>
          {skillsMatrix.map((pillar) => (
            <button
              key={pillar.id}
              onClick={() => setActiveTab(pillar.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                activeTab === pillar.id
                  ? 'bg-champagne text-obsidian font-semibold shadow-sm'
                  : 'text-editorial-muted hover:text-editorial-white'
              }`}
            >
              {pillar.id === 'strategic' ? 'Strategy' : pillar.id === 'analytics' ? 'Analytics & AdTech' : 'Marketing & Design'}
            </button>
          ))}
        </div>
      </div>

      {/* 3-Pillar Interactive Grid */}
      <div className={`grid grid-cols-1 ${activeTab === 'all' ? 'lg:grid-cols-3' : 'max-w-3xl mx-auto'} gap-8`}>
        {filteredPillars.map((pillar, pillarIdx) => {
          const Icon = iconMap[pillar.iconName] || Layers;
          return (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: pillarIdx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group border border-white/10 hover:border-champagne/40 transition-all duration-300"
            >
              {/* Subtle Ambient Pill Glow */}
              <div className="absolute -top-12 -right-12 w-36 h-36 bg-champagne/10 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500" />

              <div>
                {/* Pillar Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-champagne/10 border border-champagne/30 flex items-center justify-center text-champagne group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-wider text-champagne block">
                      Pillar 0{pillarIdx + 1}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-editorial-white leading-tight">
                      {pillar.category}
                    </h3>
                  </div>
                </div>

                <p className="text-xs text-editorial-muted leading-relaxed mb-6">
                  {pillar.description}
                </p>

                {/* Skills List */}
                <div className="space-y-3.5">
                  {pillar.skills.map((skill, sIdx) => (
                    <div 
                      key={sIdx}
                      className="p-3 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-champagne/30 transition-all group/item"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-semibold text-editorial-white/90 group-hover/item:text-champagne transition-colors">
                          {skill.name}
                        </span>
                        <span className="text-[10px] text-editorial-muted font-mono">
                          {skill.proficiency}%
                        </span>
                      </div>

                      {/* Animated Progress Track */}
                      <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden mb-2">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.proficiency}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.2 + sIdx * 0.05, ease: 'easeOut' }}
                          className="h-full bg-gradient-to-r from-champagne/70 to-champagne rounded-full"
                        />
                      </div>

                      <div className="flex items-center justify-between text-[10px] text-editorial-muted">
                        <span className="font-mono text-champagne/75">{skill.tag}</span>
                        <CheckCircle2 className="w-3 h-3 text-emerald-400/80" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pillar Bottom Tag */}
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-editorial-muted">
                <span>Domain Mastery</span>
                <span className="text-champagne font-mono font-medium">{pillar.skills.length} Competencies</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
