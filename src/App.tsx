import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { config } from './config';
import { ThemeType } from './types';
import { CoverScreen } from './components/CoverScreen';
import { PetalCanvas } from './components/PetalCanvas';
import { Hero } from './components/Hero';
import { OurStory } from './components/OurStory';
import { EventDetails } from './components/EventDetails';
import { Gallery } from './components/Gallery';
import { RSVPSection } from './components/RSVPSection';
import { RegistrySection } from './components/RegistrySection';
import { Footer } from './components/Footer';
import { Navigation } from './components/Navigation';
import { MusicPlayer } from './components/MusicPlayer';
import { ThemeSwitcher } from './components/ThemeSwitcher';
import { audioManager } from './utils/audio';

export default function App() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [activeTheme, setActiveTheme] = useState<ThemeType>(config.theme || 'blush');

  // Sync theme class to root container
  const isBlush = activeTheme === 'blush';

  const handleOpenInvitation = async () => {
    setIsOpen(true);
    // User interaction gesture satisfies browser autoplay policy
    try {
      await audioManager.play();
    } catch (e) {
      console.log('Audio playback initiated');
    }
  };

  return (
    <div
      className={`min-h-screen relative font-sans transition-colors duration-700 ${
        isBlush
          ? 'theme-blush bg-[#fdf8f5] text-[#4a3434]'
          : 'theme-ivorySage bg-[#faf9f5] text-[#283629]'
      }`}
    >
      {/* Floating Petals Canvas in background */}
      <PetalCanvas theme={activeTheme} density={20} />

      {/* Opening / Cover Screen (Shown first until tapped) */}
      <AnimatePresence>
        {!isOpen && (
          <CoverScreen
            config={config}
            theme={activeTheme}
            onOpen={handleOpenInvitation}
          />
        )}
      </AnimatePresence>

      {/* Main Wedding Invitation Site */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="relative z-10"
        >
          {/* Top Sticky Navigation */}
          <Navigation config={config} theme={activeTheme} />

          {/* Floating Theme Switcher tool (easy previewing of both styles) */}
          <ThemeSwitcher
            currentTheme={activeTheme}
            onThemeChange={setActiveTheme}
            onReopenCover={() => setIsOpen(false)}
          />

          {/* Main Sections */}
          <main>
            {/* 1. Hero Section with Live Countdown & Date */}
            <Hero config={config} theme={activeTheme} />

            {/* 2. Our Story Section (Toggleable) */}
            <OurStory config={config} theme={activeTheme} />

            {/* 3. Event Details (Ceremony, Reception, Maps & Parallax) */}
            <EventDetails config={config} theme={activeTheme} />

            {/* 4. Gallery Section (Toggleable) */}
            <Gallery config={config} theme={activeTheme} />

            {/* 5. RSVP & Guestbook Wishes */}
            <RSVPSection config={config} theme={activeTheme} />

            {/* 6. Registry & Honeymoon Fund (Toggleable) */}
            <RegistrySection config={config} theme={activeTheme} />
          </main>

          {/* 7. Footer */}
          <Footer config={config} theme={activeTheme} />

          {/* Persistent Background Music Vinyl Disc Player */}
          <MusicPlayer config={config} theme={activeTheme} autoStarted={isOpen} />
        </motion.div>
      )}
    </div>
  );
}
