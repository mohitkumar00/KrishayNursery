"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { 
  MapPin, 
  Clock, 
  Phone, 
  Sparkles, 
  MessageCircle, 
  Navigation,
  CheckCircle,
  Building2 
} from "lucide-react";
import { NURSERY_CONTACT } from "@/data/products";
import { useInquiryBasket } from "@/hooks/useInquiryBasket";
import { getAssetPath } from "@/lib/utils";
import { RevealOnScroll } from "@/components/motion/MotionPrimitives";

export function NurseryVisitSection() {
  const { getWhatsAppInquiryUrl } = useInquiryBasket();
  const [selectedBranchIndex, setSelectedBranchIndex] = useState(0);

  const activeBranch = NURSERY_CONTACT.branches[selectedBranchIndex];

  const galleryPhotos = [
    { src: "/assets/images/krishav/nursery-dadar-1.jpg", caption: "Lush Shaded Greenhouses — Dadar East" },
    { src: "/assets/images/krishav/nursery-dadar-2.jpg", caption: "Hand-Thrown Terracotta Display Walkway" },
    { src: "/assets/images/krishav/nursery-dadar-3.jpg", caption: "Exotic Orchids & Air Purifiers Row" },
    { src: "/assets/images/krishav/nursery-dadar-4.jpg", caption: "Nursery Consultation & Custom Potting Desk" },
  ];

  return (
    <section id="nursery-visit" className="py-20 bg-white border-t border-b border-stone-200/90 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <RevealOnScroll className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-emerald-900 font-bold bg-emerald-100/70 px-3.5 py-1.5 rounded-full border border-emerald-200">
            <Building2 className="w-3.5 h-3.5 text-amber-600" />
            <span>{NURSERY_CONTACT.branches.length} Convenient Mumbai Locations</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-stone-900 tracking-tight">
            Visit Our Mumbai Sanctuaries
          </h2>
          <p className="text-sm text-stone-600 leading-relaxed font-normal">
            Walking through our shaded plant nurseries in Dadar East and Wadala West is an experience in itself. 
            Choose a location below to view directions, parking, and on-site perks.
          </p>
        </RevealOnScroll>

        {/* Branch Selector Tabs */}
        <div className="flex justify-center">
          <div className="inline-flex flex-wrap justify-center gap-1 p-1.5 rounded-3xl sm:rounded-full bg-stone-100 border border-stone-200">
            {NURSERY_CONTACT.branches.map((b, idx) => (
              <button
                key={b.name}
                onClick={() => setSelectedBranchIndex(idx)}
                className={`relative px-5 py-2.5 rounded-full text-xs font-semibold transition-colors duration-200 ${
                  selectedBranchIndex === idx
                    ? "text-[#FAF7F2]"
                    : "text-stone-700 hover:text-stone-950"
                }`}
              >
                {selectedBranchIndex === idx && (
                  <motion.span
                    layoutId="branch-selector-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-emerald-950 shadow-sm"
                  />
                )}
                <span className="relative z-10">{b.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Active Branch Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Branch Particulars */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeBranch.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="lg:col-span-5 bg-[#FAF7F2] rounded-[32px] p-8 shadow-card border border-stone-200/90 flex flex-col justify-between space-y-6"
            >
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-emerald-900 text-amber-300 flex items-center justify-center shadow-sm">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-stone-950">
                    {activeBranch.name}
                  </h3>
                  <span className="text-xs text-emerald-800 font-semibold">{activeBranch.landmark}</span>
                </div>
              </div>

              <div className="space-y-4 text-xs text-stone-600 border-t border-b border-stone-200/80 py-6">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-stone-900 block font-semibold mb-0.5">Physical Address:</strong>
                    <p className="leading-relaxed">{activeBranch.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-stone-900 block font-semibold mb-0.5">Visiting Hours:</strong>
                    <span>{activeBranch.timings}</span>
                    <span className="block text-[11px] text-emerald-800 font-semibold mt-0.5">
                      ✓ Open all 7 days including Sunday &amp; public holidays
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-stone-900 block font-semibold mb-0.5">Direct Desk Call / WhatsApp:</strong>
                    <a href={`tel:${NURSERY_CONTACT.phone}`} className="text-emerald-900 font-bold hover:underline">
                      {NURSERY_CONTACT.phone}
                    </a>
                  </div>
                </div>
              </div>

              {/* Perks Grid */}
              <div className="space-y-2.5">
                <span className="text-[11px] uppercase tracking-wider font-bold text-emerald-900">
                  Complimentary On-Site Nursery Services
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-stone-700 font-medium">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    <span>Free custom pot repotting</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    <span>Live root &amp; soil health check</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    <span>In-person plant pairing</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    <span>Balcony measurement advisory</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Actions */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href={activeBranch.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3.5 px-4 rounded-xl bg-emerald-950 hover:bg-emerald-900 text-[#FAF7F2] text-xs font-semibold flex items-center justify-center gap-2 shadow-sm transition-colors"
              >
                <Navigation className="w-4 h-4 text-amber-300" />
                <span>Navigate via Google Maps</span>
              </a>

              <a
                href={`tel:${NURSERY_CONTACT.phone}`}
                className="py-3.5 px-4 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-stone-800 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-emerald-700" />
                <span>Call Branch</span>
              </a>
            </div>

            </motion.div>
          </AnimatePresence>

          {/* Right Column: Real Nursery Grounds Photo Mosaic */}
          <div className="lg:col-span-7 bg-[#FAF7F2] rounded-[32px] p-6 sm:p-8 shadow-card border border-stone-200/90 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs uppercase tracking-wider font-bold text-stone-700">
                  Actual Nursery Walkways ({activeBranch.name.split("—")[1]?.trim() || "Mumbai"})
                </span>
                <span className="text-xs text-emerald-800 font-semibold">
                  Verified In-Store Photographs
                </span>
              </div>

              {/* 4-Image Grid from Dadar/Wadala */}
              <div className="grid grid-cols-2 gap-4">
                {galleryPhotos.map((photo, i) => (
                  <div key={i} className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-stone-200 shadow-sm">
                    <Image
                      src={getAssetPath(photo.src)}
                      alt={photo.caption}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 50vw, 300px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                    <span className="absolute bottom-2.5 left-2.5 right-2.5 text-[11px] text-white font-medium line-clamp-1">
                      {photo.caption}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Consultation Callout */}
            <div className="mt-6 p-4 rounded-2xl bg-white border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-0.5">
                <span className="text-xs font-bold text-stone-900 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                  <span>Planning to visit us this weekend?</span>
                </span>
                <p className="text-[11px] text-stone-500">
                  Drop us a WhatsApp note to have specific plants or pottery pre-set for your inspection!
                </p>
              </div>

              <a
                href={getWhatsAppInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors inline-flex items-center gap-2"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Reserve Visit on WhatsApp</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
