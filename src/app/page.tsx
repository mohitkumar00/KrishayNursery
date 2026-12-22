"use client";

import React, { useState, useMemo, useEffect } from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { BotanicalMatcherBar } from "@/components/catalog/BotanicalMatcherBar";
import { CategoryBento } from "@/components/home/CategoryBento";
import { LifestyleFilters, FilterIntent, EnvironmentFilter } from "@/components/catalog/LifestyleFilters";
import { ProductCard } from "@/components/catalog/ProductCard";
import { YouTubeSection } from "@/components/home/YouTubeSection";
import { TransformationsSection } from "@/components/home/TransformationsSection";
import { NurseryVisitSection } from "@/components/home/NurseryVisitSection";
import { PRODUCTS } from "@/data/products";
import { ProductCategory, SpacePlacement, LightRequirement } from "@/types/product";
import { 
  Sparkles, 
  HelpCircle, 
  RotateCcw, 
  MessageCircle, 
  CheckCircle2,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { useInquiryBasket } from "@/hooks/useInquiryBasket";

const DEFAULT_ITEMS_PER_PAGE = 12;

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | "all">("all");
  const [selectedSubCategory, setSelectedSubCategory] = useState<string | "all">("all");
  const [selectedEnvironment, setSelectedEnvironment] = useState<EnvironmentFilter>("all");
  const [selectedIntent, setSelectedIntent] = useState<FilterIntent>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [itemsPerPage, setItemsPerPage] = useState(DEFAULT_ITEMS_PER_PAGE);
  const [currentPage, setCurrentPage] = useState(1);
  const { getWhatsAppInquiryUrl } = useInquiryBasket();

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, selectedSubCategory, selectedEnvironment, selectedIntent, searchQuery, itemsPerPage]);

  // Handle navbar/footer hash navigation (#flowers-plants, #pots-planters, #youtube-section, etc.)
  useEffect(() => {
    const categoryHashes = new Set<string>([
      "flowers-plants",
      "pots-planters",
      "soil-gardening",
      "starter-kits",
    ]);

    const handleHashNavigation = (rawHash?: string) => {
      const hash = (rawHash ?? window.location.hash).replace(/^#/, "");
      if (!hash) return;

      if (categoryHashes.has(hash)) {
        setSelectedCategory(hash as ProductCategory);
        setSelectedSubCategory("all");
        setSelectedEnvironment("all");
        setSelectedIntent("all");
        setSearchQuery("");
        requestAnimationFrame(() => {
          document.getElementById("catalog-section")?.scrollIntoView({ behavior: "smooth" });
        });
        return;
      }

      requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      });
    };

    if (window.location.hash) {
      handleHashNavigation(window.location.hash);
    }

    const onHashChange = () => handleHashNavigation(window.location.hash);
    const onCustomNav = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      handleHashNavigation(detail);
    };

    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("krishav:navigate-hash", onCustomNav);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("krishav:navigate-hash", onCustomNav);
    };
  }, []);

  // Matcher Handler
  const handleApplyMatch = (
    space: SpacePlacement | "all",
    light: LightRequirement | "all",
    petSafeOnly: boolean
  ) => {
    setSelectedCategory("all");
    setSelectedSubCategory("all");
    setSearchQuery("");
    if (space === "terrace-outdoor" || space === "balcony") {
      setSelectedEnvironment("outdoor");
    } else if (space === "living-room" || space === "bedroom" || space === "desk-tabletop") {
      setSelectedEnvironment("indoor");
    } else {
      setSelectedEnvironment("all");
    }
    if (petSafeOnly) {
      setSelectedIntent("pet-friendly");
    } else if (space === "balcony") {
      setSelectedIntent("balcony");
    } else if (space === "living-room") {
      setSelectedIntent("living-room");
    } else if (light === "low-light") {
      setSelectedIntent("low-light");
    } else {
      setSelectedIntent("all");
    }
  };

  // Filter products dynamically
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // 1. Category Filter
      if (selectedCategory !== "all" && product.category !== selectedCategory) {
        return false;
      }

      // 2. Subcategory Filter
      if (selectedSubCategory !== "all" && product.subCategory !== selectedSubCategory) {
        return false;
      }

      // 2b. Indoor / Outdoor Environment Filter
      if (selectedEnvironment !== "all") {
        if (
          product.environment !== selectedEnvironment &&
          product.environment !== "both"
        ) {
          return false;
        }
      }

      // 3. Intent / Lifestyle Filter
      if (selectedIntent !== "all") {
        if (selectedIntent === "vastu" && !product.vastuApproved) return false;
        if (selectedIntent === "pet-friendly" && !product.petFriendly) return false;
        if (selectedIntent === "low-light" && product.light !== "low-light") return false;
        if (selectedIntent === "balcony" && !product.space.includes("balcony")) return false;
        if (selectedIntent === "living-room" && !product.space.includes("living-room")) return false;
      }

      // 4. Search query filter
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(q);
        const matchesBotanical = product.botanicalName?.toLowerCase().includes(q);
        const matchesSku = product.sku.toLowerCase().includes(q);
        const matchesSubcat = product.subCategory.toLowerCase().includes(q);
        const matchesTagline = product.tagline.toLowerCase().includes(q);

        if (!matchesName && !matchesBotanical && !matchesSku && !matchesSubcat && !matchesTagline) {
          return false;
        }
      }

      return true;
    });
  }, [selectedCategory, selectedSubCategory, selectedEnvironment, selectedIntent, searchQuery]);

  // Pagination calculation
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage));
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, currentPage, itemsPerPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    const target = document.getElementById("catalog-section");
    target?.scrollIntoView({ behavior: "smooth" });
  };

  // Helper for windowed page buttons (1 ... 4 5 6 ... 18)
  const paginationRange = useMemo(() => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const range: (number | string)[] = [];
    const showLeftEllipsis = currentPage > 4;
    const showRightEllipsis = currentPage < totalPages - 3;

    if (!showLeftEllipsis && showRightEllipsis) {
      range.push(1, 2, 3, 4, 5, "...", totalPages);
    } else if (showLeftEllipsis && !showRightEllipsis) {
      range.push(1, "...", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
    } else {
      range.push(1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages);
    }
    return range;
  }, [totalPages, currentPage]);

  return (
    <div className="space-y-16 lg:space-y-24">
      {/* 1. High-Fashion Editorial Hero */}
      <HeroSection onExploreClick={() => {
        const target = document.getElementById("catalog-section");
        target?.scrollIntoView({ behavior: "smooth" });
      }} />

      {/* 2. Floating Botanical Matcher Tool */}
      <BotanicalMatcherBar onApplyMatch={handleApplyMatch} />

      {/* 3. Category Bento Grid */}
      <CategoryBento 
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setSelectedSubCategory("all");
          setSelectedEnvironment("all");
          setSelectedIntent("all");
        }} 
      />

      {/* 4. Interactive Catalog Section */}
      <section id="catalog-section" className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-emerald-900 font-bold bg-emerald-100/70 px-3.5 py-1.5 rounded-full border border-emerald-200">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>450+ Live Botanical Specimens • Mumbai Sanctuaries</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-stone-900 tracking-tight">
            Hand-Tended Flora &amp; Artisan Stoneware
          </h2>
          <p className="text-sm text-stone-600 leading-relaxed font-normal">
            Click on any specimen to explore light, water, and soil requirements, or 
            inquire instantly via WhatsApp to verify live stock across our Dadar and Wadala nurseries.
          </p>
        </div>

        {/* Filter Toolbar */}
        <LifestyleFilters
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          selectedSubCategory={selectedSubCategory}
          onSelectSubCategory={setSelectedSubCategory}
          selectedEnvironment={selectedEnvironment}
          onSelectEnvironment={setSelectedEnvironment}
          selectedIntent={selectedIntent}
          onSelectIntent={setSelectedIntent}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          totalFilteredCount={filteredProducts.length}
        />

        {/* Products Grid or Empty State */}
        <div className="mt-12 space-y-10">
          {filteredProducts.length === 0 ? (
            /* Empty State */
            <div className="bg-white rounded-[32px] p-12 sm:p-16 text-center border border-stone-200 shadow-soft max-w-xl mx-auto space-y-5">
              <div className="w-16 h-16 rounded-full bg-stone-100 mx-auto flex items-center justify-center text-emerald-800">
                <HelpCircle className="w-8 h-8 text-stone-400" />
              </div>
              
              <div className="space-y-1.5">
                <h3 className="font-serif text-2xl font-bold text-stone-900">
                  No matching specimens found
                </h3>
                <p className="text-xs sm:text-sm text-stone-500 leading-relaxed">
                  We couldn&apos;t find items matching &quot;{searchQuery || selectedIntent}&quot;. Our Dadar and Wadala nurseries house 
                  over 300+ seasonal varieties not yet cataloged online!
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  onClick={() => {
                    setSelectedCategory("all");
                    setSelectedSubCategory("all");
                    setSelectedIntent("all");
                    setSearchQuery("");
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-950 text-[#FAF7F2] text-xs font-semibold hover:bg-emerald-900 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset All Filters</span>
                </button>

                <a
                  href={getWhatsAppInquiryUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-900 text-xs font-semibold border border-stone-200 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Ask Botanist on WhatsApp</span>
                </a>
              </div>
            </div>
          ) : (
            <>
              {/* Responsive Product Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
                {paginatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Paginated Navigation Bar */}
              {totalPages > 1 && (
                <div className="pt-8 border-t border-stone-200 flex flex-col md:flex-row items-center justify-between gap-6">
                  {/* Left: Summary & Items Per Page Selector */}
                  <div className="flex flex-wrap items-center gap-4 text-xs text-stone-500 font-medium">
                    <span>
                      Showing <strong className="text-stone-900">{(currentPage - 1) * itemsPerPage + 1}–{Math.min(currentPage * itemsPerPage, filteredProducts.length)}</strong> of <strong className="text-stone-900">{filteredProducts.length}</strong> specimens
                    </span>
                    <div className="flex items-center gap-1.5 pl-2 border-l border-stone-200">
                      <span>Per page:</span>
                      {[12, 24, 48].map((size) => (
                        <button
                          key={size}
                          onClick={() => setItemsPerPage(size)}
                          className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                            itemsPerPage === size
                              ? "bg-stone-900 text-white"
                              : "bg-stone-100 hover:bg-stone-200 text-stone-700"
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Right: Windowed Page Numbers with Prev/Next */}
                  <div className="flex items-center gap-1.5">
                    {/* Previous Page Button */}
                    <button
                      onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      className="p-2 sm:px-3 sm:py-2 rounded-xl border border-stone-200 bg-white text-stone-700 hover:bg-stone-100 disabled:opacity-40 disabled:pointer-events-none transition-colors inline-flex items-center gap-1 text-xs font-semibold"
                      aria-label="Previous Page"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span className="hidden sm:inline">Prev</span>
                    </button>

                    {/* Windowed Page Numbers */}
                    <div className="flex items-center gap-1">
                      {paginationRange.map((pageItem, index) => {
                        if (pageItem === "...") {
                          return (
                            <span
                              key={`ellipsis-${index}`}
                              className="w-8 text-center text-xs text-stone-400 select-none"
                            >
                              •••
                            </span>
                          );
                        }

                        const pageNum = pageItem as number;
                        const isActive = pageNum === currentPage;
                        return (
                          <button
                            key={pageNum}
                            onClick={() => handlePageChange(pageNum)}
                            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl text-xs font-semibold transition-all ${
                              isActive
                                ? "bg-emerald-950 text-[#FAF7F2] shadow-sm ring-1 ring-emerald-900"
                                : "bg-white border border-stone-200 text-stone-700 hover:bg-stone-50"
                            }`}
                          >
                            {pageNum}
                          </button>
                        );
                      })}
                    </div>

                    {/* Next Page Button */}
                    <button
                      onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                      className="p-2 sm:px-3 sm:py-2 rounded-xl border border-stone-200 bg-white text-stone-700 hover:bg-stone-100 disabled:opacity-40 disabled:pointer-events-none transition-colors inline-flex items-center gap-1 text-xs font-semibold"
                      aria-label="Next Page"
                    >
                      <span className="hidden sm:inline">Next</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

      </section>

      {/* 5. Official YouTube Walkthrough & Masterclasses */}
      <YouTubeSection />

      {/* 6. Why Consultation-First Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-emerald-950 text-stone-100 rounded-[36px] p-8 sm:p-14 shadow-elevated relative overflow-hidden border border-emerald-900">
          <div className="relative z-10 max-w-3xl space-y-4">
            <span className="text-xs uppercase tracking-widest text-amber-300 font-bold flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Personalized Botanical Advisory Over Impersonal E-Commerce</span>
            </span>

            <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Why We Don&apos;t Rush You Through a Transactional Cart
            </h3>

            <p className="text-sm sm:text-base text-stone-200 leading-relaxed font-normal">
              Living plants are not mass-produced commodities. They need tailored sunlight, correct root depth, 
              and season-specific soil aerations. When you inquire on WhatsApp, our resident botanists assess your 
              space orientation, ambient humidity, and pet safety before confirming your order.
            </p>

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold text-stone-100">
              <div className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-white/5 border border-white/10">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Zero pre-payment obligation</span>
              </div>
              <div className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-white/5 border border-white/10">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Live video/photo plant preview</span>
              </div>
              <div className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-white/5 border border-white/10">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Custom repotting service</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Real Balcony Transformations & Social Proof */}
      <TransformationsSection />

      {/* 8. Physical Sanctuary Visit (Dadar East & Wadala West) */}
      <NurseryVisitSection />
    </div>
  );
}
