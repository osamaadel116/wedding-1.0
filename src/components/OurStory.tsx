import React from 'react';
import { motion } from 'motion/react';
import { WeddingConfig, ThemeType } from '../types';
import { BotanicalDivider } from './FloralDecorations';
import { Heart, Sparkles } from 'lucide-react';

interface OurStoryProps {
  config: WeddingConfig;
  theme: ThemeType;
}

export const OurStory: React.FC<OurStoryProps> = ({ config, theme }) => {
  const { ourStory } = config;
  if (!ourStory.enabled) return null;

  const isBlush = theme === 'blush';

  return (
    <section id="our-story" className="relative py-20 sm:py-28 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span
              className={`text-xs font-sans tracking-[0.3em] uppercase font-semibold ${
                isBlush ? 'text-amber-800/80' : 'text-[#4d634f]'
              }`}
            >
              How It All Began
            </span>
            <h2
              className={`text-4xl sm:text-5xl md:text-6xl font-script mt-2 ${
                isBlush ? 'text-[#5f2e37]' : 'text-[#2d4d33]'
              }`}
            >
              {ourStory.title || 'Our Love Story'}
            </h2>
            <BotanicalDivider theme={theme} className="my-4" />
          </motion.div>
        </div>

        {/* Narrative & Photo Card */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center mb-16 sm:mb-20">
          {/* Photo with vintage Polaroid / gold border effect */}
          {ourStory.photo && (
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="md:col-span-5 flex justify-center"
            >
              <div className="relative group max-w-xs sm:max-w-sm w-full">
                {/* Decorative border frame */}
                <div
                  className={`absolute -inset-2.5 rounded-2xl border transition-transform duration-500 group-hover:scale-102 ${
                    isBlush ? 'border-rose-200/80' : 'border-emerald-200/80'
                  }`}
                />
                <div className="relative p-2.5 rounded-xl bg-white shadow-lg border border-amber-900/10 overflow-hidden">
                  <img
                    src={ourStory.photo}
                    alt={`${config.couple.partnerOne} and ${config.couple.partnerTwo}`}
                    className="w-full h-80 sm:h-96 object-cover rounded-lg transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="pt-3 pb-1 px-1 text-center">
                    <span className="font-script text-2xl text-amber-800/80">
                      {config.couple.partnerOne} & {config.couple.partnerTwo}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Narrative Text */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={ourStory.photo ? 'md:col-span-7' : 'md:col-span-12 text-center max-w-2xl mx-auto'}
          >
            <div
              className={`p-6 sm:p-8 rounded-2xl bg-white/70 backdrop-blur-xs border shadow-sm ${
                isBlush ? 'border-rose-100' : 'border-emerald-100'
              }`}
            >
              <p
                className={`text-base sm:text-lg font-serif-body leading-relaxed text-justify sm:text-left ${
                  isBlush ? 'text-[#4a3434]' : 'text-[#283629]'
                }`}
              >
                {ourStory.text}
              </p>

              {ourStory.quote && (
                <div className="mt-6 pt-6 border-t border-amber-900/10">
                  <blockquote
                    className={`italic font-serif-display text-base sm:text-lg ${
                      isBlush ? 'text-[#7e4f58]' : 'text-[#3e5641]'
                    }`}
                  >
                    {ourStory.quote}
                  </blockquote>
                  {ourStory.quoteAuthor && (
                    <cite className="block text-xs font-sans tracking-widest uppercase text-gray-500 mt-2 not-italic">
                      — {ourStory.quoteAuthor}
                    </cite>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Milestones Timeline */}
        {ourStory.milestones && ourStory.milestones.length > 0 && (
          <div className="mt-12 sm:mt-16">
            <div className="text-center mb-10">
              <span className="text-xs font-sans tracking-[0.25em] uppercase text-gray-500 font-semibold">
                Chapters in Our Journey
              </span>
            </div>

            <div className="relative">
              {/* Center Line */}
              <div
                className={`absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 ${
                  isBlush ? 'bg-rose-200/70' : 'bg-emerald-200/70'
                }`}
              />

              <div className="space-y-12 sm:space-y-16">
                {ourStory.milestones.map((item, idx) => {
                  const isEven = idx % 2 === 0;
                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: idx * 0.1 }}
                      className={`relative flex flex-col md:flex-row items-start md:items-center ${
                        isEven ? 'md:flex-row-reverse' : ''
                      }`}
                    >
                      {/* Milestone Center Node Badge */}
                      <div
                        className={`absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full border-2 bg-white flex items-center justify-center shadow-md z-10 ${
                          isBlush ? 'border-[#d88a8a] text-[#c07a83]' : 'border-[#5f7a61] text-[#405844]'
                        }`}
                      >
                        <Heart className="w-3.5 h-3.5 fill-current" />
                      </div>

                      {/* Content Box */}
                      <div className="ml-12 md:ml-0 md:w-1/2 px-2 sm:px-6">
                        <div
                          className={`p-5 sm:p-6 rounded-2xl bg-white/80 backdrop-blur-xs border shadow-sm hover:shadow-md transition-shadow ${
                            isBlush ? 'border-rose-100' : 'border-emerald-100'
                          } ${isEven ? 'md:text-left' : 'md:text-right'}`}
                        >
                          <span
                            className={`inline-block text-xs font-sans font-bold tracking-widest uppercase mb-1 px-2.5 py-0.5 rounded-full ${
                              isBlush ? 'bg-rose-100 text-[#8e4c58]' : 'bg-emerald-100 text-[#305335]'
                            }`}
                          >
                            {item.yearOrDate}
                          </span>
                          <h3
                            className={`text-xl sm:text-2xl font-serif-display font-semibold my-1 ${
                              isBlush ? 'text-[#4a3434]' : 'text-[#283629]'
                            }`}
                          >
                            {item.title}
                          </h3>
                          <p className="text-sm font-serif-body text-gray-600 mt-1 leading-relaxed">
                            {item.description}
                          </p>
                          {item.image && (
                            <img
                              src={item.image}
                              alt={item.title}
                              className="mt-3 w-full h-36 object-cover rounded-lg"
                              loading="lazy"
                            />
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
