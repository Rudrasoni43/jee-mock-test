import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  ExternalLink, 
  FileText, 
  Building2, 
  Calendar, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles,
  ArrowRight
} from 'lucide-react';

export default function CredentialModal({ credential, isOpen, onClose }) {
  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!credential) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#121217] border border-champagne/30 shadow-[0_25px_70px_rgba(0,0,0,0.9)] p-6 sm:p-8 md:p-10 z-10"
          >
            {/* Ambient Corner Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-champagne/10 rounded-full blur-3xl pointer-events-none" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 sm:top-6 sm:right-6 w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 text-editorial-white/80 hover:text-editorial-white border border-white/10 flex items-center justify-center transition-all z-20"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex flex-col gap-3 pr-12 mb-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-champagne/15 border border-champagne/30 text-champagne text-xs font-semibold uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {credential.badge}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-editorial-muted text-xs font-medium">
                  {credential.category}
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-editorial-white tracking-tight">
                {credential.title}
              </h3>
              <p className="text-sm sm:text-base text-champagne font-medium">
                {credential.subtitle}
              </p>
            </div>

            {/* Key Metadata Pill Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-white/[0.02] border border-white/5 mb-6 text-xs">
              <div className="flex items-center gap-2.5 text-editorial-white/90">
                <Building2 className="w-4 h-4 text-champagne flex-shrink-0" />
                <span>{credential.institution}</span>
              </div>
              <div className="flex items-center gap-2.5 text-editorial-white/90">
                <Calendar className="w-4 h-4 text-champagne flex-shrink-0" />
                <span>{credential.period}</span>
              </div>
            </div>

            {/* Overview / Narrative */}
            <div className="mb-8">
              <h4 className="text-xs uppercase tracking-widest font-semibold text-editorial-muted mb-3 flex items-center gap-2">
                <FileText className="w-3.5 h-3.5 text-champagne" />
                <span>Executive Summary</span>
              </h4>
              <p className="text-sm sm:text-base text-editorial-white/90 leading-relaxed font-light">
                {credential.description}
              </p>
            </div>

            {/* Key Contributions & Empirical Takeaways */}
            <div className="mb-8">
              <h4 className="text-xs uppercase tracking-widest font-semibold text-editorial-muted mb-4 flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-champagne" />
                <span>Key Deliverables & Methodologies</span>
              </h4>
              <div className="space-y-3">
                {credential.keyTakeaways.map((item, idx) => (
                  <div 
                    key={idx}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/5 text-xs sm:text-sm text-editorial-white/80"
                  >
                    <CheckCircle2 className="w-4 h-4 text-champagne mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Applied Competencies */}
            <div className="mb-8">
              <h4 className="text-xs uppercase tracking-widest font-semibold text-editorial-muted mb-3">
                Competencies & Domain Acumen
              </h4>
              <div className="flex flex-wrap gap-2">
                {credential.skillsApplied.map((skill, idx) => (
                  <span 
                    key={idx}
                    className="px-3 py-1 rounded-full bg-white/[0.03] border border-white/10 text-xs text-editorial-white/90 font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Document Action Link (Google Drive) */}
            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-editorial-muted flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Verified Official Record on Google Drive</span>
              </div>

              <a
                href={credential.driveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-champagne hover:bg-champagne-light text-obsidian font-semibold text-sm tracking-wide transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)]"
              >
                <span>View Official Document</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
