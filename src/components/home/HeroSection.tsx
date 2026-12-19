"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { 
  ArrowRight, 
  MessageCircle, 
  Star, 
  ShieldCheck, 
  Calendar,
  Leaf
} from "lucide-react";
import { useInquiryBasket } from "@/hooks/useInquiryBasket";
import { getAssetPath } from "@/lib/utils";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { MagneticButton, CountUpNumber } from "@/components/motion/MotionPrimitives";

interface HeroSectionProps {
  onExploreClick?: () => void;
}

export function HeroSection({ onExploreClick }: HeroSectionProps) {
  const { getWhatsAppInquiryUrl } = useInquiryBasket();
  const containerRef = useRef<HTMLDivElement>(null);
  const archImageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-eyebrow", { y: 18, opacity: 0, duration: 0.6 })
        .from(".hero-title-line", { yPercent: 105, duration: 0.85, stagger: 0.12 }, "-=0.35")
        .from(".hero-desc", { y: 20, opacity: 0, duration: 0.65 }, "-=0.45")
        .from(".hero-cta", { y: 18, opacity: 0, duration: 0.55, stagger: 0.08 }, "-=0.35")
        .from(".hero-credibility", { y: 16, opacity: 0, duration: 0.55 }, "-=0.3")
        .from(".hero-arch", { scale: 0.94, opacity: 0, duration: 0.9, ease: "power2.out" }, 0.15)
        .from(".hero-float-pill", { y: 20, opacity: 0, duration: 0.65, stagger: 0.14 }, "-=0.5");

      if (archImageRef.current) {
        gsap.to(archImageRef.current, {
          yPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, container);

    return () => ctx.revert();
  }, []);

  const assurances = [
    "🌿 Acclimatized for Urban Balconies & Interiors",
    "📸 Live Video/Photo Confirmation on WhatsApp",
    "🏺 Kiln-Fired Breathable Terracotta & Glazed Ceramics",
    "🩺 Free Horticultural Care Support",
    "✨ Non-Toxic Pet-Safe Collections Available",
    "🏡 Bengaluru Nursery Sanctuary Open 7 Days",
  ];

  return (
    <div ref={containerRef} className="relative overflow-hidden bg-[#FAF7F2] bg-botanical-grain border-b border-[#EAE4D9]">
      
      {/* Ambient Botanical Radial Highlights */}
      <div className="absolute -top-32 -right-32 w-[600px] h-[600px] bg-emerald-100/40 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] bg-amber-100/30 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Hero Inner Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Editorial Presentation */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Top Eyebrow Tag */}
            <div className="hero-eyebrow inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/90 border border-stone-200/90 text-stone-800 text-xs font-semibold tracking-wide shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              <span className="text-emerald-900 font-bold">Krishav Botanical Sanctuary</span>
              <span className="text-stone-300">•</span>
              <span className="text-stone-600">Dadar &amp; Wadala, Mumbai</span>
            </div>

            {/* Editorial Title */}
            <div className="space-y-4">
              <h1 className="font-serif text-4xl sm:text-6xl lg:text-[64px] font-bold text-stone-900 tracking-tight leading-[1.08]">
                <span className="block overflow-hidden">
                  <span className="hero-title-line block">Breathe living beauty,</span>
                </span>
                <span className="block overflow-hidden">
                  <span className="hero-title-line block italic font-normal text-emerald-900">
                    serenity &amp; artisan pottery.
                  </span>
                </span>
              </h1>
              
              <p className="hero-desc text-base sm:text-lg text-stone-600 leading-relaxed max-w-xl font-normal">
                Curated flowering shrubs, architectural indoor foliage, and hand-thrown 
                terracotta planters. Skip cold automated checkouts—consult directly with our resident 
                horticulturists via WhatsApp for personalized plant pairing.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <MagneticButton className="hero-cta">
                <a
                  href="#catalog-section"
                  onClick={onExploreClick}
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-emerald-950 hover:bg-emerald-900 text-[#FAF7F2] font-semibold text-sm shadow-card hover:shadow-elevated transition-all duration-300 active:scale-95 group"
                >
                  <span>Browse Living Catalog</span>
                  <ArrowRight className="w-4 h-4 text-amber-300 group-hover:translate-x-1 transition-transform" />
                </a>
              </MagneticButton>

              <a
                href={getWhatsAppInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-cta inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-white hover:bg-stone-50 text-stone-900 font-semibold text-sm border border-stone-300 shadow-sm hover:shadow-card transition-all duration-200 active:scale-95"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>WhatsApp Plant Doctor</span>
              </a>
            </div>

            {/* Credibility & Rating Bar */}
            <div className="hero-credibility pt-6 border-t border-stone-200/90 flex flex-wrap items-center gap-8 text-xs text-stone-600">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {["bougainvillea", "monstera", "peace-lily"].map((img, i) => (
                    <div key={i} className="relative w-9 h-9 rounded-full ring-2 ring-white overflow-hidden bg-stone-100 shadow-sm">
                      <Image
                        src={getAssetPath(`/assets/images/plants/${img}.jpg`)}
                        alt="Customer plant"
                        fill
                        className="object-cover"
                        sizes="36px"
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                    ))}
                  </div>
                  <p className="font-bold text-stone-900 mt-0.5">
                    <CountUpNumber end={4.9} decimals={1} /> / 5{" "}
                    <span className="font-normal text-stone-500">
                      (<CountUpNumber end={2500} suffix="+" /> Urban Spaces)
                    </span>
                  </p>
                </div>
              </div>

              <div className="hidden sm:block h-8 w-px bg-stone-200" />

              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-emerald-800 shrink-0" />
                <span className="font-medium text-stone-700">Open Daily 7:30 AM – 7:30 PM</span>
              </div>
            </div>

          </div>

          {/* Right Column: Architectural Arched Frame + Floating Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Arched Architectural Window Frame */}
              <div className="hero-arch relative rounded-t-[180px] rounded-b-[40px] overflow-hidden shadow-elevated border-8 border-white aspect-[3.8/5] bg-stone-100 group">
                <div ref={archImageRef} className="absolute -inset-y-6 inset-x-0 will-change-transform">
                  <Image
                    src={getAssetPath("/assets/images/hero/nursery-hero.jpg")}
                    alt="Krishav Nursery Architectural Botanical Sanctuary"
                    fill
                    priority
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    sizes="(max-width: 768px) 100vw, 550px"
                  />
                </div>
                {/* Subtle vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent" />
                
                {/* Floating Bottom Card */}
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-1.5 z-10">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-200 px-3 py-1 rounded-full bg-black/40 backdrop-blur-md inline-block">
                    The 2026 Collection
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold leading-tight">
                    Naturally Acclimatized Specimens
                  </h3>
                  <p className="text-xs text-stone-200">
                    Grown with love, repotted in breathable terracotta.
                  </p>
                </div>
              </div>

              {/* Floating Curator's Pick Pill (Top Left) */}
              <div className="hero-float-pill absolute -top-3 -left-3 sm:-left-6 glass-card py-2.5 px-4 rounded-2xl shadow-elevated flex items-center gap-3 border border-white/80">
                <div className="w-9 h-9 rounded-xl bg-emerald-800 text-white flex items-center justify-center shrink-0">
                  <Leaf className="w-4 h-4 text-emerald-200" />
                </div>
                <div>
                  <p className="text-xs font-bold text-stone-900">Zero Impersonal Checkout</p>
                  <p className="text-[11px] text-stone-500">Live WhatsApp video preview</p>
                </div>
              </div>

              {/* Floating Botanical Guarantee (Bottom Right) */}
              <div className="hero-float-pill absolute -bottom-4 -right-3 sm:-right-6 glass-card py-2.5 px-4 rounded-2xl shadow-elevated flex items-center gap-3 border border-white/80">
                <div className="w-9 h-9 rounded-xl bg-amber-600 text-white flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4 text-amber-100" />
                </div>
                <div>
                  <p className="text-xs font-bold text-stone-900">Plant Health Warranty</p>
                  <p className="text-[11px] text-stone-500">Free 30-day care support</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Continuous Horizontal Ticker */}
      <div className="bg-emerald-950 text-stone-200 py-3.5 overflow-hidden border-y border-emerald-900">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-8 text-xs font-medium tracking-wide">
          {assurances.concat(assurances).map((item, idx) => (
            <span key={idx} className="flex items-center gap-4">
              <span>{item}</span>
              <span className="text-emerald-700">•</span>
            </span>
          ))}
        </div>
      </div>

    </div>
  );
}
