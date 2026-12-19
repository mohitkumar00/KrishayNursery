"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { Star, Quote, ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { useInquiryBasket } from "@/hooks/useInquiryBasket";
import { getAssetPath } from "@/lib/utils";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { RevealOnScroll } from "@/components/motion/MotionPrimitives";

export function TransformationsSection() {
  const { getWhatsAppInquiryUrl } = useInquiryBasket();
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from(".story-card", {
        y: 32,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: grid,
          start: "top 85%",
          once: true,
        },
      });
    }, grid);

    return () => ctx.revert();
  }, []);

  const stories = [
    {
      title: "Dadar High-Rise Balcony Oasis",
      homeowner: "Ananya & Rohan S.",
      location: "Dadar East, Mumbai",
      review: "We sent a 10-second video of our wind-swept balcony on WhatsApp. The Krishav botanist recommended sun-hardened Bougainvillea and weighted terracotta pots. Three months later, our balcony is in continuous full bloom!",
      plantsUsed: ["Royal Magenta Bougainvillea", "Handcrafted Terracotta 10\"", "Enriched Potting Soil"],
      rating: 5,
      image: "/assets/images/plants/bougainvillea.jpg",
    },
    {
      title: "Worli Sea-Facing Living Room",
      homeowner: "Dr. Vikram M.",
      location: "Worli, Mumbai",
      review: "The Monstera Deliciosa and Peace Lily arrived in pristine condition, already repotted into their fluted ceramic stoneware. The WhatsApp plant care guide they sent has kept them vibrant without guess-work.",
      plantsUsed: ["Monstera Deliciosa", "Spathiphyllum Peace Lily", "Fluted Ceramic Planter"],
      rating: 5,
      image: "/assets/images/krishav/monstera-deliciosa.webp",
    },
    {
      title: "Bandra West Penthouse Work-from-Home Desk",
      homeowner: "Meera K.",
      location: "Bandra West, Mumbai",
      review: "Purchased the Ginseng Bonsai and Lucky Jade plant. The attention to detail, customized soil mixture, and prompt WhatsApp replies made the whole experience luxurious and effortless.",
      plantsUsed: ["Ginseng Ficus Bonsai", "Lucky Jade Plant", "Snow White River Pebbles"],
      rating: 5,
      image: "/assets/images/plants/bonsai-ficus.jpg",
    },
  ];

  return (
    <section className="py-20 bg-cream-100 border-t border-cream-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <RevealOnScroll className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-emerald-800 font-bold bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200">
              <Sparkles className="w-3.5 h-3.5 text-terracotta-500" />
              <span>Real Mumbai Botanical Makeovers</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-forest-950 tracking-tight">
              Spaces Transformed by Nature
            </h2>
          </div>
          <p className="text-sm text-charcoal-muted max-w-md leading-relaxed">
            See how Mumbai apartment balconies and living spaces are revitalized into tranquil, 
            resilient sanctuaries with our personalized botanical advisory.
          </p>
        </RevealOnScroll>

        {/* Stories Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stories.map((story, idx) => (
            <div
              key={idx}
              className="story-card group bg-white rounded-[28px] overflow-hidden border border-cream-300 shadow-card hover:shadow-elevated hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image Frame */}
              <div className="relative h-56 w-full overflow-hidden bg-cream-200">
                <Image
                  src={getAssetPath(story.image)}
                  alt={story.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="flex items-center gap-1 text-amber-400 mb-1">
                    {[...Array(story.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <h4 className="font-serif text-base font-bold leading-snug">
                    {story.title}
                  </h4>
                </div>
              </div>

              {/* Review Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <Quote className="w-6 h-6 text-terracotta-300" />
                  <p className="text-xs text-charcoal-muted leading-relaxed italic">
                    &quot;{story.review}&quot;
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-cream-200">
                  <div className="flex flex-wrap gap-1.5">
                    {story.plantsUsed.map((p, i) => (
                      <span key={i} className="text-[10px] font-medium px-2 py-0.5 rounded bg-cream-100 text-forest-900 border border-cream-200">
                        {p}
                      </span>
                    ))}
                  </div>

                  <div>
                    <span className="font-bold text-xs text-forest-950 block">
                      {story.homeowner}
                    </span>
                    <span className="text-[11px] text-charcoal-subtle">
                      {story.location}
                    </span>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 p-8 rounded-3xl bg-forest-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-elevated">
          <div className="space-y-1">
            <h3 className="font-serif text-2xl font-bold">
              Ready to revitalize your living room or balcony?
            </h3>
            <p className="text-xs sm:text-sm text-forest-200">
              Share your room orientation and light conditions for a complimentary WhatsApp botanical consultation.
            </p>
          </div>

          <a
            href={getWhatsAppInquiryUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shrink-0 shadow-soft transition-all active:scale-95"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Consult on WhatsApp</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
}
