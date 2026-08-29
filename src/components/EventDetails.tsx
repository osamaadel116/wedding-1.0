import React, { useState } from 'react';
import { motion } from 'motion/react';
import { WeddingConfig, ThemeType, EventDetail } from '../types';
import { BotanicalDivider } from './FloralDecorations';
import { createGoogleCalendarUrl, downloadIcsFile } from '../utils/calendar';
import { Calendar, Clock, MapPin, ExternalLink, Sparkles, Shirt, PartyPopper } from 'lucide-react';

interface EventDetailsProps {
  config: WeddingConfig;
  theme: ThemeType;
}

export const EventDetails: React.FC<EventDetailsProps> = ({ config, theme }) => {
  const { events } = config;
  const isBlush = theme === 'blush';
  const coupleNameString = `${config.couple.partnerOne} & ${config.couple.partnerTwo}`;

  return (
    <section id="event-details" className="relative py-20 sm:py-28 px-4 sm:px-6 overflow-hidden">
      {/* Parallax Scenic Venue Backdrop */}
      <div
        className="absolute inset-0 z-0 bg-fixed bg-cover bg-center opacity-10 pointer-events-none"
        style={{
          backgroundImage: `url(${config.hero.heroImage})`
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto">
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
              When & Where
            </span>
            <h2
              className={`text-4xl sm:text-5xl md:text-6xl font-script mt-2 ${
                isBlush ? 'text-[#5f2e37]' : 'text-[#2d4d33]'
              }`}
            >
              Wedding Events
            </h2>
            <BotanicalDivider theme={theme} className="my-4" />
            <p className="text-sm sm:text-base font-serif-body text-gray-600 max-w-xl mx-auto">
              We warmly invite you to join us for our wedding ceremony and the evening banquet celebration.
            </p>
          </motion.div>
        </div>

        {/* Event Cards Grid */}
        <div className={`grid grid-cols-1 ${events.ceremony && events.reception ? 'md:grid-cols-2' : 'max-w-2xl mx-auto'} gap-8 lg:gap-10`}>
          {/* Ceremony Card (if present) */}
          {events.ceremony && (
            <EventCard
              event={events.ceremony}
              type="Ceremony"
              icon="ceremony"
              theme={theme}
              coupleNames={coupleNameString}
              weddingDate={config.weddingDate}
              badgeColor={isBlush ? 'bg-rose-100 text-[#8b424f]' : 'bg-emerald-100 text-[#294c2d]'}
            />
          )}

          {/* Reception Card */}
          {events.reception && (
            <EventCard
              event={events.reception}
              type="Reception"
              icon="reception"
              theme={theme}
              coupleNames={coupleNameString}
              weddingDate={config.weddingDate}
              badgeColor={isBlush ? 'bg-amber-100 text-amber-900' : 'bg-amber-100 text-amber-900'}
            />
          )}
        </div>

        {/* Optional Afterparty Card */}
        {events.afterparty && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-8 max-w-2xl mx-auto"
          >
            <div
              className={`p-6 rounded-2xl bg-white/80 backdrop-blur-xs border text-center shadow-xs ${
                isBlush ? 'border-rose-100' : 'border-emerald-100'
              }`}
            >
              <div className="inline-flex items-center justify-center p-2 rounded-full bg-amber-50 mb-2">
                <PartyPopper className="w-5 h-5 text-amber-600" />
              </div>
              <h3 className="text-xl font-serif-display font-semibold text-gray-800">
                {events.afterparty.title}
              </h3>
              <p className="text-sm font-sans text-gray-600 font-medium mt-1">
                {events.afterparty.venue} • {events.afterparty.time}
              </p>
              {events.afterparty.description && (
                <p className="text-xs font-serif-body text-gray-500 mt-2">
                  {events.afterparty.description}
                </p>
              )}
            </div>
          </motion.div>
        )}

        {/* Interactive Location Map Preview Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-12 sm:mt-16"
        >
          <div
            className={`p-6 sm:p-8 rounded-3xl bg-white/90 backdrop-blur-xs border shadow-md ${
              isBlush ? 'border-rose-200/60' : 'border-emerald-200/60'
            }`}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-sans tracking-[0.2em] uppercase text-gray-500 font-semibold">
                  Location & Directions
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif-display font-semibold text-gray-800 mt-0.5">
                  Savannah Historic District & Estates
                </h3>
                <p className="text-sm font-serif-body text-gray-600 mt-1">
                  Complimentary valet parking will be provided at both venues.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={(events.ceremony || events.reception).mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-sans font-semibold tracking-wider uppercase transition-all shadow-xs ${
                    isBlush
                      ? 'bg-[#d88a8a] hover:bg-[#c47781] text-white'
                      : 'bg-[#5f7a61] hover:bg-[#4d664f] text-white'
                  }`}
                >
                  <MapPin className="w-4 h-4" />
                  <span>Open in Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>
              </div>
            </div>

            {/* Styled Map Frame / Embed visual */}
            <div className="relative w-full h-64 sm:h-80 rounded-2xl overflow-hidden border border-amber-900/10 shadow-inner bg-slate-100">
              <iframe
                title="Wedding Venue Location Map"
                src="https://maps.google.com/maps?q=Savannah,+Georgia+Historic+District&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0 filter saturate-90 contrast-95"
                loading="lazy"
                allowFullScreen
              />
              <div className="absolute bottom-3 left-3 right-3 sm:right-auto bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl text-xs font-sans text-gray-700 shadow-sm border border-black/5 flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span>Venues are located within 12 minutes driving distance of each other</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

interface EventCardProps {
  event: EventDetail;
  type: string;
  icon: 'ceremony' | 'reception';
  theme: ThemeType;
  coupleNames: string;
  weddingDate: string;
  badgeColor: string;
}

const EventCard: React.FC<EventCardProps> = ({
  event,
  type,
  icon,
  theme,
  coupleNames,
  weddingDate,
  badgeColor
}) => {
  const isBlush = theme === 'blush';

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="flex flex-col h-full"
    >
      <div
        className={`flex-1 flex flex-col justify-between p-6 sm:p-8 rounded-3xl bg-white/85 backdrop-blur-xs border shadow-md hover:shadow-lg transition-all duration-300 ${
          isBlush ? 'border-rose-100' : 'border-emerald-100'
        }`}
      >
        <div>
          {/* Header Badge */}
          <div className="flex items-center justify-between mb-4">
            <span
              className={`px-3 py-1 rounded-full text-xs font-sans font-bold tracking-widest uppercase ${badgeColor}`}
            >
              {type}
            </span>
            <span className="text-xs font-sans text-gray-500 font-medium">
              {event.dateString || 'Saturday, Oct 24, 2026'}
            </span>
          </div>

          <h3
            className={`text-2xl sm:text-3xl font-serif-display font-semibold mb-2 ${
              isBlush ? 'text-[#4a3434]' : 'text-[#283629]'
            }`}
          >
            {event.title}
          </h3>

          <div className="space-y-3.5 my-5 text-sm sm:text-base">
            {/* Time */}
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-amber-50 text-amber-700 shrink-0 mt-0.5">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-xs font-sans uppercase tracking-wider text-gray-500 font-medium">
                  Time
                </span>
                <span className="font-serif-display font-semibold text-gray-800">
                  {event.time}
                </span>
              </div>
            </div>

            {/* Venue & Address */}
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-amber-50 text-amber-700 shrink-0 mt-0.5">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-xs font-sans uppercase tracking-wider text-gray-500 font-medium">
                  Venue
                </span>
                <span className="font-serif-display font-semibold text-gray-800 block">
                  {event.venue}
                </span>
                <span className="text-xs sm:text-sm text-gray-600 font-serif-body">
                  {event.address}
                </span>
              </div>
            </div>

            {/* Dress Code */}
            {event.dressCode && (
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-amber-50 text-amber-700 shrink-0 mt-0.5">
                  <Shirt className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-xs font-sans uppercase tracking-wider text-gray-500 font-medium">
                    Attire
                  </span>
                  <span className="text-xs sm:text-sm font-sans font-medium text-gray-700">
                    {event.dressCode}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Description */}
          {event.description && (
            <p className="text-xs sm:text-sm font-serif-body text-gray-600 italic bg-amber-50/50 p-3.5 rounded-xl border border-amber-900/5 mb-6">
              "{event.description}"
            </p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="pt-4 border-t border-amber-900/10 flex flex-wrap gap-2.5">
          <a
            href={event.mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-sans font-semibold tracking-wider uppercase transition-colors ${
              isBlush
                ? 'bg-rose-50 hover:bg-rose-100 text-[#7a3b46]'
                : 'bg-emerald-50 hover:bg-emerald-100 text-[#2b4c2e]'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>Directions</span>
          </a>

          <button
            onClick={() => downloadIcsFile(event, coupleNames, weddingDate)}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-sans font-semibold tracking-wider uppercase bg-gray-50 hover:bg-gray-100 text-gray-700 transition-colors cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Add to Calendar</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};
