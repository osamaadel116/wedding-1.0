import React, { useState } from 'react';
import { motion } from 'motion/react';
import { WeddingConfig, ThemeType } from '../types';
import { CornerFloral, BotanicalDivider } from './FloralDecorations';
import { Heart, Hash, Copy, Check, Sparkles } from 'lucide-react';

interface FooterProps {
  config: WeddingConfig;
  theme: ThemeType;
}

export const Footer: React.FC<FooterProps> = ({ config, theme }) => {
  const { footer, couple } = config;
  const isBlush = theme === 'blush';
  const [copiedHashtag, setCopiedHashtag] = useState(false);

  const handleCopyHashtag = () => {
    if (footer.hashtag) {
      navigator.clipboard.writeText(footer.hashtag);
      setCopiedHashtag(true);
      setTimeout(() => setCopiedHashtag(false), 2000);
    }
  };

  return (
    <footer className="relative pt-20 pb-24 sm:pb-28 px-4 sm:px-6 overflow-hidden text-center">
      {/* Corner Florals */}
      <CornerFloral theme={theme} position="bottom-left" className="absolute bottom-0 left-0 w-36 h-36 sm:w-56 sm:h-56 md:w-64 md:h-64 opacity-80" />
      <CornerFloral theme={theme} position="bottom-right" className="absolute bottom-0 right-0 w-36 h-36 sm:w-56 sm:h-56 md:w-64 md:h-64 opacity-80" />

      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
        {/* Monogram Crest */}
        <div
          className={`w-16 h-16 rounded-full border-2 flex items-center justify-center mb-6 shadow-sm ${
            isBlush
              ? 'border-rose-300 bg-white text-[#7e424e]'
              : 'border-emerald-300 bg-white text-[#305335]'
          }`}
        >
          <span className="font-serif-display font-bold text-lg tracking-widest">
            {couple.monogram || `${couple.partnerOne[0]} & ${couple.partnerTwo[0]}`}
          </span>
        </div>

        {/* Thank you title & couple names */}
        <h2
          className={`text-4xl sm:text-5xl md:text-6xl font-script mb-2 ${
            isBlush ? 'text-[#5f2e37]' : 'text-[#2d4d33]'
          }`}
        >
          {couple.partnerOne} & {couple.partnerTwo}
        </h2>

        <p className="text-sm sm:text-base font-serif-body text-gray-700 max-w-lg mx-auto my-3 leading-relaxed">
          {footer.message}
        </p>

        {/* Wedding Hashtag */}
        {footer.hashtag && (
          <div className="my-6">
            <button
              onClick={handleCopyHashtag}
              className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs sm:text-sm font-sans font-semibold tracking-wider transition-all shadow-xs border cursor-pointer ${
                copiedHashtag
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : isBlush
                  ? 'bg-white hover:bg-rose-50 text-[#7a3b46] border-rose-200'
                  : 'bg-white hover:bg-emerald-50 text-[#2b4c2e] border-emerald-200'
              }`}
            >
              <Hash className="w-3.5 h-3.5" />
              <span>{footer.hashtag}</span>
              {copiedHashtag ? (
                <Check className="w-3.5 h-3.5 ml-1" />
              ) : (
                <Copy className="w-3.5 h-3.5 ml-1 opacity-60" />
              )}
            </button>
          </div>
        )}

        <BotanicalDivider theme={theme} className="my-6" />

        {/* Closing Quote */}
        {footer.closingQuote && (
          <p className="text-xs sm:text-sm font-serif-body italic text-gray-500 max-w-md mx-auto mb-6">
            "{footer.closingQuote}"
          </p>
        )}

        <div className="flex items-center justify-center gap-1.5 text-xs font-sans text-gray-400">
          <span>Created with love for our wedding celebration</span>
          <Heart className="w-3 h-3 fill-rose-400 text-rose-400 inline" />
          <span>{footer.copyrightYear || '2026'}</span>
        </div>
      </div>
    </footer>
  );
};
