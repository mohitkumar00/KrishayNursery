"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { CATEGORIES_METADATA } from "@/data/products";
import { ProductCategory } from "@/types/product";
import { getAssetPath } from "@/lib/utils";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { RevealOnScroll } from "@/components/motion/MotionPrimitives";

interface CategoryBentoProps {
  onSelectCategory: (cat: ProductCategory) => void;
}

export function CategoryBento({ onSelectCategory }: CategoryBentoProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from(".bento-card", {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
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

  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <RevealOnScroll className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-emerald-900 font-bold bg-emerald-100/70 px-3.5 py-1.5 rounded-full border border-emerald-200">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Botanical Collections</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-stone-900 tracking-tight">
            Curated by Biological Division
          </h2>
        </div>
        <p className="text-sm text-stone-600 max-w-md leading-relaxed font-normal">
          From sun-drenched flowering bougainvilleas to architectural indoor aroids, artisanal clay planters, 
          and balanced potting soils. Click any collection to explore live stock.
        </p>
      </RevealOnScroll>

      {/* Asymmetrical Bento Grid */}
      <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
        {CATEGORIES_METADATA.map((cat, index) => {
          const colSpan = index === 0 ? "lg:col-span-7" : index === 1 ? "lg:col-span-5" : index === 2 ? "lg:col-span-5" : "lg:col-span-7";
          
          return (
            <div
              key={cat.id}
              onClick={() => {
                onSelectCategory(cat.id);
                const el = document.getElementById("catalog-section");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`bento-card group relative rounded-[32px] overflow-hidden cursor-pointer shadow-card hover:shadow-elevated transition-all duration-500 border border-stone-200/90 bg-white ${colSpan} min-h-[320px] sm:min-h-[360px] flex flex-col justify-between`}
            >
              {/* Media Container */}
              <div className="absolute inset-0 w-full h-full overflow-hidden bg-stone-100">
                <Image
                  src={getAssetPath(cat.image)}
                  alt={cat.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  sizes="(max-width: 768px) 100vw, 650px"
                />
                {/* Natural, warm gradient vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/25 to-transparent group-hover:from-stone-950/85 transition-colors duration-500" />
              </div>

              {/* Top Bar: Count & Arrow */}
              <div className="relative z-10 p-6 flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-stone-100 px-3.5 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/20">
                  {cat.count}
                </span>

                <div className="w-10 h-10 rounded-full bg-white/30 backdrop-blur-md border border-white/40 flex items-center justify-center text-white group-hover:bg-amber-600 group-hover:rotate-45 transition-all duration-300 shadow-sm">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

              {/* Bottom Information */}
              <div className="relative z-10 p-6 sm:p-8 text-white space-y-2">
                <span className="text-xs uppercase tracking-widest text-amber-200 font-semibold block">
                  Botanical Category
                </span>
                
                <h3 className="font-serif text-2xl sm:text-3xl font-bold leading-tight group-hover:translate-x-1 transition-transform duration-300">
                  {cat.title}
                </h3>
                
                <p className="text-xs sm:text-sm text-stone-200/90 max-w-lg leading-relaxed line-clamp-2">
                  {cat.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
