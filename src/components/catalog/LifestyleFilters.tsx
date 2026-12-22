"use client";

import React, { useState } from "react";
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
  SlidersHorizontal,
  ChevronDown,
} from "lucide-react";
import { ProductCategory } from "@/types/product";

export type FilterIntent =
  | "all"
  | "vastu"
  | "pet-friendly"
  | "low-light"
  | "balcony"
  | "living-room";

export type EnvironmentFilter = "all" | "indoor" | "outdoor";

export const SUBCATEGORIES_BY_CATEGORY: Record<
  ProductCategory,
  { id: string; label: string; icon: string }[]
> = {
  "flowers-plants": [
    { id: "Flowering & Balcony", label: "Flowering & Balcony", icon: "🌸" },
    { id: "Indoor & Air Purifiers", label: "Air Purifiers & Foliage", icon: "🌿" },
    { id: "Bonsai & Succulents", label: "Bonsai & Succulents", icon: "🪴" },
    { id: "Herbs & Edibles", label: "Culinary Herbs & Edibles", icon: "🍃" },
  ],
  "pots-planters": [
    { id: "Artisanal Terracotta", label: "Artisanal Terracotta", icon: "🏺" },
    { id: "Ceramic & Stoneware", label: "Ceramic & Stoneware", icon: "🍶" },
    { id: "Balcony & Railing", label: "Balcony & Railing Pots", icon: "🪟" },
    { id: "Metal & Stands", label: "Metal Planters & Stands", icon: "✨" },
  ],
  "soil-gardening": [
    { id: "Specialized Potting Mixes", label: "Specialized Potting Mixes", icon: "🌱" },
    { id: "Aeration & Drainage Substrates", label: "Aeration & Substrates", icon: "🪨" },
    { id: "Organic Composts & Manures", label: "Composts & Manures", icon: "🍂" },
    { id: "Plant Health & Protection", label: "Organic Tonics & Shield", icon: "🛡️" },
  ],
  "starter-kits": [
    { id: "Precision Tools & Care", label: "Precision Hand Tools", icon: "✂️" },
    { id: "Watering Supplies & Stakes", label: "Watering Cans & Stakes", icon: "💧" },
    { id: "Curated Starter Bundles", label: "Curated Starter Bundles", icon: "🎁" },
  ],
};

interface LifestyleFiltersProps {
  selectedCategory: ProductCategory | "all";
  onSelectCategory: (cat: ProductCategory | "all") => void;
  selectedSubCategory: string | "all";
  onSelectSubCategory: (sub: string | "all") => void;
  selectedEnvironment: EnvironmentFilter;
  onSelectEnvironment: (env: EnvironmentFilter) => void;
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
  selectedEnvironment,
  onSelectEnvironment,
  selectedIntent,
  onSelectIntent,
  searchQuery,
  onSearchChange,
  totalFilteredCount,
}: LifestyleFiltersProps) {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const categoryPills: { id: ProductCategory | "all"; label: string; icon: string }[] = [
    { id: "all", label: "All", icon: "🌿" },
    { id: "flowers-plants", label: "Plants & Blooms", icon: "🌸" },
    { id: "pots-planters", label: "Artisanal Pottery", icon: "🏺" },
    { id: "soil-gardening", label: "Soil & Nutrients", icon: "🌱" },
    { id: "starter-kits", label: "Kits & Gifting", icon: "🎁" },
  ];

  const intentChips: { id: FilterIntent; label: string; icon: React.ReactNode }[] = [
    { id: "all", label: "All Curations", icon: <Compass className="w-3.5 h-3.5" /> },
    { id: "vastu", label: "Vastu & Prosperity", icon: <Sparkles className="w-3.5 h-3.5 text-amber-500" /> },
    { id: "pet-friendly", label: "Pet-Safe", icon: <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> },
    { id: "low-light", label: "Low Light", icon: <Leaf className="w-3.5 h-3.5 text-forest-700" /> },
    { id: "balcony", label: "Balcony Sun", icon: <Sun className="w-3.5 h-3.5 text-amber-600" /> },
    { id: "living-room", label: "Living Room", icon: <Home className="w-3.5 h-3.5 text-indigo-600" /> },
  ];

  const quickSearchTags = [
    "Bougainvillea",
    "Monstera",
    "Terracotta",
    "Potting Mix",
    "Bonsai",
    "Areca Palm",
    "Tulsi",
    "Rose",
    "Hibiscus",
  ];

  const hasActiveFilters =
    selectedCategory !== "all" ||
    selectedSubCategory !== "all" ||
    selectedEnvironment !== "all" ||
    selectedIntent !== "all" ||
    searchQuery.trim() !== "";

  const secondaryFilterCount =
    (selectedSubCategory !== "all" ? 1 : 0) + (selectedIntent !== "all" ? 1 : 0);

  const availableSubcategories =
    selectedCategory !== "all" ? SUBCATEGORIES_BY_CATEGORY[selectedCategory] || [] : [];

  const resetAll = () => {
    onSelectCategory("all");
    onSelectSubCategory("all");
    onSelectEnvironment("all");
    onSelectIntent("all");
    onSearchChange("");
  };

  const secondaryFiltersContent = (
    <div className="space-y-4 pt-3 border-t border-cream-200/80">
      {/* Quick Search Preset Tags */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar md:flex-wrap text-xs text-charcoal-subtle pb-0.5">
        <span className="font-semibold text-forest-900 shrink-0 mr-1">Popular:</span>
        {quickSearchTags.map((tag) => (
          <button
            key={tag}
            onClick={() => onSearchChange(tag)}
            className="shrink-0 px-2.5 py-1 rounded-full bg-cream-100 hover:bg-cream-200 text-charcoal text-[11px] font-medium transition-colors"
          >
            #{tag}
          </button>
        ))}
      </div>

      {/* Dynamic Subcategory Filter Pills */}
      <AnimatePresence>
        {availableSubcategories.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <label className="block text-[10px] uppercase tracking-wider font-bold text-forest-700 mb-2">
              Collection / Sub-Category
            </label>
            <div className="flex gap-1.5 overflow-x-auto no-scrollbar md:flex-wrap pb-0.5">
              <button
                onClick={() => onSelectSubCategory("all")}
                className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  selectedSubCategory === "all"
                    ? "bg-emerald-800 text-white shadow-sm"
                    : "bg-emerald-50 hover:bg-emerald-100/70 text-emerald-950 border border-emerald-200/80"
                }`}
              >
                All in division
              </button>
              {availableSubcategories.map((sub) => {
                const isSubActive = selectedSubCategory === sub.id;
                return (
                  <button
                    key={sub.id}
                    onClick={() => onSelectSubCategory(sub.id)}
                    className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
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
        <label className="block text-[10px] uppercase tracking-wider font-bold text-forest-800 mb-2">
          Space &amp; Intent
        </label>
        <div className="flex gap-2 overflow-x-auto no-scrollbar md:flex-wrap pb-0.5">
          {intentChips.map((chip) => {
            const isActive = selectedIntent === chip.id;
            return (
              <button
                key={chip.id}
                onClick={() => onSelectIntent(chip.id)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition-all active:scale-95 ${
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
  );

  return (
    <div className="bg-white rounded-3xl sm:rounded-[32px] p-4 sm:p-6 md:p-7 shadow-card border border-cream-200 space-y-3.5 sm:space-y-4">
      {/* Row 1: Search Input + Mobile Filter Toggle + Desktop Count */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-1">
          <div className="relative flex-1 md:max-w-xl">
            <Search className="w-4 h-4 text-forest-700 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search plants, pots, soil, or SKU..."
              className="w-full pl-10 pr-9 py-2.5 sm:py-3 text-sm rounded-full bg-cream-50 border border-cream-300 focus:outline-none focus:ring-2 focus:ring-forest-800 focus:bg-white transition-all text-charcoal placeholder:text-charcoal-subtle shadow-inner"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-charcoal-subtle hover:text-charcoal rounded-full"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Mobile Compact Filter Drawer Toggle */}
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            className={`md:hidden shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full text-xs font-semibold border transition-colors ${
              mobileFiltersOpen || secondaryFilterCount > 0
                ? "bg-emerald-950 text-white border-emerald-950"
                : "bg-cream-50 text-charcoal border-cream-300"
            }`}
            aria-expanded={mobileFiltersOpen}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filters{secondaryFilterCount > 0 ? ` (${secondaryFilterCount})` : ""}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                mobileFiltersOpen ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        {/* Status Counter & Reset */}
        <div className="flex items-center justify-between md:justify-end gap-3 text-xs font-semibold text-charcoal-muted px-1 md:px-0">
          <div className="flex items-center gap-1.5">
            <SlidersHorizontal className="w-3.5 h-3.5 text-forest-700 hidden md:block" />
            <span>
              <strong className="text-forest-950 font-bold">{totalFilteredCount}</strong> specimens
            </span>
          </div>

          {hasActiveFilters && (
            <button
              onClick={resetAll}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-semibold text-terracotta-700 hover:bg-terracotta-50 border border-terracotta-200 transition-colors"
            >
              <X className="w-3 h-3" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Row 2: Category Strip + Indoor / Outdoor Toggle */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="-mx-4 px-4 sm:mx-0 sm:px-0 flex gap-2 overflow-x-auto no-scrollbar md:flex-wrap pb-0.5">
          {categoryPills.map((pill) => {
            const isActive = selectedCategory === pill.id;
            return (
              <button
                key={pill.id}
                onClick={() => {
                  onSelectCategory(pill.id);
                  onSelectSubCategory("all");
                }}
                className={`relative shrink-0 inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full text-xs font-semibold transition-colors duration-200 active:scale-95 ${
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

        {/* Indoor / Outdoor Placement Toggle */}
        <div className="inline-flex items-center self-start lg:self-auto p-1 rounded-full bg-cream-100 border border-cream-300 shrink-0">
          {(
            [
              { id: "all", label: "All Spaces", icon: "✨" },
              { id: "indoor", label: "Indoor", icon: "🏠" },
              { id: "outdoor", label: "Outdoor", icon: "☀️" },
            ] as const
          ).map((env) => {
            const isEnvActive = selectedEnvironment === env.id;
            return (
              <button
                key={env.id}
                type="button"
                onClick={() => onSelectEnvironment(env.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  isEnvActive
                    ? "bg-emerald-800 text-white shadow-sm"
                    : "text-charcoal hover:text-forest-950"
                }`}
              >
                <span>{env.icon}</span>
                <span>{env.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile: Collapsible Secondary Filters */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="md:hidden overflow-hidden"
          >
            {secondaryFiltersContent}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop: Always-visible Secondary Filters */}
      <div className="hidden md:block">{secondaryFiltersContent}</div>
    </div>
  );
}
