import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WeddingConfig, ThemeType } from '../types';
import { audioManager } from '../utils/audio';
import { Volume2, VolumeX, Play, Pause, Disc3, Music, ChevronUp, ChevronDown } from 'lucide-react';

interface MusicPlayerProps {
  config: WeddingConfig;
  theme: ThemeType;
  autoStarted?: boolean;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ config, theme, autoStarted }) => {
  const { music } = config;
  const isBlush = theme === 'blush';

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isExpanded, setIsExpanded] = useState(false);
  const [usingFallback, setUsingFallback] = useState(false);

  useEffect(() => {
    // Initialize audio with config
    audioManager.init(music.src, 0.5);

    const unsubscribe = audioManager.subscribe((playing, muted, fallback) => {
      setIsPlaying(playing);
      setIsMuted(muted);
      setUsingFallback(fallback);
    });

    return () => {
      unsubscribe();
    };
  }, [music.src]);

  const handleTogglePlay = () => {
    audioManager.togglePlay();
  };

  const handleToggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    audioManager.toggleMute();
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    audioManager.setVolume(val);
  };

  return (
    <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end">
      {/* Expanded Controls Popover */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className={`mb-3 p-4 rounded-2xl bg-white/95 backdrop-blur-md shadow-xl border w-64 text-left ${
              isBlush ? 'border-rose-200' : 'border-emerald-200'
            }`}
          >
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="overflow-hidden">
                <p className="text-xs font-sans tracking-widest uppercase font-semibold text-gray-400">
                  Background Music
                </p>
                <h4 className="text-sm font-serif-display font-semibold text-gray-800 truncate">
                  {music.title || 'Romantic Wedding Waltz'}
                </h4>
                {music.artist && (
                  <p className="text-xs font-serif-body text-gray-500 truncate">
                    {music.artist}
                  </p>
                )}
              </div>
              <button
                onClick={() => setIsExpanded(false)}
                className="p-1 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                aria-label="Collapse music player"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            {/* Volume Slider */}
            <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
              <button
                onClick={handleToggleMute}
                className="p-1.5 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
                aria-label={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? <VolumeX className="w-4 h-4 text-rose-500" /> : <Volume2 className="w-4 h-4 text-amber-600" />}
              </button>

              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
                aria-label="Volume slider"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Vinyl Disc Button */}
      <div className="flex items-center gap-2">
        <button
          id="music-disc-toggle-btn"
          onClick={handleTogglePlay}
          className={`group relative flex items-center justify-center p-3 rounded-full shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95 cursor-pointer ${
            isBlush
              ? 'bg-linear-to-r from-[#4a3434] via-[#3a2222] to-[#291414] text-white border border-rose-300/40 shadow-rose-950/20'
              : 'bg-linear-to-r from-[#283629] via-[#1e2a1f] to-[#141d15] text-white border border-emerald-300/40 shadow-emerald-950/20'
          }`}
          title={isPlaying ? 'Pause Background Music' : 'Play Background Music'}
          aria-label={isPlaying ? 'Pause Background Music' : 'Play Background Music'}
        >
          {/* Vinyl Disc Grooves SVG */}
          <div
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center relative overflow-hidden ${
              isPlaying && !isMuted ? 'animate-spin-disc' : ''
            }`}
          >
            {/* Vinyl record grooves */}
            <div className="absolute inset-0 rounded-full border border-white/10" />
            <div className="absolute inset-1 rounded-full border border-white/15" />
            <div className="absolute inset-2 rounded-full border border-white/20" />

            {/* Center label */}
            <div
              className={`w-4 h-4 rounded-full flex items-center justify-center ${
                isBlush ? 'bg-[#d88a8a]' : 'bg-[#5f7a61]'
              }`}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-black" />
            </div>
          </div>

          {/* Center Play/Pause Overlay Icon on Hover */}
          <div className="absolute inset-0 rounded-full bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            {isPlaying ? (
              <Pause className="w-4 h-4 text-white" />
            ) : (
              <Play className="w-4 h-4 text-white ml-0.5" />
            )}
          </div>

          {/* Equalizer animation bars indicator when playing */}
          {isPlaying && !isMuted && (
            <div className="absolute -top-1 -right-1 flex items-end gap-0.5 h-3.5 px-1 py-0.5 bg-amber-500 rounded-full">
              <span className="w-0.5 h-2 bg-white rounded-full animate-pulse" />
              <span className="w-0.5 h-3 bg-white rounded-full animate-pulse delay-75" />
              <span className="w-0.5 h-1.5 bg-white rounded-full animate-pulse delay-150" />
            </div>
          )}
        </button>

        {/* Small expand / info toggle pill */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className={`p-2 rounded-full bg-white/90 backdrop-blur-xs shadow-md border text-gray-600 hover:text-gray-900 transition-all cursor-pointer ${
            isBlush ? 'border-rose-100 hover:bg-rose-50' : 'border-emerald-100 hover:bg-emerald-50'
          }`}
          title="Audio details and volume"
          aria-label="Expand music controls"
        >
          {isExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
        </button>
      </div>
    </div>
  );
};
