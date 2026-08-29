import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WeddingConfig, ThemeType, GalleryImage } from '../types';
import { BotanicalDivider } from './FloralDecorations';
import { X, ChevronLeft, ChevronRight, ZoomIn, Heart } from 'lucide-react';

interface GalleryProps {
  config: WeddingConfig;
  theme: ThemeType;
}

export const Gallery: React.FC<GalleryProps> = ({ config, theme }) => {
  const { gallery } = config;
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  if (!gallery.enabled || !gallery.images || gallery.images.length === 0) {
    return null;
  }

  const isBlush = theme === 'blush';

  const openLightbox = (index: number) => {
    setSelectedIdx(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedIdx(null);
    document.body.style.overflow = 'auto';
  };

  const nextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedIdx !== null) {
      setSelectedIdx((selectedIdx + 1) % gallery.images.length);
    }
  };

  const prevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedIdx !== null) {
      setSelectedIdx((selectedIdx - 1 + gallery.images.length) % gallery.images.length);
    }
  };

  return (
    <section id="gallery" className="relative py-20 sm:py-28 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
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
              Captured Memories
            </span>
            <h2
              className={`text-4xl sm:text-5xl md:text-6xl font-script mt-2 ${
                isBlush ? 'text-[#5f2e37]' : 'text-[#2d4d33]'
              }`}
            >
              {gallery.title || 'Our Gallery'}
            </h2>
            <BotanicalDivider theme={theme} className="my-4" />
            {gallery.subtitle && (
              <p className="text-sm sm:text-base font-serif-body text-gray-600 max-w-lg mx-auto">
                {gallery.subtitle}
              </p>
            )}
          </motion.div>
        </div>

        {/* Gallery Masonry / Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {gallery.images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (idx % 3) * 0.1 }}
              onClick={() => openLightbox(idx)}
              className="group relative cursor-pointer overflow-hidden rounded-2xl bg-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="aspect-4/5 sm:aspect-square md:aspect-4/5 overflow-hidden">
                <img
                  src={img.url}
                  alt={img.caption || `Wedding moment ${idx + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
              </div>

              {/* Hover overlay with delicate vignette and caption */}
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-serif-display font-medium leading-tight">
                    {img.caption || `${config.couple.partnerOne} & ${config.couple.partnerTwo}`}
                  </p>
                  <span className="p-1.5 rounded-full bg-white/25 backdrop-blur-xs">
                    <ZoomIn className="w-4 h-4 text-white" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer z-50"
              aria-label="Close image viewer"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Prev button */}
            <button
              onClick={prevImage}
              className="absolute left-3 sm:left-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer z-50"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Next button */}
            <button
              onClick={nextImage}
              className="absolute right-3 sm:right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer z-50"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Current Image */}
            <motion.div
              key={selectedIdx}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[85vh] flex flex-col items-center"
            >
              <img
                src={gallery.images[selectedIdx].url}
                alt={gallery.images[selectedIdx].caption || 'Gallery preview'}
                className="max-h-[75vh] w-auto object-contain rounded-xl shadow-2xl"
              />

              {gallery.images[selectedIdx].caption && (
                <div className="mt-4 text-center">
                  <p className="text-white/90 font-serif-display text-lg">
                    {gallery.images[selectedIdx].caption}
                  </p>
                  <span className="text-xs text-white/50 font-sans mt-1 block">
                    {selectedIdx + 1} of {gallery.images.length}
                  </span>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
