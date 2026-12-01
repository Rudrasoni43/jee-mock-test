import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Award, GraduationCap, Briefcase, Sparkles, ShieldCheck } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

// Placeholder portrait with fallback detection for `/prabal-photo.jpg`
const DEFAULT_PORTRAIT = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=80";

export default function Hero() {
  const cardRef = useRef(null);
  const [imgSrc, setImgSrc] = useState('/prabal-photo.jpg');

  // Mouse tilt physics for the 3D Executive Card
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { damping: 20, stiffness: 180 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [0, 1], [10, -10]);
  const rotateY = useTransform(smoothX, [0, 1], [-10, 10]);
  const sheenX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const sheenY = useTransform(smoothY, [0, 1], ['0%', '100%']);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Ambient Champagne Lighting Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-champagne/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-[#B38F24]/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-white/[0.02] rounded-full blur-[100px] pointer-events-none -z-10" />

      {/* Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none -z-10"
        style={{
          backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px)',
          backgroundSize: '32px 32px'
        }}
      />

      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Kinetic Text Reveal */}
        <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
          
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-champagne/30 text-champagne-light text-xs font-medium tracking-wider uppercase mb-6 shadow-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-champagne opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-champagne" />
            </span>
            <span>{personalInfo.title}</span>
          </motion.div>

          {/* Main Headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-2 mb-6"
          >
            <span className="text-xs uppercase tracking-[0.25em] text-editorial-muted font-semibold block">
              Strategy • Analytics • Leadership
            </span>
            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-editorial-white leading-[1.05]">
              Prabal <br />
              <span className="gold-gradient-text italic font-normal">
                Dwivedi
              </span>
            </h1>
          </motion.div>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg sm:text-xl text-editorial-muted max-w-2xl font-light leading-relaxed mb-8"
          >
            {personalInfo.tagline}
          </motion.p>

          {/* Key Credentials Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="grid grid-cols-2 sm:grid-cols-3 gap-4 pb-8 border-b border-white/10 w-full mb-8"
          >
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-bold text-champagne">9.52 CGPA</span>
              <span className="text-xs text-editorial-muted">BBA Distinction</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-bold text-editorial-white">Nike & Reliance</span>
              <span className="text-xs text-editorial-muted">Industry Experience</span>
            </div>
            <div className="flex flex-col col-span-2 sm:col-span-1">
              <span className="font-serif text-2xl font-bold text-editorial-white">Panjab Univ.</span>
              <span className="text-xs text-editorial-muted">Published Research</span>
            </div>
          </motion.div>

          {/* Magnetic CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-wrap items-center gap-4 w-full sm:w-auto"
          >
            <a
              href="#research"
              className="relative group overflow-hidden px-7 py-3.5 rounded-full bg-champagne text-obsidian font-semibold text-sm tracking-wide transition-all duration-300 shadow-[0_0_25px_rgba(212,175,55,0.3)] hover:shadow-[0_0_35px_rgba(212,175,55,0.5)] hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
            >
              <span>Explore Research & Credentials</span>
              <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
            </a>

            <a
              href="#contact"
              className="px-7 py-3.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] text-editorial-white font-medium text-sm tracking-wide border border-white/10 hover:border-champagne/40 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-4 h-4 text-champagne" />
            </a>
          </motion.div>
        </div>

        {/* Right Column: 3D Tilt Executive Portrait Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
          style={{ perspective: 1200 }}
        >
          <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
            }}
            className="relative w-full max-w-sm sm:max-w-md aspect-[4/5] rounded-3xl p-3 bg-gradient-to-b from-white/10 via-white/[0.03] to-transparent border border-white/15 shadow-[0_25px_60px_rgba(0,0,0,0.8)] cursor-pointer group transition-shadow duration-500 hover:shadow-[0_30px_70px_rgba(212,175,55,0.2)]"
          >
            {/* Dynamic Ambient Sheen that tracks cursor */}
            <motion.div
              className="absolute inset-0 rounded-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
              style={{
                background: `radial-gradient(circle 350px at ${sheenX.get()} ${sheenY.get()}, rgba(212, 175, 55, 0.25), transparent 70%)`
              }}
            />

            {/* Portrait Frame */}
            <div className="relative w-full h-full rounded-2xl overflow-hidden bg-[#16161d]">
              <img
                src={imgSrc}
                alt="Prabal Dwivedi - Executive Portrait"
                onError={() => setImgSrc(DEFAULT_PORTRAIT)}
                className="w-full h-full object-cover object-center filter grayscale contrast-[1.08] brightness-[0.92] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
              />

              {/* Editorial Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-500" />

              {/* Floating Badge Top Left: Academic Honors */}
              <motion.div
                style={{ translateZ: 40 }}
                className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-obsidian/80 backdrop-blur-md border border-champagne/40 text-[11px] font-semibold text-champagne shadow-lg"
              >
                <Award className="w-3.5 h-3.5 text-champagne" />
                <span>9.52 CGPA • BBA Honors</span>
              </motion.div>

              {/* Floating Badge Top Right: Verified Credentials */}
              <motion.div
                style={{ translateZ: 40 }}
                className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-obsidian/80 backdrop-blur-md border border-white/20 text-[11px] font-medium text-editorial-white shadow-lg"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Verified Credentials</span>
              </motion.div>

              {/* Bottom Card Content Info */}
              <div 
                style={{ translateZ: 50 }}
                className="absolute bottom-4 inset-x-4 p-4 rounded-xl bg-obsidian/85 backdrop-blur-lg border border-white/10 flex flex-col gap-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-wider uppercase text-champagne">
                    Candidate Profile
                  </span>
                  <span className="text-[10px] text-editorial-muted">LPU • 2026–2028</span>
                </div>
                <div className="font-serif text-lg font-bold text-editorial-white">
                  Prabal Dwivedi
                </div>
                <div className="text-xs text-editorial-muted flex items-center gap-2">
                  <Briefcase className="w-3 h-3 text-champagne" />
                  <span>Consulting • Business Analytics • Marketing</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
