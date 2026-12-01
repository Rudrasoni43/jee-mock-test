import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Sparkles, X } from 'lucide-react';

export default function Toast({ message, visible, onClose }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-2xl bg-[#16161d]/95 backdrop-blur-xl border border-champagne/40 shadow-[0_15px_35px_rgba(0,0,0,0.6)] text-editorial-white text-xs sm:text-sm font-medium"
        >
          <div className="w-6 h-6 rounded-full bg-champagne/20 flex items-center justify-center text-champagne flex-shrink-0">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <span>{message}</span>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-editorial-muted hover:text-editorial-white transition-colors ml-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
