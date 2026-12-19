"use client";

import React from "react";
import Image from "next/image";
import { 
  Sprout, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageCircle, 
  ShieldCheck, 
  Heart,
  ArrowUpRight,
  Youtube
} from "lucide-react";
import { NURSERY_CONTACT } from "@/data/products";
import { useInquiryBasket } from "@/hooks/useInquiryBasket";
import { getAssetPath } from "@/lib/utils";
import { RevealOnScroll } from "@/components/motion/MotionPrimitives";

export function Footer() {
  const { getWhatsAppInquiryUrl } = useInquiryBasket();

  return (
    <footer className="bg-emerald-950 text-stone-300 border-t border-emerald-900 mt-24">
      {/* Upper reassurance banner */}
      <div className="border-b border-emerald-900/80 bg-emerald-900/40 py-10 px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-800/80 flex items-center justify-center shrink-0 border border-emerald-700/50">
              <Sprout className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <h4 className="font-serif text-lg font-bold text-white">Acclimatized Native &amp; Tropical Flora</h4>
              <p className="text-xs text-stone-300 mt-1 leading-relaxed">
                Nurtured and hardened in local Mumbai weather conditions for maximum resilience in high-rise balconies.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-800/80 flex items-center justify-center shrink-0 border border-emerald-700/50">
              <MessageCircle className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <h4 className="font-serif text-lg font-bold text-white">WhatsApp Direct Advisory</h4>
              <p className="text-xs text-stone-300 mt-1 leading-relaxed">
                Share photos/videos of your balcony or living space; our botanists recommend the ideal plants &amp; pottery.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-800/80 flex items-center justify-center shrink-0 border border-emerald-700/50">
              <ShieldCheck className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <h4 className="font-serif text-lg font-bold text-white">2 Physical Mumbai Sanctuaries</h4>
              <p className="text-xs text-stone-300 mt-1 leading-relaxed">
                Visit our walk-in green spaces in Dadar East and Wadala West with dedicated free repotting services.
              </p>
            </div>
          </div>
        </RevealOnScroll>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Bio */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full bg-white p-1 flex items-center justify-center overflow-hidden">
                <Image
                  src={getAssetPath("/assets/images/krishav/logo.png")}
                  alt="Krishav Nursery Logo"
                  width={34}
                  height={34}
                  className="object-contain"
                />
              </div>
              <span className="font-serif text-2xl font-bold text-white tracking-tight">
                Krishav Nursery
              </span>
            </div>
            <p className="text-xs text-stone-300 leading-relaxed pr-6">
              Mumbai&apos;s celebrated botanical nursery curating resilient flowering flora, exotic orchids, 
              rare statement indoor aroids, handcrafted terracotta pottery, and scientifically balanced soil mixes.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={getWhatsAppInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold tracking-wide transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp: {NURSERY_CONTACT.phone}</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
              </a>

              <a
                href="#youtube-section"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-800/80 hover:bg-red-700 text-white text-xs font-semibold tracking-wide transition-colors"
              >
                <Youtube className="w-4 h-4" />
                <span>Video Guides</span>
              </a>
            </div>
          </div>

          {/* Quick Categories */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-emerald-400 font-bold mb-4">
              Botanical Catalog
            </h4>
            <ul className="space-y-2 text-xs text-stone-300">
              <li>
                <a href="#flowers-plants" className="hover:text-white transition-colors">
                  Dendrobium Orchids &amp; Blooms
                </a>
              </li>
              <li>
                <a href="#flowers-plants" className="hover:text-white transition-colors">
                  Monstera &amp; Statement Foliage
                </a>
              </li>
              <li>
                <a href="#flowers-plants" className="hover:text-white transition-colors">
                  Birds of Paradise &amp; Palms
                </a>
              </li>
              <li>
                <a href="#pots-planters" className="hover:text-white transition-colors">
                  Breathable Terracotta Pots
                </a>
              </li>
              <li>
                <a href="#soil-gardening" className="hover:text-white transition-colors">
                  Enriched Potting Soil &amp; Mixes
                </a>
              </li>
              <li>
                <a href="#starter-kits" className="hover:text-white transition-colors">
                  Balcony Garden Bundles
                </a>
              </li>
            </ul>
          </div>

          {/* Curation Intent */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-emerald-400 font-bold mb-4">
              Shop by Intent
            </h4>
            <ul className="space-y-2 text-xs text-stone-300">
              <li>
                <span className="hover:text-white transition-colors cursor-pointer">
                  Vastu Bamboo &amp; Money Plant
                </span>
              </li>
              <li>
                <span className="hover:text-white transition-colors cursor-pointer">
                  NASA Clean Air Purifiers
                </span>
              </li>
              <li>
                <span className="hover:text-white transition-colors cursor-pointer">
                  Pet-Safe Spider Plants &amp; Palms
                </span>
              </li>
              <li>
                <span className="hover:text-white transition-colors cursor-pointer">
                  Unkillable ZZ &amp; Aglaonema
                </span>
              </li>
              <li>
                <span className="hover:text-white transition-colors cursor-pointer">
                  Commercial Landscaping &amp; Gifts
                </span>
              </li>
            </ul>
          </div>

          {/* Location & Timings */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-emerald-400 font-bold mb-4">
              Mumbai Branches
            </h4>
            <div className="space-y-3 text-xs text-stone-300">
              <div>
                <p className="font-bold text-white mb-0.5">Branch 1 (Dadar East):</p>
                <p className="leading-snug text-stone-400 text-[11px]">
                  Police Hospital, G.D. Ambedkar Rd, Near Spring Mill Compound, Naigaon, Dadar East, Mumbai 400014
                </p>
              </div>

              <div>
                <p className="font-bold text-white mb-0.5">Branch 2 (Wadala West):</p>
                <p className="leading-snug text-stone-400 text-[11px]">
                  R.A.K. Road, Opp. SIWS College, Char Road, Wadala West, Mumbai 400031
                </p>
              </div>

              <div className="pt-1 space-y-1">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  <span>{NURSERY_CONTACT.timings}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <a href={`tel:${NURSERY_CONTACT.phone}`} className="hover:text-white font-semibold">
                    {NURSERY_CONTACT.phone}
                  </a>
                </div>

                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <a href={`mailto:${NURSERY_CONTACT.email}`} className="hover:text-white">
                    {NURSERY_CONTACT.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="border-t border-emerald-900 mt-14 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-400 gap-4">
          <p>© {new Date().getFullYear()} Krishav Nursery. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <span>Cultivating botanical serenity in Mumbai homes</span>
            <Heart className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
          </p>
        </div>
      </div>
    </footer>
  );
}
