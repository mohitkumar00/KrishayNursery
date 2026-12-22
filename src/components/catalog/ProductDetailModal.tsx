"use client";

import React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { 
  X, 
  Sun, 
  Droplets, 
  ShieldCheck, 
  Sparkles, 
  Leaf, 
  MessageCircle, 
  Plus, 
  Check,
  CheckCircle2,
  Package
} from "lucide-react";
import { useInquiryBasket } from "@/hooks/useInquiryBasket";
import { getAssetPath } from "@/lib/utils";

export function ProductDetailModal() {
  const { 
    selectedProductForModal, 
    closeProductModal, 
    addItem, 
    items, 
    getWhatsAppInquiryUrl 
  } = useInquiryBasket();

  const product = selectedProductForModal;
  const isAlreadyInBasket = product ? items.some((item) => item.product.id === product.id) : false;

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeProductModal}
            className="fixed inset-0 bg-forest-950/70 backdrop-blur-sm"
          />

          {/* Modal Dialog Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-cream-200 overflow-hidden z-10 max-h-[90vh] flex flex-col md:flex-row"
          >
        
        {/* Close Button */}
        <button
          onClick={closeProductModal}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-white/80 hover:bg-white text-charcoal shadow-md backdrop-blur-md transition-colors"
          aria-label="Close details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column: Image & Feature Badges */}
        <div className="relative w-full md:w-5/12 h-64 md:h-auto min-h-[300px] bg-cream-100 shrink-0">
          <Image
            src={getAssetPath(product.image)}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 400px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950/60 via-transparent to-transparent md:hidden" />
          
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2 pointer-events-none">
            {product.environment && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-forest-900/90 text-white shadow-md backdrop-blur-md">
                <span>
                  {product.environment === "indoor"
                    ? "🏠 Indoor"
                    : product.environment === "outdoor"
                    ? "☀️ Outdoor"
                    : "🌿 Indoor & Outdoor"}
                </span>
              </span>
            )}
            {product.vastuApproved && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-amber-500 text-white shadow-md">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Vastu Approved</span>
              </span>
            )}
            {product.petFriendly && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-emerald-600 text-white shadow-md">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Pet-Safe Non-Toxic</span>
              </span>
            )}
          </div>
        </div>

        {/* Right Column: Detailed Product Specifications & Care Guide */}
        <div className="p-6 sm:p-8 flex-1 overflow-y-auto space-y-6">
          
          {/* Header Specs */}
          <div>
            <div className="flex items-center justify-between text-xs text-charcoal-muted mb-1">
              <span className="uppercase tracking-widest font-bold text-forest-700">
                {product.subCategory}
              </span>
              <span className="font-mono bg-cream-100 px-2 py-0.5 rounded text-charcoal">
                {product.sku}
              </span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest-950">
              {product.name}
            </h2>

            {product.botanicalName && (
              <p className="font-serif italic text-sm text-charcoal-muted mt-0.5">
                {product.botanicalName}
              </p>
            )}

            <div className="mt-3 flex items-baseline gap-3">
              <span className="font-serif text-2xl font-bold text-forest-900">
                {product.priceLabel}
              </span>
              <span className="text-xs text-charcoal-muted">
                (Personalized consultation & stock reservation)
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h4 className="text-xs uppercase tracking-wider font-bold text-charcoal">
              Overview & Character
            </h4>
            <p className="text-sm text-charcoal-muted leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Pot pairing or specs */}
          {product.potPairingAdvice && (
            <div className="p-3.5 rounded-2xl bg-cream-100 border border-cream-300/80 flex items-start gap-3">
              <Package className="w-5 h-5 text-terracotta-600 shrink-0 mt-0.5" />
              <div className="text-xs">
                <strong className="text-forest-900 block font-semibold mb-0.5">
                  Planter Pairing Recommendation:
                </strong>
                <span className="text-charcoal-muted">{product.potPairingAdvice}</span>
              </div>
            </div>
          )}

          {/* Botanical Care Guide (if plant) */}
          {product.careGuide && (
            <div className="space-y-3 pt-2">
              <h4 className="text-xs uppercase tracking-wider font-bold text-forest-800 flex items-center gap-1.5">
                <Leaf className="w-4 h-4 text-forest-600" />
                <span>Horticultural Care Guide</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/60">
                  <span className="font-bold text-amber-900 block mb-1 flex items-center gap-1">
                    <Sun className="w-3.5 h-3.5 text-amber-600" />
                    <span>Sunlight & Exposure</span>
                  </span>
                  <p className="text-amber-800/90 leading-relaxed">
                    {product.careGuide.sunlight}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-sky-50/70 border border-sky-200/60">
                  <span className="font-bold text-sky-900 block mb-1 flex items-center gap-1">
                    <Droplets className="w-3.5 h-3.5 text-sky-600" />
                    <span>Hydration & Watering</span>
                  </span>
                  <p className="text-sky-800/90 leading-relaxed">
                    {product.careGuide.watering}
                  </p>
                </div>

                <div className="sm:col-span-2 p-3 rounded-xl bg-forest-50/70 border border-forest-200/60">
                  <span className="font-bold text-forest-900 block mb-1">
                    Soil, Nutrition & Pro Advice:
                  </span>
                  <p className="text-forest-800/90 leading-relaxed mb-1">
                    {product.careGuide.soilAndFertilizer}
                  </p>
                  <p className="text-[11px] text-terracotta-700 italic">
                    💡 Pro Tip: {product.careGuide.proTip}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Modal Action Footer */}
          <div className="pt-4 border-t border-cream-200 flex flex-col sm:flex-row items-center gap-3">
            <button
              onClick={() => addItem(product)}
              className={`w-full sm:w-1/2 py-3.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all active:scale-95 ${
                isAlreadyInBasket
                  ? "bg-forest-100 text-forest-800 border border-forest-300"
                  : "bg-cream-100 hover:bg-cream-200 text-forest-950 border border-cream-300"
              }`}
            >
              {isAlreadyInBasket ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-forest-700" />
                  <span>Added to Inquiry List</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4 text-forest-700" />
                  <span>Add to Inquiry List</span>
                </>
              )}
            </button>

            <a
              href={getWhatsAppInquiryUrl(product)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-1/2 py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-soft transition-all active:scale-95"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Inquire on WhatsApp</span>
            </a>
          </div>

          </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
