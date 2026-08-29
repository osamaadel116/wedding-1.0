import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { WeddingConfig, ThemeType } from '../types';
import { BotanicalLeafBackground, WatercolorPeonyArch, BismillahCalligraphy } from './FloralDecorations';
import { getArchDateBreakdown } from '../utils/calendar';
import { MailOpen, Sparkles, Heart, Calendar } from 'lucide-react';

interface CoverScreenProps {
  config: WeddingConfig;
  theme: ThemeType;
  onOpen: () => void;
}

export const CoverScreen: React.FC<CoverScreenProps> = ({ config, theme, onOpen }) => {
  const [guestName, setGuestName] = useState<string | null>(null);
  const [isOpening, setIsOpening] = useState<boolean>(false);

  const isBlush = theme === 'blush';
  const primaryVenue = config.events.ceremony?.venue || config.events.reception?.venue || 'BORCELLE HOTEL';
  const primaryAddress = config.events.ceremony?.address || config.events.reception?.address || '123 Anywhere St., Any City, ST 12345';
  const primaryTime = config.events.ceremony?.time || config.events.reception?.time;
  
  const dateBreakdown = getArchDateBreakdown(config.weddingDate, primaryTime);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const toParam = params.get('to') || params.get('guest') || params.get('name');
      if (toParam) {
        setGuestName(decodeURIComponent(toParam.trim()));
      }
    }
  }, []);

  const handleOpenClick = () => {
    setIsOpening(true);
    setTimeout(() => {
      onOpen();
    }, 600);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, y: -20 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex items-center justify-center min-h-screen p-3 sm:p-6 overflow-y-auto bg-[#f6f1eb] text-[#4a3434]"
    >
      {/* Delicate botanical leaves watermark background pattern */}
      <BotanicalLeafBackground className="opacity-40" />

      {/* Ambient warm lighting overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.7)_0%,rgba(244,236,227,0.3)_60%,rgba(235,223,210,0.85)_100%)]" />

      {/* Main Envelope / Arched Invitation Card Presentation */}
      <div className="relative z-20 w-full max-w-[460px] sm:max-w-[500px] flex flex-col items-center my-auto py-6 sm:py-8">
        
        {/* Personalized Guest Badge (If link has ?to=Name) */}
        {guestName && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mb-3 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-[#8a5d54]/25 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-serif-body"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#a85868]" />
            <span>Honored Guest: <strong className="font-serif-display text-[#5f2e37]">{guestName}</strong></span>
          </motion.div>
        )}

        {/* The Signature Arched Invitation Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="relative w-full max-w-[420px] sm:max-w-[460px] aspect-[1/1.42] p-4 sm:p-5 flex items-center justify-center"
        >
          {/* Outer Watercolor Peony and Foliage Frame */}
          <WatercolorPeonyArch />

          {/* Arched Card Body */}
          <div
            className="relative z-20 w-[84%] h-[92%] bg-[#ffffff] rounded-t-[170px] sm:rounded-t-[200px] shadow-2xl flex flex-col items-center justify-between px-4 sm:px-6 py-6 sm:py-8 text-center overflow-hidden border border-[#8a5d54]/40"
            style={{
              boxShadow: '0 20px 45px -15px rgba(84, 45, 45, 0.18), 0 0 0 1px rgba(138, 93, 84, 0.25)'
            }}
          >
            {/* Inner Arched Double Border Line */}
            <div
              className="absolute inset-2 sm:inset-2.5 rounded-t-[160px] sm:rounded-t-[190px] border border-[#a26e64]/60 pointer-events-none"
              style={{
                boxShadow: 'inset 0 0 20px rgba(138, 93, 84, 0.03)'
              }}
            />

            {/* CARD CONTENT */}
            <div className="relative z-10 w-full flex flex-col items-center justify-between h-full pt-1 sm:pt-2">
              
              {/* 1. Arabic Bismillah Calligraphy */}
              <div className="w-full flex flex-col items-center mt-1 sm:mt-2">
                <BismillahCalligraphy color="#4a2e2b" className="w-full max-w-[240px] sm:max-w-[290px]" />
                
                {/* English Translation */}
                <p className="text-[9.5px] sm:text-[11px] font-sans tracking-[0.18em] uppercase text-[#4a3434] font-medium mt-2 max-w-[270px] leading-tight">
                  In The Name Of Allah The Most Beneficent And The Most Merciful
                </p>

                {/* Subtitle */}
                <p className="text-[10.5px] sm:text-[12px] font-sans tracking-[0.14em] text-[#332222] font-normal mt-3 sm:mt-4">
                  Please Join Us To Celebrate The Wedding Of:
                </p>
              </div>

              {/* 2. Bride & Groom Names in Flowing Slanted Script */}
              <div className="my-auto py-2 sm:py-3 flex flex-col items-center justify-center w-full">
                <h1 className="text-4xl sm:text-5xl md:text-[54px] font-invitation-script text-[#4a2e2b] leading-[1.05] tracking-wide filter drop-shadow-xs">
                  {config.couple.partnerOne}
                </h1>
                
                <div className="my-0.5 sm:my-1">
                  <span className="font-invitation-script text-2xl sm:text-3xl text-[#6b3e39] italic">&</span>
                </div>

                <h1 className="text-4xl sm:text-5xl md:text-[54px] font-invitation-script text-[#4a2e2b] leading-[1.05] tracking-wide filter drop-shadow-xs">
                  {config.couple.partnerTwo}
                </h1>

                {/* Delicate Divider Line */}
                <div className="w-3/4 max-w-[200px] h-[1px] bg-[#8a5d54]/40 my-3 sm:my-4" />
              </div>

              {/* 3. Structured Date & Time Block */}
              <div className="w-full flex flex-col items-center mb-1">
                {/* Month */}
                <span className="text-[10px] sm:text-[11.5px] font-serif-display uppercase tracking-[0.3em] font-medium text-[#4a3434]">
                  {dateBreakdown.month}
                </span>

                {/* Day of Week | Date Numeral | Time */}
                <div className="flex items-center justify-center gap-2.5 sm:gap-3.5 my-1 sm:my-1.5 w-full">
                  <span className="text-[9.5px] sm:text-[11px] font-serif-display uppercase tracking-[0.2em] font-medium text-[#4a3434] w-20 sm:w-24 text-right">
                    {dateBreakdown.dayOfWeek}
                  </span>
                  
                  <div className="h-7 sm:h-9 w-[1px] bg-[#8a5d54]/50" />
                  
                  <span className="text-2xl sm:text-3xl font-serif-display font-bold text-[#4a2e2b] tracking-tight px-1 tabular-nums">
                    {dateBreakdown.day}
                  </span>
                  
                  <div className="h-7 sm:h-9 w-[1px] bg-[#8a5d54]/50" />
                  
                  <span className="text-[9.5px] sm:text-[11px] font-serif-display uppercase tracking-[0.14em] font-medium text-[#4a3434] w-20 sm:w-24 text-left">
                    {dateBreakdown.time}
                  </span>
                </div>

                {/* Year */}
                <span className="text-[10px] sm:text-[11.5px] font-serif-display tracking-[0.25em] font-medium text-[#4a3434]">
                  {dateBreakdown.year}
                </span>
              </div>

              {/* 4. Venue & Location */}
              <div className="w-full pt-2 sm:pt-3 text-center">
                <p className="text-xs sm:text-sm font-serif-display font-bold uppercase tracking-[0.18em] text-[#3d2422]">
                  {primaryVenue}
                </p>
                <p className="text-[10px] sm:text-[11px] font-serif-body text-[#785b57] mt-0.5 max-w-[260px] mx-auto truncate">
                  {primaryAddress}
                </p>
              </div>

            </div>
          </div>
        </motion.div>

        {/* Envelope Menu / Open CTA Actions */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-5 sm:mt-6 flex flex-col items-center w-full"
        >
          {/* Main Wax Seal "Open Invitation" Button */}
          <button
            id="open-invitation-btn"
            onClick={handleOpenClick}
            disabled={isOpening}
            className="group relative inline-flex items-center gap-3 px-8 sm:px-10 py-3.5 rounded-full text-sm sm:text-base font-serif-display font-semibold tracking-wider uppercase shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer bg-linear-to-r from-[#9e5361] via-[#853d4c] to-[#6d2f3c] text-white hover:shadow-rose-900/30 border border-rose-300/40"
          >
            {/* Wax Seal / Envelope Icon */}
            <span className="relative flex items-center justify-center w-7 h-7 rounded-full bg-white/20 shadow-inner">
              <MailOpen className="w-4 h-4 text-white transition-transform group-hover:-translate-y-0.5" />
            </span>
            <span>{isOpening ? 'Opening Invitation...' : 'Open Invitation'}</span>
            <Heart className="w-4 h-4 text-rose-200 fill-rose-200/50 group-hover:scale-110 transition-transform" />
          </button>

          <p className="mt-2.5 text-xs text-[#7d5d59] font-serif-body italic">
            * Tap to open the wedding website with romantic music & details
          </p>
        </motion.div>

      </div>
    </motion.div>
  );
};

