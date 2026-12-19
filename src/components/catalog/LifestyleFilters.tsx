"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { 
  Search, 
  X, 
  Sparkles, 
  Sun, 
  ShieldCheck, 
  Home, 
  Compass, 
  Leaf, 
  SlidersHorizontal 
} from "lucide-react";
import { ProductCategory } from "@/types/product";

export type FilterIntent = 
  | "all" 
  | "vastu" 
  | "pet-friendly" 
  | "low-light" 
  | "balcony" 
  | "living-room";

export const SUBCATEGORIES_BY_CATEGORY: Record<ProductCategory, { id: string; label: string; icon: string }[]> = {
  "flowers-plants": [
    { id: "Flowering & Balcony", label: "Flowering & Balcony", icon: "🌸" },
    { id: "Indoor & Air Purifiers", label: "Air Purifiers & Foliage", icon: "🌿" },
    { id: "Bonsai & Succulents", label: "Bonsai & Succulents", icon: "🪴" },
    { id: "Herbs & Edibles", label: "Culinary Herbs & Edibles", icon: "🍃" }
  ],
  "pots-planters": [
    { id: "Artisanal Terracotta", label: "Artisanal Terracotta", icon: "🏺" },
    { id: "Ceramic & Stoneware", label: "Ceramic & Stoneware", icon: "🍶" },
    { id: "Balcony & Railing", label: "Balcony & Railing Pots", icon: "🪟" },
    { id: "Metal & Stands", label: "Metal Planters & Stands", icon: "✨" }
  ],
  "soil-gardening": [
    { id: "Specialized Potting Mixes", label: "Specialized Potting Mixes", icon: "🌱" },
    { id: "Aeration & Drainage Substrates", label: "Aeration & Substrates", icon: "🪨" },
    { id: "Organic Composts & Manures", label: "Composts & Manures", icon: "🍂" },
    { id: "Plant Health & Protection", label: "Organic Tonics & Shield", icon: "🛡️" }
  ],
  "starter-kits": [
    { id: "Precision Tools & Care", label: "Precision Hand Tools", icon: "✂️" },
    { id: "Watering Supplies & Stakes", label: "Watering Cans & Stakes", icon: "💧" },
    { id: "Curated Starter Bundles", label: "Curated Starter Bundles", icon: "🎁" }
  ]
};

interface LifestyleFiltersProps {
  selectedCategory: ProductCategory | "all";
  onSelectCategory: (cat: ProductCategory | "all") => void;
  selectedSubCategory: string | "all";
  onSelectSubCategory: (sub: string | "all") => void;
  selectedIntent: FilterIntent;
  onSelectIntent: (intent: FilterIntent) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  totalFilteredCount: number;
}

export function LifestyleFilters({
  selectedCategory,
  onSelectCategory,
  selectedSubCategory,
  onSelectSubCategory,
  selectedIntent,
  onSelectIntent,
  searchQuery,
  onSearchChange,
  totalFilteredCount,
}: LifestyleFiltersProps) {
  const categoryPills: { id: ProductCategory | "all"; label: string; icon: string }[] = [
    { id: "all", label: "Complete Inventory", icon: "🌿" },
    { id: "flowers-plants", label: "Plants & Blooms", icon: "🌸" },
    { id: "pots-planters", label: "Artisanal Pottery", icon: "🏺" },
    { id: "soil-gardening", label: "Soil & Nutrients", icon: "🌱" },
    { id: "starter-kits", label: "Kits & Gifting", icon: "🎁" },
  ];

  const intentChips: { id: FilterIntent; label: string; icon: React.ReactNode }[] = [
    { id: "all", label: "All Curations", icon: <Compass className="w-3.5 h-3.5" /> },
    { id: "vastu", label: "Vastu & Prosperity", icon: <Sparkles className="w-3.5 h-3.5 text-amber-500" /> },
    { id: "pet-friendly", label: "Pet-Safe (Non-Toxic)", icon: <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> },
    { id: "low-light", label: "Low Light / Easy Care", icon: <Leaf className="w-3.5 h-3.5 text-forest-700" /> },
    { id: "balcony", label: "Balcony Sun Beauties", icon: <Sun className="w-3.5 h-3.5 text-amber-600" /> },
    { id: "living-room", label: "Living Room Statement", icon: <Home className="w-3.5 h-3.5 text-indigo-600" /> },
  ];

  const quickSearchTags = ["Bougainvillea", "Monstera", "Terracotta", "Potting Mix", "Bonsai", "Areca Palm", "Tulsi", "Rose", "Hibiscus"];
  const hasActiveFilters = selectedCategory !== "all" || selectedSubCategory !== "all" || selectedIntent !== "all" || searchQuery.trim() !== "";

  const availableSubcategories = selectedCategory !== "all" 
    ? SUBCATEGORIES_BY_CATEGORY[selectedCategory] || []
    : [];

  return (
    <div className="bg-white rounded-[32px] p-6 sm:p-8 shadow-card border border-cream-200 space-y-6">
      
      {/* Search Bar + Live Count Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative flex-1 max-w-xl">
          <Search className="w-4 h-4 text-forest-700 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by botanical or common name, SKU (e.g. Bougainvillea, KN-PLN)..."
            className="w-full pl-11 pr-10 py-3.5 text-sm rounded-full bg-cream-50 border border-cream-300 focus:outline-none focus:ring-2 focus:ring-forest-800 focus:bg-white transition-all text-charcoal placeholder:text-charcoal-subtle shadow-inner"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange("")}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-charcoal-subtle hover:text-charcoal rounded-full"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Status Counter & Reset */}
        <div className="flex items-center gap-4 justify-between lg:justify-end">
          <div className="flex items-center gap-2 text-xs font-semibold text-charcoal-muted">
            <SlidersHorizontal className="w-4 h-4 text-forest-700" />
            <span>
              Showing <strong className="text-forest-950 font-bold">{totalFilteredCount}</strong> catalog specimens
            </span>
          </div>

          {hasActiveFilters && (
            <button
              onClick={() => {
                onSelectCategory("all");
                onSelectSubCategory("all");
                onSelectIntent("all");
                onSearchChange("");
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold text-terracotta-700 hover:bg-terracotta-50 border border-terracotta-200 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
              <span>Reset All</span>
            </button>
          )}
        </div>
      </div>

      {/* Quick Search Preset Tags */}
      <div className="flex items-center gap-2 flex-wrap text-xs text-charcoal-subtle pt-1">
        <span className="font-semibold text-forest-900">Popular Searches:</span>
        {quickSearchTags.map((tag) => (
          <button
            key={tag}
            onClick={() => onSearchChange(tag)}
            className="px-2.5 py-1 rounded-full bg-cream-100 hover:bg-cream-200 text-charcoal text-[11px] font-medium transition-colors"
          >
            #{tag}
          </button>
        ))}
      </div>

      <div className="border-t border-cream-200/80 pt-5 space-y-4">
        {/* Category Tabs */}
        <div>
          <label className="block text-[10px] uppercase tracking-wider font-bold text-forest-800 mb-2.5">
            Select Botanical Division
          </label>
          <div className="flex flex-wrap gap-2">
            {categoryPills.map((pill) => {
              const isActive = selectedCategory === pill.id;
              return (
                <button
                  key={pill.id}
                  onClick={() => {
                    onSelectCategory(pill.id);
                    onSelectSubCategory("all");
                  }}
                  className={`relative inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold transition-colors duration-200 active:scale-95 ${
                    isActive
                      ? "text-white"
                      : "bg-cream-100 hover:bg-cream-200/80 text-charcoal border border-cream-300"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="category-pill-bg"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-forest-900 shadow-card"
                    />
                  )}
                  <span className="relative z-10">{pill.icon}</span>
                  <span className="relative z-10">{pill.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Subcategory Filter Pills */}
        <AnimatePresence>
          {availableSubcategories.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="pt-1 overflow-hidden"
            >
              <label className="block text-[10px] uppercase tracking-wider font-bold text-forest-700 mb-2">
                Specific Collection / Sub-Category
              </label>
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => onSelectSubCategory("all")}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    selectedSubCategory === "all"
                      ? "bg-emerald-800 text-white shadow-sm"
                      : "bg-emerald-50 hover:bg-emerald-100/70 text-emerald-950 border border-emerald-200/80"
                  }`}
                >
                  All in this division
                </button>
                {availableSubcategories.map((sub) => {
                  const isSubActive = selectedSubCategory === sub.id;
                  return (
                    <button
                      key={sub.id}
                      onClick={() => onSelectSubCategory(sub.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                        isSubActive
                          ? "bg-emerald-800 text-white shadow-sm"
                          : "bg-stone-100 hover:bg-stone-200 text-stone-800 border border-stone-200"
                      }`}
                    >
                      <span>{sub.icon}</span>
                      <span>{sub.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Intent / Lifestyle Chips */}
        <div>
          <label className="block text-[10px] uppercase tracking-wider font-bold text-forest-800 mb-2.5">
            Filter by Space &amp; Intent
          </label>
          <div className="flex flex-wrap gap-2">
            {intentChips.map((chip) => {
              const isActive = selectedIntent === chip.id;
              return (
                <button
                  key={chip.id}
                  onClick={() => onSelectIntent(chip.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition-all active:scale-95 ${
                    isActive
                      ? "bg-terracotta-600 text-white shadow-soft ring-2 ring-terracotta-400"
                      : "bg-white hover:bg-cream-100 text-charcoal border border-cream-300 shadow-sm"
                  }`}
                >
                  {chip.icon}
                  <span>{chip.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

    </div>
  );
}
