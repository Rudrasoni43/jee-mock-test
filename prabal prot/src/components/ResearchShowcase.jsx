import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ExternalLink, 
  ArrowUpRight, 
  FileText, 
  ShieldCheck, 
  Sparkles, 
  Eye, 
  Building2, 
  Calendar 
} from 'lucide-react';
import { researchCredentials } from '../data/portfolioData';
import CredentialModal from './CredentialModal';

export default function ResearchShowcase() {
  const [selectedCredential, setSelectedCredential] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleOpenModal = (credential) => {
    setSelectedCredential(credential);
    setModalOpen(true);
  };

  return (
    <section id="research" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-champagne/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.03] border border-champagne/30 text-champagne text-xs uppercase tracking-widest font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Empirical Research & Industry Experience</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-editorial-white tracking-tight">
            Featured Research & <br />
            <span className="gold-gradient-text italic font-normal">
              Verified Credentials
            </span>
          </h2>
        </div>
        <p className="text-sm text-editorial-muted max-w-md font-light leading-relaxed">
          Interactive showcase of academic research and corporate internships across Nike, Reliance Retail, and Amaflip. Click any record to inspect verified documentation.
        </p>
      </div>

      {/* Interactive Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {researchCredentials.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => handleOpenModal(item)}
            className="group relative rounded-3xl overflow-hidden glass-card border border-white/10 hover:border-champagne/50 hover:shadow-[0_20px_50px_rgba(212,175,55,0.18)] transition-all duration-500 cursor-pointer flex flex-col justify-between"
          >
            {/* Top Cover Visual with 1.05 Zoom Effect */}
            <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#16161d]">
              <img
                src={item.coverImage}
                alt={item.title}
                className="w-full h-full object-cover object-center filter brightness-[0.85] contrast-[1.1] transition-transform duration-700 ease-out group-hover:scale-105 group-hover:brightness-100"
              />

              {/* Gradient Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#121217] via-[#121217]/50 to-transparent" />

              {/* Badges on Top */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-obsidian/85 backdrop-blur-md border border-champagne/40 text-champagne text-xs font-semibold tracking-wide">
                  <ShieldCheck className="w-3.5 h-3.5 text-champagne" />
                  {item.badge}
                </span>

                <span className="p-2 rounded-full bg-obsidian/80 backdrop-blur-md border border-white/15 text-editorial-white/80 group-hover:text-champagne group-hover:border-champagne/50 transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

              {/* Floating Period Tag Bottom Right */}
              <div className="absolute bottom-4 right-4 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-obsidian/80 backdrop-blur-md text-[11px] text-editorial-muted border border-white/10">
                <Calendar className="w-3 h-3 text-champagne" />
                <span>{item.period}</span>
              </div>
            </div>

            {/* Bottom Content Card */}
            <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow">
              <div>
                <div className="flex items-center gap-2 text-xs text-editorial-muted mb-2">
                  <Building2 className="w-3.5 h-3.5 text-champagne" />
                  <span>{item.institution}</span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-editorial-white group-hover:text-champagne transition-colors duration-300 mb-2">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-editorial-muted leading-relaxed line-clamp-3 mb-6">
                  {item.description}
                </p>
              </div>

              {/* Hover slide-up details & action bar */}
              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5 max-w-[70%]">
                  {item.skillsApplied.slice(0, 2).map((skill, i) => (
                    <span 
                      key={i}
                      className="px-2 py-0.5 rounded-md bg-white/[0.03] border border-white/5 text-[10px] text-editorial-muted"
                    >
                      {skill}
                    </span>
                  ))}
                  {item.skillsApplied.length > 2 && (
                    <span className="px-1.5 py-0.5 text-[10px] text-champagne/80 font-mono">
                      +{item.skillsApplied.length - 2} more
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-champagne group-hover:underline"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Inspect</span>
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Global Interactive Modal Viewer */}
      <CredentialModal
        credential={selectedCredential}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </section>
  );
}
