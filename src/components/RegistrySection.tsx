import React, { useState } from 'react';
import { motion } from 'motion/react';
import { WeddingConfig, ThemeType } from '../types';
import { BotanicalDivider } from './FloralDecorations';
import { Gift, Copy, Check, ExternalLink, Heart, CreditCard } from 'lucide-react';

interface RegistrySectionProps {
  config: WeddingConfig;
  theme: ThemeType;
}

export const RegistrySection: React.FC<RegistrySectionProps> = ({ config, theme }) => {
  const { registry } = config;
  if (!registry.enabled) return null;

  const isBlush = theme === 'blush';
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <section id="registry" className="relative py-20 sm:py-28 px-4 sm:px-6 overflow-hidden">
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
              Honoring the Couple
            </span>
            <h2
              className={`text-4xl sm:text-5xl md:text-6xl font-script mt-2 ${
                isBlush ? 'text-[#5f2e37]' : 'text-[#2d4d33]'
              }`}
            >
              {registry.title || 'Wedding Registry & Gifts'}
            </h2>
            <BotanicalDivider theme={theme} className="my-4" />
            <p className="text-sm sm:text-base font-serif-body text-gray-600 max-w-lg mx-auto">
              {registry.text}
            </p>
          </motion.div>
        </div>

        {/* Registry Items Grid */}
        {registry.items && registry.items.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {registry.items.map((item, idx) => {
              const isBank = item.type === 'bank';
              const itemId = `item-${idx}`;
              const isCopied = copiedId === itemId;

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className={`p-6 sm:p-7 rounded-3xl bg-white/85 backdrop-blur-xs border shadow-sm flex flex-col justify-between ${
                    isBlush ? 'border-rose-100' : 'border-emerald-100'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className={`p-2.5 rounded-2xl ${
                          isBlush ? 'bg-rose-100 text-[#8e4c58]' : 'bg-emerald-100 text-[#305335]'
                        }`}
                      >
                        {isBank ? <CreditCard className="w-5 h-5" /> : <Gift className="w-5 h-5" />}
                      </div>
                      <h3 className="text-lg sm:text-xl font-serif-display font-semibold text-gray-800">
                        {item.title}
                      </h3>
                    </div>

                    {item.note && (
                      <p className="text-xs sm:text-sm font-serif-body text-gray-600 mb-4">
                        {item.note}
                      </p>
                    )}

                    {/* Bank Details View */}
                    {isBank && item.accountNumber && (
                      <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-900/10 mb-4 space-y-1 text-xs sm:text-sm font-sans">
                        {item.bankName && (
                          <p className="text-gray-500">
                            <span className="font-semibold text-gray-700">Bank:</span> {item.bankName}
                          </p>
                        )}
                        {item.accountName && (
                          <p className="text-gray-500">
                            <span className="font-semibold text-gray-700">Account Name:</span> {item.accountName}
                          </p>
                        )}
                        <p className="text-gray-800 font-mono font-bold tracking-wider pt-1">
                          {item.accountNumber}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="pt-2">
                    {isBank && item.accountNumber ? (
                      <button
                        onClick={() => handleCopy(item.accountNumber || '', itemId)}
                        className={`w-full py-2.5 px-4 rounded-xl text-xs font-sans uppercase font-semibold tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer ${
                          isCopied
                            ? 'bg-emerald-600 text-white'
                            : isBlush
                            ? 'bg-rose-50 hover:bg-rose-100 text-[#7a3b46]'
                            : 'bg-emerald-50 hover:bg-emerald-100 text-[#2b4c2e]'
                        }`}
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>Account Number Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            <span>Copy Account Number</span>
                          </>
                        )}
                      </button>
                    ) : item.linkUrl ? (
                      <a
                        href={item.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full py-2.5 px-4 rounded-xl text-xs font-sans uppercase font-semibold tracking-wider flex items-center justify-center gap-2 transition-all ${
                          isBlush
                            ? 'bg-[#d88a8a] hover:bg-[#c47781] text-white'
                            : 'bg-[#5f7a61] hover:bg-[#4d664f] text-white'
                        }`}
                      >
                        <span>Visit Registry</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : null}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
