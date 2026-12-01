import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Copy, 
  Check, 
  Send, 
  Sparkles, 
  ArrowUpRight,
  MessageSquare,
  RefreshCw
} from 'lucide-react';
import LinkedInIcon from './icons/LinkedInIcon';
import { personalInfo } from '../data/portfolioData';

const inquiryTopics = [
  'Consulting & Strategy',
  'MBA Internship',
  'Brand Collaboration',
  'General Inquiry'
];

export default function Contact({ onShowToast }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'Consulting & Strategy',
    message: ''
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.contact.email);
    setCopiedEmail(true);
    if (onShowToast) {
      onShowToast("Email copied to clipboard: " + personalInfo.contact.email);
    }
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);

    // Simulate submission delay and celebration
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#D4AF37', '#F5E6A3', '#F5F5F7', '#ffffff']
      });
      if (onShowToast) {
        onShowToast("Message prepared! Prabal will get back to you shortly.");
      }
    }, 800);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      topic: 'Consulting & Strategy',
      message: ''
    });
    setSubmitted(false);
  };

  return (
    <section id="contact" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background Lighting */}
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-champagne/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Header */}
      <div className="flex flex-col items-start mb-16 text-left">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.03] border border-champagne/30 text-champagne text-xs uppercase tracking-widest font-semibold mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Connect & Collaborate</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-editorial-white tracking-tight">
          Initiate Strategic <br />
          <span className="gold-gradient-text italic font-normal">
            Dialogue
          </span>
        </h2>
        <p className="text-sm text-editorial-muted max-w-lg mt-3 font-light leading-relaxed">
          Open to full-time MBA consulting opportunities, analytics leadership roles, corporate strategy discussions, and research collaborations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Direct Action Contact Cards (Span 5) */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Email Action Card */}
          <div className="glass-card rounded-3xl p-6 border border-white/10 hover:border-champagne/40 transition-all flex flex-col justify-between group">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-2xl bg-champagne/10 border border-champagne/30 flex items-center justify-center text-champagne">
                <Mail className="w-5 h-5" />
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 text-editorial-muted hover:text-champagne text-xs transition-colors border border-white/10"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedEmail ? 'Copied!' : 'Copy Email'}</span>
              </button>
            </div>
            <div>
              <span className="text-[10px] uppercase font-mono tracking-wider text-editorial-muted block mb-1">
                Direct Email
              </span>
              <a 
                href={`mailto:${personalInfo.contact.email}`}
                className="font-serif text-lg sm:text-xl font-bold text-editorial-white hover:text-champagne transition-colors break-all"
              >
                {personalInfo.contact.email}
              </a>
            </div>
          </div>

          {/* LinkedIn Profile Card */}
          <a
            href={personalInfo.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card rounded-3xl p-6 border border-white/10 hover:border-champagne/40 hover:shadow-[0_10px_30px_rgba(212,175,55,0.15)] transition-all flex items-center justify-between group block"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-2xl bg-[#0077B5]/20 border border-[#0077B5]/40 flex items-center justify-center text-[#0077B5] group-hover:scale-105 transition-transform">
                <LinkedInIcon className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-mono tracking-wider text-editorial-muted block">
                  Professional Network
                </span>
                <span className="font-serif text-lg font-bold text-editorial-white group-hover:text-champagne transition-colors">
                  LinkedIn / prabal-dwivedi
                </span>
              </div>
            </div>
            <ArrowUpRight className="w-5 h-5 text-editorial-muted group-hover:text-champagne transition-colors" />
          </a>

          {/* Telephone Action Card */}
          <a
            href={`tel:${personalInfo.contact.phone.replace(/[\s-]/g, '')}`}
            className="glass-card rounded-3xl p-6 border border-white/10 hover:border-champagne/40 transition-all flex items-center justify-between group block"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-mono tracking-wider text-editorial-muted block">
                  Direct Line
                </span>
                <span className="font-serif text-lg font-bold text-editorial-white group-hover:text-champagne transition-colors">
                  {personalInfo.contact.phone}
                </span>
              </div>
            </div>
            <ArrowUpRight className="w-5 h-5 text-editorial-muted group-hover:text-champagne transition-colors" />
          </a>

          {/* Location Card */}
          <div className="glass-card rounded-3xl p-6 border border-white/10 flex items-center gap-4">
            <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-champagne">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-mono tracking-wider text-editorial-muted block">
                Base Location
              </span>
              <span className="text-sm font-semibold text-editorial-white/90">
                {personalInfo.contact.location}
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Executive Contact Form (Span 7) */}
        <div className="lg:col-span-7">
          <div className="glass-card rounded-3xl p-8 sm:p-10 border border-white/10 relative overflow-hidden">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between pb-4 border-b border-white/5">
                    <span className="text-xs uppercase tracking-widest font-semibold text-champagne">
                      Send Direct Dispatch
                    </span>
                    <span className="text-[10px] text-editorial-muted">Confidential & Direct</span>
                  </div>

                  {/* Inquiry Topic Selection Pills */}
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-editorial-muted block mb-3">
                      Inquiry Focus
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {inquiryTopics.map((topic) => (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => setFormData({ ...formData, topic })}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                            formData.topic === topic
                              ? 'bg-champagne text-obsidian font-semibold shadow-[0_0_15px_rgba(212,175,55,0.3)]'
                              : 'bg-white/[0.03] text-editorial-muted hover:text-editorial-white border border-white/5'
                          }`}
                        >
                          {topic}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Inputs Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-medium text-editorial-white/80 block mb-2">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Eleanor Vance"
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.02] border border-white/10 text-editorial-white placeholder:text-editorial-muted/50 text-sm focus:outline-none focus:border-champagne/60 focus:bg-white/[0.04] transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-editorial-white/80 block mb-2">
                        Corporate / Personal Email
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="eleanor@consulting.com"
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.02] border border-white/10 text-editorial-white placeholder:text-editorial-muted/50 text-sm focus:outline-none focus:border-champagne/60 focus:bg-white/[0.04] transition-all"
                      />
                    </div>
                  </div>

                  {/* Message Field */}
                  <div>
                    <label className="text-xs font-medium text-editorial-white/80 block mb-2">
                      Message & Context
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Outline your proposal, meeting request, or project brief..."
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.02] border border-white/10 text-editorial-white placeholder:text-editorial-muted/50 text-sm focus:outline-none focus:border-champagne/60 focus:bg-white/[0.04] transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 rounded-2xl bg-champagne hover:bg-champagne-light text-obsidian font-bold text-sm tracking-wide transition-all duration-300 shadow-[0_0_25px_rgba(212,175,55,0.3)] hover:shadow-[0_0_35px_rgba(212,175,55,0.5)] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {submitting ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Transmitting Dispatch...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Executive Message</span>
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="confirmation"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-12 flex flex-col items-center text-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-champagne/20 border-2 border-champagne flex items-center justify-center text-champagne shadow-[0_0_30px_rgba(212,175,55,0.4)]">
                    <Check className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-editorial-white">
                    Message Dispatched Successfully
                  </h3>
                  <p className="text-xs sm:text-sm text-editorial-muted max-w-md">
                    Thank you, <span className="text-champagne font-semibold">{formData.name}</span>. Your message regarding <span className="text-editorial-white font-medium">"{formData.topic}"</span> has been logged. Prabal will respond directly to <span className="text-editorial-white">{formData.email}</span>.
                  </p>
                  
                  <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={`mailto:${personalInfo.contact.email}?subject=${encodeURIComponent(formData.topic + ' - ' + formData.name)}&body=${encodeURIComponent(formData.message)}`}
                      className="px-5 py-2.5 rounded-full bg-champagne/15 text-champagne border border-champagne/30 text-xs font-semibold hover:bg-champagne/25 transition-all flex items-center gap-1.5"
                    >
                      <span>Also Open in Email Client</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-2.5 rounded-full bg-white/5 text-editorial-muted hover:text-editorial-white border border-white/10 text-xs font-medium transition-all"
                    >
                      Send Another Message
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
