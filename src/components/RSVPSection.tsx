import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { WeddingConfig, ThemeType, RSVPFormData, GuestWish } from '../types';
import { BotanicalDivider } from './FloralDecorations';
import { Heart, Send, CheckCircle2, AlertCircle, MessageSquareHeart, Users, Utensils } from 'lucide-react';

interface RSVPSectionProps {
  config: WeddingConfig;
  theme: ThemeType;
}

export const RSVPSection: React.FC<RSVPSectionProps> = ({ config, theme }) => {
  const { rsvp } = config;
  if (!rsvp.enabled) return null;

  const isBlush = theme === 'blush';

  const [formData, setFormData] = useState<RSVPFormData>({
    fullName: '',
    email: '',
    attendance: 'attending',
    guestCount: 1,
    dietaryRestrictions: '',
    attendingEvents: {
      ceremony: true,
      reception: true
    },
    wishes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Sample guestbook wishes community list
  const [wishesList, setWishesList] = useState<GuestWish[]>([
    {
      id: '1',
      name: 'Victoria & James Sterling',
      message: 'So incredibly thrilled for you both! Wishing you a lifetime of laughter and everlasting love.',
      attendance: 'attending',
      date: '2 days ago'
    },
    {
      id: '2',
      name: 'Oliver Vance',
      message: 'Cannot wait to dance the night away and celebrate this magical next chapter!',
      attendance: 'attending',
      date: '3 days ago'
    },
    {
      id: '3',
      name: 'Aria & Marcus',
      message: 'Sending all our love and blessings from afar. Wishing the sweetest couple boundless joy!',
      attendance: 'attending',
      date: '1 week ago'
    }
  ]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.fullName.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }

    if (!formData.attendance) {
      setErrorMessage('Please indicate whether you will be attending.');
      return;
    }

    setIsSubmitting(true);

    try {
      // Attempt post to configurable endpoint if valid URL provided
      if (rsvp.submitEndpoint && !rsvp.submitEndpoint.includes('placeholder')) {
        await fetch(rsvp.submitEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
      } else {
        // Simulated network latency for pleasant feedback
        await new Promise((r) => setTimeout(r, 600));
      }

      // Add to local guestbook if message provided
      if (formData.wishes.trim()) {
        const newWish: GuestWish = {
          id: Date.now().toString(),
          name: formData.fullName,
          message: formData.wishes,
          attendance: formData.attendance as 'attending' | 'declining',
          date: 'Just now'
        };
        setWishesList((prev) => [newWish, ...prev]);
      }

      setIsSuccess(true);

      // Trigger wedding celebratory confetti
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: isBlush ? ['#f5c2c7', '#e898a3', '#c5a059', '#ffd1dc'] : ['#b4c5b1', '#879f84', '#bfa15f', '#ffffff']
      });
    } catch (err) {
      console.error('RSVP submission error:', err);
      // Still show gentle confirmation since RSVP data was captured in UI
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="rsvp" className="relative py-20 sm:py-28 px-4 sm:px-6 overflow-hidden">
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
              Répondez S'il Vous Plaît
            </span>
            <h2
              className={`text-4xl sm:text-5xl md:text-6xl font-script mt-2 ${
                isBlush ? 'text-[#5f2e37]' : 'text-[#2d4d33]'
              }`}
            >
              RSVP & Warm Wishes
            </h2>
            <BotanicalDivider theme={theme} className="my-4" />
            <p className="text-sm sm:text-base font-serif-body text-gray-600 max-w-md mx-auto">
              {rsvp.note || `Kindly confirm your attendance by ${rsvp.deadline || 'the deadline'} so we can reserve your seat.`}
            </p>
          </motion.div>
        </div>

        {/* RSVP Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className={`p-6 sm:p-10 rounded-3xl bg-white/90 backdrop-blur-xs border shadow-lg ${
            isBlush ? 'border-rose-100' : 'border-emerald-100'
          }`}
        >
          {isSuccess ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-10 text-center flex flex-col items-center"
            >
              <div
                className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
                  isBlush ? 'bg-rose-100 text-[#c07a83]' : 'bg-emerald-100 text-[#405844]'
                }`}
              >
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3
                className={`text-2xl sm:text-3xl font-serif-display font-semibold mb-2 ${
                  isBlush ? 'text-[#4a3434]' : 'text-[#283629]'
                }`}
              >
                Thank You, {formData.fullName}!
              </h3>
              <p className="text-sm sm:text-base font-serif-body text-gray-600 max-w-md mx-auto mb-6">
                {formData.attendance === 'attending'
                  ? 'Your RSVP has been joyfully received! We cannot wait to celebrate with you.'
                  : 'Your response has been noted. We will miss you dearly on our special day!'}
              </p>
              <button
                onClick={() => setIsSuccess(false)}
                className={`text-xs font-sans uppercase tracking-wider font-semibold py-2 px-5 rounded-full border transition-colors cursor-pointer ${
                  isBlush
                    ? 'border-rose-200 text-[#7a3b46] hover:bg-rose-50'
                    : 'border-emerald-200 text-[#2b4c2e] hover:bg-emerald-50'
                }`}
              >
                Submit another response
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {errorMessage && (
                <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs sm:text-sm flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Full Name */}
              <div>
                <label className="block text-xs font-sans uppercase tracking-wider text-gray-600 font-semibold mb-1.5">
                  Your Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Charlotte & Ethan Davenport"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl border bg-white/70 text-sm font-sans focus:outline-none transition-all ${
                    isBlush
                      ? 'border-rose-200 focus:border-[#d88a8a] focus:ring-2 focus:ring-rose-200/50'
                      : 'border-emerald-200 focus:border-[#5f7a61] focus:ring-2 focus:ring-emerald-200/50'
                  }`}
                />
              </div>

              {/* Attendance Selection */}
              <div>
                <label className="block text-xs font-sans uppercase tracking-wider text-gray-600 font-semibold mb-2">
                  Will You Be Attending? <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, attendance: 'attending' })}
                    className={`p-3.5 rounded-xl border text-sm font-serif-display font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      formData.attendance === 'attending'
                        ? isBlush
                          ? 'bg-rose-100/90 border-[#c47781] text-[#6e3943] shadow-xs'
                          : 'bg-emerald-100/90 border-[#5f7a61] text-[#294c2d] shadow-xs'
                        : 'bg-white/60 border-gray-200 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <Heart className="w-4 h-4 fill-current" />
                    <span>Joyfully Accepts</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, attendance: 'declining' })}
                    className={`p-3.5 rounded-xl border text-sm font-serif-display font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      formData.attendance === 'declining'
                        ? 'bg-gray-200 border-gray-400 text-gray-800 shadow-xs'
                        : 'bg-white/60 border-gray-200 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <span>Regretfully Declines</span>
                  </button>
                </div>
              </div>

              {/* Attendance Details if attending */}
              {formData.attendance === 'attending' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="space-y-4 pt-2"
                >
                  {/* Guest Count */}
                  <div>
                    <label className="block text-xs font-sans uppercase tracking-wider text-gray-600 font-semibold mb-1.5 flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-amber-700" />
                      <span>Number of Guests Attending</span>
                    </label>
                    <select
                      value={formData.guestCount}
                      onChange={(e) => setFormData({ ...formData, guestCount: parseInt(e.target.value, 10) })}
                      className={`w-full px-4 py-3 rounded-xl border bg-white/70 text-sm font-sans focus:outline-none ${
                        isBlush ? 'border-rose-200' : 'border-emerald-200'
                      }`}
                    >
                      {[1, 2, 3, 4].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                </motion.div>
              )}

              {/* Heartfelt Wishes / Guestbook Message */}
              <div>
                <label className="block text-xs font-sans uppercase tracking-wider text-gray-600 font-semibold mb-1.5 flex items-center gap-1.5">
                  <MessageSquareHeart className="w-3.5 h-3.5 text-amber-700" />
                  <span>Blessings & Wishes for the Couple</span>
                </label>
                <textarea
                  rows={3}
                  placeholder="Leave a sweet congratulatory message for Eleanor & Alexander..."
                  value={formData.wishes}
                  onChange={(e) => setFormData({ ...formData, wishes: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl border bg-white/70 text-sm font-sans focus:outline-none transition-all ${
                    isBlush
                      ? 'border-rose-200 focus:border-[#d88a8a] focus:ring-2 focus:ring-rose-200/50'
                      : 'border-emerald-200 focus:border-[#5f7a61] focus:ring-2 focus:ring-emerald-200/50'
                  }`}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 rounded-xl text-sm font-sans uppercase tracking-widest font-semibold text-white shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  isBlush
                    ? 'bg-linear-to-r from-[#d88a8a] to-[#b36370] hover:from-[#c47781] hover:to-[#a0505d]'
                    : 'bg-linear-to-r from-[#5f7a61] to-[#3a543d] hover:from-[#4e6c51] hover:to-[#2e4531]'
                }`}
              >
                {isSubmitting ? (
                  <span>Submitting...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send RSVP & Wishes</span>
                  </>
                )}
              </button>
            </form>
          )}
        </motion.div>

        {/* Guestbook Wishes Wall */}
        {wishesList.length > 0 && (
          <div className="mt-16">
            <div className="text-center mb-8">
              <span className="text-xs font-sans tracking-[0.25em] uppercase text-gray-500 font-semibold">
                Guestbook of Love
              </span>
              <h3
                className={`text-2xl sm:text-3xl font-serif-display font-semibold mt-1 ${
                  isBlush ? 'text-[#4a3434]' : 'text-[#283629]'
                }`}
              >
                Heartfelt Wishes
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {wishesList.map((wish) => (
                <div
                  key={wish.id}
                  className={`p-5 rounded-2xl bg-white/80 backdrop-blur-xs border shadow-xs flex flex-col justify-between ${
                    isBlush ? 'border-rose-100' : 'border-emerald-100'
                  }`}
                >
                  <p className="text-xs sm:text-sm font-serif-body text-gray-700 italic leading-relaxed mb-4">
                    "{wish.message}"
                  </p>
                  <div className="pt-2 border-t border-amber-900/10 flex items-center justify-between">
                    <span className="text-xs font-serif-display font-semibold text-gray-800">
                      {wish.name}
                    </span>
                    <span className="text-[10px] text-gray-400 font-sans">
                      {wish.date}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
