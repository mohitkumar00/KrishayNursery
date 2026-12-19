"use client";

import React, { useState } from "react";
import { Compass, ArrowRight } from "lucide-react";
import { SpacePlacement, LightRequirement } from "@/types/product";
import { RevealOnScroll, MagneticButton } from "@/components/motion/MotionPrimitives";

interface BotanicalMatcherBarProps {
  onApplyMatch: (space: SpacePlacement | "all", light: LightRequirement | "all", petSafeOnly: boolean) => void;
}

export function BotanicalMatcherBar({ onApplyMatch }: BotanicalMatcherBarProps) {
  const [space, setSpace] = useState<SpacePlacement | "all">("balcony");
  const [light, setLight] = useState<LightRequirement | "all">("full-sun");
  const [petSafe, setPetSafe] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onApplyMatch(space, light, petSafe);
    const target = document.getElementById("catalog-section");
    target?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <RevealOnScroll y={24} duration={0.7} className="max-w-5xl mx-auto px-4 -mt-8 relative z-20">
      <div className="glass-card rounded-[28px] p-4 sm:p-6 shadow-elevated border border-white/80">
        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Label Indicator */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 rounded-2xl bg-emerald-950 text-amber-300 flex items-center justify-center shadow-sm">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-stone-900 block font-serif">
                Find My Plant Match
              </span>
              <span className="text-[11px] text-stone-500">
                Tailored for your sunlight &amp; space
              </span>
            </div>
          </div>

          {/* Controls Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 flex-1">
            
            {/* Area */}
            <div>
              <label className="block text-[10px] uppercase tracking-wider font-bold text-stone-500 mb-1">
                Where is it going?
              </label>
              <select
                value={space}
                onChange={(e) => setSpace(e.target.value as SpacePlacement | "all")}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-200 text-xs font-medium text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-800"
              >
                <option value="balcony">Balcony &amp; Terrace</option>
                <option value="living-room">Living Room</option>
                <option value="bedroom">Bedroom</option>
                <option value="desk-tabletop">Work / Study Desk</option>
                <option value="all">Any Location</option>
              </select>
            </div>

            {/* Light */}
            <div>
              <label className="block text-[10px] uppercase tracking-wider font-bold text-stone-500 mb-1">
                Sunlight Exposure
              </label>
              <select
                value={light}
                onChange={(e) => setLight(e.target.value as LightRequirement | "all")}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-200 text-xs font-medium text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-800"
              >
                <option value="full-sun">Direct Full Sun (5+ hrs)</option>
                <option value="bright-indirect">Bright Indirect Sun</option>
                <option value="low-light">Low Light / Shade</option>
                <option value="all">Any Sunlight</option>
              </select>
            </div>

            {/* Pet Toggle */}
            <div className="flex items-end pb-1">
              <label className="flex items-center gap-2 text-xs font-semibold text-stone-700 cursor-pointer select-none px-2 py-2 rounded-xl hover:bg-white/60 transition-colors w-full">
                <input
                  type="checkbox"
                  checked={petSafe}
                  onChange={(e) => setPetSafe(e.target.checked)}
                  className="rounded text-emerald-800 focus:ring-emerald-800 w-4 h-4"
                />
                <span>Pet-Safe (Non-Toxic)</span>
              </label>
            </div>

          </div>

          {/* Submit Action */}
          <MagneticButton strength={0.2}>
            <button
              type="submit"
              className="w-full md:w-auto shrink-0 px-6 py-3.5 rounded-2xl bg-emerald-950 hover:bg-emerald-900 text-[#FAF7F2] text-xs font-semibold flex items-center justify-center gap-2 shadow-card hover:shadow-elevated transition-all active:scale-95"
            >
              <span>Show Matches</span>
              <ArrowRight className="w-3.5 h-3.5 text-amber-300" />
            </button>
          </MagneticButton>

        </form>
      </div>
    </RevealOnScroll>
  );
}
