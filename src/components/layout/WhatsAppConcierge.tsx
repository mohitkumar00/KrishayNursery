"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X, Sparkles } from "lucide-react";
import { useInquiryBasket } from "@/hooks/useInquiryBasket";
import { NURSERY_CONTACT } from "@/data/products";

export function WhatsAppConcierge() {
  const [bubbleDismissed, setBubbleDismissed] = useState(false);
  const { getWhatsAppInquiryUrl } = useInquiryBasket();

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-none">
      
      {/* Friendly Floating Greeting Bubble */}
      <AnimatePresence>
        {!bubbleDismissed && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="pointer-events-auto max-w-xs bg-white rounded-2xl p-4 shadow-elevated border border-cream-300 text-charcoal relative group"
          >
          <button
            onClick={() => setBubbleDismissed(true)}
            className="absolute -top-2 -left-2 p-1 rounded-full bg-cream-200 hover:bg-cream-300 text-charcoal-muted shadow-sm transition-colors"
            aria-label="Dismiss greeting"
          >
            <X className="w-3.5 h-3.5" />
          </button>

          <div className="flex items-start gap-3">
            <div className="relative w-8 h-8 rounded-full bg-forest-800 text-white flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-terracotta-300" />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full animate-ping" />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full" />
            </div>

            <div className="space-y-1">
              <p className="text-xs font-bold text-forest-950 flex items-center gap-1.5">
                <span>Botanist Concierge</span>
                <span className="text-[10px] font-normal text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-full border border-emerald-200">
                  Online
                </span>
              </p>
              <p className="text-[11px] text-charcoal-muted leading-relaxed">
                Unsure which plant fits your balcony&apos;s sunlight? Share a quick photo on WhatsApp for instant guidance.
              </p>
              <a
                href={getWhatsAppInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800 pt-1 underline decoration-emerald-300 hover:decoration-emerald-600"
              >
                <span>Start Direct Chat</span>
                <span>→</span>
              </a>
            </div>
          </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary Floating Action Pill */}
      <a
        href={getWhatsAppInquiryUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto group relative flex items-center gap-3 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-float hover:shadow-2xl transition-all duration-300 active:scale-95"
        aria-label="Chat with Botanist on WhatsApp"
      >
        <div className="relative">
          <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-white rounded-full" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-300 rounded-full animate-ping" />
        </div>

        <span className="text-xs font-bold tracking-wide hidden sm:inline">
          Inquire on WhatsApp
        </span>
      </a>

    </div>
  );
}
