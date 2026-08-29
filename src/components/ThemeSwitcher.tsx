import React, { useState } from 'react';
import { ThemeType } from '../types';
import { Palette, Sparkles, Check } from 'lucide-react';

interface ThemeSwitcherProps {
  currentTheme: ThemeType;
  onThemeChange: (theme: ThemeType) => void;
  onReopenCover?: () => void;
}

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({ currentTheme, onThemeChange, onReopenCover }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed top-4 right-4 z-40 flex items-center gap-2">
      {onReopenCover && (
        <button
          onClick={onReopenCover}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/85 backdrop-blur-md shadow-md border border-[#8a5d54]/25 text-[#4a3434] hover:text-[#2c1b18] text-xs font-sans font-semibold transition-all hover:scale-105 cursor-pointer"
          title="Re-open Arched Envelope Invitation"
        >
          <span>💌 View Cover</span>
        </button>
      )}

      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md shadow-md border border-amber-900/15 text-gray-700 hover:text-gray-900 text-xs font-sans font-semibold transition-all hover:scale-105 cursor-pointer"
          title="Switch invitation theme style"
        >
          <Palette className="w-3.5 h-3.5 text-amber-600" />
          <span className="hidden sm:inline">Theme:</span>
          <span className="capitalize text-amber-900 font-bold">
            {currentTheme === 'blush' ? 'Blush Watercolor' : 'Ivory Sage'}
          </span>
        </button>

        {isOpen && (
          <div className="absolute right-0 top-full mt-2 w-64 p-3 rounded-2xl bg-white shadow-2xl border border-amber-900/10 z-50 text-left">
            <p className="text-[11px] font-sans font-bold tracking-wider uppercase text-gray-400 mb-2 px-1">
              Select Wedding Theme Style
            </p>

            {/* Theme A: Blush Watercolor */}
            <button
              onClick={() => {
                onThemeChange('blush');
                setIsOpen(false);
              }}
              className={`w-full p-2.5 rounded-xl text-left flex items-center justify-between transition-colors mb-1.5 cursor-pointer ${
                currentTheme === 'blush' ? 'bg-rose-50 border border-rose-200' : 'hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="flex -space-x-1">
                  <span className="w-4 h-4 rounded-full bg-[#fdf8f5] border border-gray-200" />
                  <span className="w-4 h-4 rounded-full bg-[#f5c2c7]" />
                  <span className="w-4 h-4 rounded-full bg-[#c5a059]" />
                </div>
                <div>
                  <span className="block text-xs font-serif-display font-semibold text-[#4a3434]">
                    Blush Watercolor
                  </span>
                  <span className="block text-[10px] text-gray-500 font-sans">
                    Warm blush & dusty rose
                  </span>
                </div>
              </div>
              {currentTheme === 'blush' && <Check className="w-4 h-4 text-rose-600" />}
            </button>

            {/* Theme B: Ivory Sage Floral */}
            <button
              onClick={() => {
                onThemeChange('ivorySage');
                setIsOpen(false);
              }}
              className={`w-full p-2.5 rounded-xl text-left flex items-center justify-between transition-colors cursor-pointer ${
                currentTheme === 'ivorySage' ? 'bg-emerald-50 border border-emerald-200' : 'hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="flex -space-x-1">
                  <span className="w-4 h-4 rounded-full bg-[#faf9f5] border border-gray-200" />
                  <span className="w-4 h-4 rounded-full bg-[#879f84]" />
                  <span className="w-4 h-4 rounded-full bg-[#bfa15f]" />
                </div>
                <div>
                  <span className="block text-xs font-serif-display font-semibold text-[#283629]">
                    Ivory Sage Floral
                  </span>
                  <span className="block text-[10px] text-gray-500 font-sans">
                    Sage greens & gold accents
                  </span>
                </div>
              </div>
              {currentTheme === 'ivorySage' && <Check className="w-4 h-4 text-emerald-600" />}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
