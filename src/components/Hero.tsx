import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { WeddingConfig, ThemeType } from '../types';
import { CornerFloral, BotanicalDivider } from './FloralDecorations';
import { calculateTimeRemaining, formatWeddingDate, formatShortDate, createGoogleCalendarUrl, downloadIcsFile } from '../utils/calendar';
import { Calendar, ChevronDown, Clock, Heart, MapPin, Download } from 'lucide-react';

interface HeroProps {
  config: WeddingConfig;
  theme: ThemeType;
}

export const Hero: React.FC<HeroProps> = ({ config, theme }) => {
  const [timeLeft, setTimeLeft] = useState(calculateTimeRemaining(config.weddingDate));
  const [showCalendarMenu, setShowCalendarMenu] = useState(false);
  const isBlush = theme === 'blush';

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeRemaining(config.weddingDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [config.weddingDate]);

  const shortDate = formatShortDate(config.weddingDate);
  const coupleNameString = `${config.couple.partnerOne} & ${config.couple.partnerTwo}`;
  const primaryEvent = config.events.ceremony || config.events.reception;

  const scrollToNextSection = () => {
    const nextElem = document.getElementById('our-story') || document.getElementById('event-details');
    if (nextElem) {
      nextElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="relative min-h-[90vh] md:min-h-screen flex flex-col items-center justify-center pt-24 pb-16 px-4 sm:px-6 overflow-hidden text-center">
      {/* Subtle Corner Florals */}
      <CornerFloral theme={theme} position="top-left" className="absolute top-0 left-0 w-36 h-36 sm:w-56 sm:h-56 md:w-72 md:h-72 opacity-80" />
      <CornerFloral theme={theme} position="top-right" className="absolute top-0 right-0 w-36 h-36 sm:w-56 sm:h-56 md:w-72 md:h-72 opacity-80" />

      {/* Background radial glow */}
      <div
        className={`absolute inset-0 pointer-events-none ${
          isBlush
            ? 'bg-[radial-gradient(ellipse_at_center,rgba(253,242,238,0.85)_0%,rgba(253,248,245,0)_70%)]'
            : 'bg-[radial-gradient(ellipse_at_center,rgba(238,244,236,0.85)_0%,rgba(250,249,245,0)_70%)]'
        }`}
      />

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        {/* Optional Blessing / Invocation Line */}
        {config.blessingText && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-xs sm:text-sm md:text-base font-serif-body tracking-wider italic max-w-xl mx-auto mb-4 sm:mb-6 px-4 ${
              isBlush ? 'text-[#846060]' : 'text-[#506352]'
            }`}
          >
            "{config.blessingText}"
          </motion.p>
        )}

        {/* Subtitle / Intro copy */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-2"
        >
          <span
            className={`text-xs sm:text-sm font-sans tracking-[0.35em] uppercase font-medium ${
              isBlush ? 'text-amber-800/80' : 'text-[#4d634f]'
            }`}
          >
            {config.hero.subtitle || 'WE ARE GETTING MARRIED'}
          </span>
        </motion.div>

        {/* Couple Names - Distinct Styling per theme */}
        {isBlush ? (
          /* Theme A: Large Flowing Script & Medallion Elegance */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="my-3 sm:my-6"
          >
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-script text-[#5f2e37] drop-shadow-xs leading-[1.1]">
              {config.couple.partnerOne}
            </h1>
            <div className="flex items-center justify-center gap-4 my-2 sm:my-4">
              <span className="h-[1px] w-12 sm:w-20 bg-amber-700/30" />
              <span className="font-script text-3xl sm:text-4xl text-amber-700/80 italic">&</span>
              <span className="h-[1px] w-12 sm:w-20 bg-amber-700/30" />
            </div>
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-script text-[#5f2e37] drop-shadow-xs leading-[1.1]">
              {config.couple.partnerTwo}
            </h1>
          </motion.div>
        ) : (
          /* Theme B: Ivory Sage - Elegant Green Script + Clean Serif Structure */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="my-3 sm:my-6"
          >
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-script text-[#2d4d33] drop-shadow-xs leading-[1.1]">
              {config.couple.partnerOne}
            </h1>
            <div className="flex items-center justify-center gap-3 my-2 sm:my-3">
              <span className="h-[1px] w-16 bg-[#bfa15f]/60" />
              <span className="font-serif-display text-sm tracking-[0.3em] uppercase text-[#6f8271]">and</span>
              <span className="h-[1px] w-16 bg-[#bfa15f]/60" />
            </div>
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-script text-[#2d4d33] drop-shadow-xs leading-[1.1]">
              {config.couple.partnerTwo}
            </h1>
          </motion.div>
        )}

        {/* Date Display with Theme B Bold Numeral Treatment or Theme A Serif */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="my-4 sm:my-6"
        >
          {isBlush ? (
            <div className="flex flex-col items-center">
              <p className="text-sm sm:text-lg font-serif-display font-medium tracking-[0.25em] uppercase text-[#4a3434]">
                {formatWeddingDate(config.weddingDate)}
              </p>
              {primaryEvent && (
                <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-600 font-serif-body">
                  <MapPin className="w-3.5 h-3.5 text-amber-700/70" />
                  <span>{primaryEvent.venue} — {primaryEvent.address.split(',')[1] || primaryEvent.address}</span>
                </div>
              )}
            </div>
          ) : (
            /* Theme B: Bold Numeral Date with thin vertical accent lines */
            <div className="flex items-center justify-center gap-4 sm:gap-6 py-2 px-6 rounded-xl bg-white/60 backdrop-blur-xs border border-[#5f7a61]/20 shadow-xs">
              <div className="text-right">
                <span className="block text-xs sm:text-sm font-sans tracking-widest text-[#5f7561] font-semibold">
                  {shortDate.dayOfWeek}
                </span>
                <span className="block text-xs sm:text-sm font-serif-display tracking-widest text-gray-500">
                  {shortDate.month}
                </span>
              </div>
              <div className="h-10 sm:h-12 w-[1.5px] bg-[#bfa15f]/70" />
              <div className="text-3xl sm:text-5xl font-serif-display font-bold text-[#283629] tracking-tight">
                {shortDate.day}
              </div>
              <div className="h-10 sm:h-12 w-[1.5px] bg-[#bfa15f]/70" />
              <div className="text-left">
                <span className="block text-xs sm:text-sm font-serif-display font-semibold text-[#5f7561]">
                  {shortDate.year}
                </span>
                {primaryEvent && (
                  <span className="block text-xs text-gray-500 font-serif-body">
                    {primaryEvent.time.split('—')[0] || primaryEvent.time}
                  </span>
                )}
              </div>
            </div>
          )}
        </motion.div>

        {/* Live Countdown Timer Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="w-full max-w-xl my-6 sm:my-8 px-2"
        >
          <div className="text-center mb-3">
            <span className="text-[11px] sm:text-xs font-sans uppercase tracking-[0.3em] font-semibold text-gray-500">
              {timeLeft.isPast ? 'Happily Married!' : 'Countdown to Our Big Day'}
            </span>
          </div>

          <div className="grid grid-cols-4 gap-2 sm:gap-4 text-center">
            {[
              { label: 'Days', value: timeLeft.days },
              { label: 'Hours', value: timeLeft.hours },
              { label: 'Minutes', value: timeLeft.minutes },
              { label: 'Seconds', value: timeLeft.seconds }
            ].map((unit, idx) => (
              <div
                key={unit.label}
                className={`flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl backdrop-blur-xs border transition-transform hover:-translate-y-0.5 ${
                  isBlush
                    ? 'bg-white/85 border-rose-200/70 shadow-sm text-[#4a3434]'
                    : 'bg-white/85 border-emerald-200/70 shadow-sm text-[#283629]'
                }`}
              >
                <span className="text-2xl sm:text-4xl font-serif-display font-bold tabular-nums">
                  {String(unit.value).padStart(2, '0')}
                </span>
                <span className="text-[10px] sm:text-xs font-sans tracking-widest uppercase text-gray-500 mt-1 font-medium">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Save To Calendar Button & Dropdown */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="relative inline-block my-2"
        >
          <button
            id="save-date-dropdown-btn"
            onClick={() => setShowCalendarMenu(!showCalendarMenu)}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-sans font-medium tracking-wider uppercase transition-all shadow-xs border cursor-pointer ${
              isBlush
                ? 'bg-white hover:bg-rose-50 text-[#6e3943] border-rose-200 hover:border-rose-300'
                : 'bg-white hover:bg-emerald-50 text-[#304e35] border-emerald-200 hover:border-emerald-300'
            }`}
          >
            <Calendar className="w-4 h-4 text-amber-600" />
            <span>Save to Calendar</span>
            <ChevronDown className="w-3.5 h-3.5 opacity-60" />
          </button>

          {showCalendarMenu && primaryEvent && (
            <div
              className={`absolute top-full mt-2 left-1/2 -translate-x-1/2 w-56 rounded-xl bg-white shadow-xl border p-2 z-30 text-left ${
                isBlush ? 'border-rose-100' : 'border-emerald-100'
              }`}
            >
              <a
                href={createGoogleCalendarUrl(primaryEvent, coupleNameString, config.weddingDate)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setShowCalendarMenu(false)}
                className="flex items-center gap-2.5 px-3 py-2 text-xs font-sans font-medium text-gray-700 hover:bg-rose-50/70 rounded-lg transition-colors"
              >
                <Calendar className="w-4 h-4 text-blue-600" />
                <span>Google Calendar</span>
              </a>
              <button
                onClick={() => {
                  downloadIcsFile(primaryEvent, coupleNameString, config.weddingDate);
                  setShowCalendarMenu(false);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-sans font-medium text-gray-700 hover:bg-rose-50/70 rounded-lg transition-colors text-left cursor-pointer"
              >
                <Download className="w-4 h-4 text-amber-600" />
                <span>Apple Calendar / iCal (.ics)</span>
              </button>
            </div>
          )}
        </motion.div>

        {/* Scroll down cue */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          onClick={scrollToNextSection}
          className="mt-8 sm:mt-12 cursor-pointer flex flex-col items-center gap-1 opacity-70 hover:opacity-100 transition-opacity"
        >
          <span className="text-[11px] font-sans tracking-[0.2em] uppercase text-gray-500">Scroll Down</span>
          <ChevronDown className="w-4 h-4 text-amber-700" />
        </motion.div>
      </div>
    </header>
  );
};
