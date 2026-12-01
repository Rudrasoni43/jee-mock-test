import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutBento from './components/AboutBento';
import ResearchShowcase from './components/ResearchShowcase';
import SkillsMatrix from './components/SkillsMatrix';
import Timeline from './components/Timeline';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Toast from './components/Toast';

export default function App() {
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  const showToast = (message) => {
    setToastMessage(message);
    setToastVisible(true);
    setTimeout(() => {
      setToastVisible(false);
    }, 3500);
  };

  return (
    <div className="relative min-h-screen bg-obsidian text-editorial-white font-sans selection:bg-champagne/20 selection:text-champagne overflow-x-hidden">
      {/* Top Floating Glass Navigation Bar */}
      <Navbar />

      <main>
        {/* Interactive Editorial Hero Section */}
        <Hero />

        {/* Animated "About & Strategic Philosophy" Bento Grid */}
        <AboutBento />

        {/* Featured Research & Verified Credentials Showcase */}
        <ResearchShowcase />

        {/* Interactive "Skills & Tools" Matrix (3-Pillar Animated Grid) */}
        <SkillsMatrix />

        {/* Animated Academic & Career Timeline */}
        <Timeline />

        {/* Functional Contact Section */}
        <Contact onShowToast={showToast} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Global Toast Notification */}
      <Toast 
        message={toastMessage} 
        visible={toastVisible} 
        onClose={() => setToastVisible(false)} 
      />
    </div>
  );
}
