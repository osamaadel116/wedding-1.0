import React, { useState, useEffect } from 'react';
import { WeddingConfig, ThemeType } from '../types';
import { Heart, Calendar, Image, Send, Gift, BookOpen } from 'lucide-react';

interface NavigationProps {
  config: WeddingConfig;
  theme: ThemeType;
}

export const Navigation: React.FC<NavigationProps> = ({ config, theme }) => {
  const [activeSection, setActiveSection] = useState('hero');
  const [isScrolled, setIsScrolled] = useState(false);
  const isBlush = theme === 'blush';

  const navItems = [
    { id: 'our-story', label: 'Our Story', icon: BookOpen, enabled: config.ourStory.enabled },
    { id: 'event-details', label: 'Events', icon: Calendar, enabled: true },
    { id: 'gallery', label: 'Gallery', icon: Image, enabled: config.gallery.enabled },
    { id: 'rsvp', label: 'RSVP', icon: Send, enabled: config.rsvp.enabled },
    { id: 'registry', label: 'Gifts', icon: Gift, enabled: config.registry.enabled }
  ].filter((item) => item.enabled);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 120);

      // Detect active section
      const sections = ['our-story', 'event-details', 'gallery', 'rsvp', 'registry'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Desktop Sticky Header */}
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 hidden md:block ${
          isScrolled
            ? 'bg-white/85 backdrop-blur-md shadow-xs py-3 border-b border-amber-900/10'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          {/* Logo / Monogram */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 font-script text-2xl sm:text-3xl text-[#5f2e37] hover:opacity-80 transition-opacity cursor-pointer"
          >
            <span>{config.couple.partnerOne}</span>
            <span className="text-amber-600 text-xl italic">&</span>
            <span>{config.couple.partnerTwo}</span>
          </button>

          {/* Nav Links */}
          <div className="flex items-center gap-8">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`text-xs font-sans uppercase tracking-[0.25em] font-medium transition-all cursor-pointer relative py-1 ${
                    isActive
                      ? isBlush
                        ? 'text-[#8e4c58] font-bold'
                        : 'text-[#305335] font-bold'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-full ${
                        isBlush ? 'bg-[#d88a8a]' : 'bg-[#5f7a61]'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Quick RSVP CTA button in header */}
          {config.rsvp.enabled && (
            <button
              onClick={() => scrollTo('rsvp')}
              className={`px-5 py-2 rounded-full text-xs font-sans uppercase tracking-widest font-semibold text-white shadow-xs hover:shadow-md transition-all cursor-pointer ${
                isBlush
                  ? 'bg-[#d88a8a] hover:bg-[#c47781]'
                  : 'bg-[#5f7a61] hover:bg-[#4e6c51]'
              }`}
            >
              RSVP
            </button>
          )}
        </div>
      </nav>

      {/* Mobile Floating Bottom Nav Bar */}
      <nav className="fixed bottom-3 left-4 right-4 z-40 md:hidden flex justify-center">
        <div
          className={`flex items-center justify-around gap-1 px-3 py-2 rounded-full bg-white/90 backdrop-blur-md shadow-lg border w-full max-w-sm ${
            isBlush ? 'border-rose-200/80 shadow-rose-950/10' : 'border-emerald-200/80 shadow-emerald-950/10'
          }`}
        >
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="p-2 rounded-full text-gray-500 hover:text-gray-900 transition-colors flex flex-col items-center"
            aria-label="Home"
          >
            <Heart className="w-4 h-4" />
            <span className="text-[9px] font-sans font-medium uppercase mt-0.5">Home</span>
          </button>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`p-2 rounded-full flex flex-col items-center transition-all cursor-pointer ${
                  isActive
                    ? isBlush
                      ? 'text-[#8e4c58] font-bold'
                      : 'text-[#305335] font-bold'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
                aria-label={item.label}
              >
                <Icon className="w-4 h-4" />
                <span className="text-[9px] font-sans uppercase mt-0.5">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
