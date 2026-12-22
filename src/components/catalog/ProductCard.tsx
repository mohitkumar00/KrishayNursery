"use client";

import React from "react";
import Image from "next/image";
import { 
  Sun, 
  Droplets, 
  ShieldCheck, 
  Sparkles, 
  MessageCircle, 
  Plus, 
  Check,
  Eye,
  Leaf
} from "lucide-react";
import { Product } from "@/types/product";
import { useInquiryBasket } from "@/hooks/useInquiryBasket";
import { getAssetPath } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { 
    addItem, 
    items, 
    openProductModal, 
    getWhatsAppInquiryUrl 
  } = useInquiryBasket();

  const isAlreadyInBasket = items.some((item) => item.product.id === product.id);

  const getLightLabel = () => {
    switch (product.light) {
      case "full-sun":
        return "Full Sun (5+ hrs)";
      case "bright-indirect":
        return "Bright Indirect";
      case "low-light":
        return "Low Light Tolerant";
      default:
        return null;
    }
  };

  return (
    <div className="group flex flex-col justify-between bg-white rounded-[28px] overflow-hidden border border-stone-200/90 shadow-card hover:shadow-elevated hover:-translate-y-1 transition-all duration-300">
      
      {/* 4:5 Portrait Frame with Subtle Ambient Image Frame */}
      <div 
        onClick={() => openProductModal(product)}
        className="relative h-72 sm:h-80 w-full overflow-hidden bg-stone-100 cursor-pointer"
      >
        <Image
          src={getAssetPath(product.image)}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none z-10">
          <div className="flex flex-wrap gap-1.5">
            {product.vastuApproved && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold bg-amber-500/95 text-white backdrop-blur-md shadow-sm">
                <Sparkles className="w-3 h-3" />
                <span>Vastu</span>
              </span>
            )}
            {product.petFriendly && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-700/95 text-white backdrop-blur-md shadow-sm">
                <ShieldCheck className="w-3 h-3" />
                <span>Pet-Safe</span>
              </span>
            )}
          </div>

          <span className="text-[11px] font-mono tracking-wider font-semibold px-2.5 py-0.5 rounded-full bg-black/40 text-white backdrop-blur-md">
            {product.sku}
          </span>
        </div>

        {/* Hover Quick Action Drawer */}
        <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center gap-2 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              openProductModal(product);
            }}
            className="flex-1 py-2.5 px-3 rounded-xl bg-white/95 hover:bg-white text-stone-900 text-xs font-semibold backdrop-blur-md shadow-sm flex items-center justify-center gap-1.5 transition-colors"
          >
            <Eye className="w-3.5 h-3.5 text-emerald-800" />
            <span>Care Guide</span>
          </button>

          <a
            href={getWhatsAppInquiryUrl(product)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="py-2.5 px-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold shadow-sm flex items-center justify-center gap-1.5 transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Card Information */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          {/* Subcategory & Botanical Binomial */}
          <div className="flex items-center justify-between text-xs text-stone-500">
            <span className="uppercase tracking-widest font-bold text-emerald-800 text-[11px]">
              {product.subCategory}
            </span>
            {product.botanicalName && (
              <span className="italic font-serif truncate max-w-[140px] text-stone-400">
                {product.botanicalName}
              </span>
            )}
          </div>

          {/* Title */}
          <h3 
            onClick={() => openProductModal(product)}
            className="font-serif text-xl font-bold text-stone-950 leading-snug hover:text-emerald-900 transition-colors cursor-pointer"
          >
            {product.name}
          </h3>

          {/* Tagline */}
          <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
            {product.tagline}
          </p>

          {/* Requirement Pills */}
          <div className="pt-1.5 flex flex-wrap gap-1.5 text-xs">
            {product.environment && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-900 border border-emerald-200/70 font-semibold">
                {product.environment === "indoor"
                  ? "🏠 Indoor"
                  : product.environment === "outdoor"
                  ? "☀️ Outdoor"
                  : "🌿 Indoor & Outdoor"}
              </span>
            )}

            {getLightLabel() && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-900 border border-amber-200/60 font-medium">
                <Sun className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span>{getLightLabel()}</span>
              </span>
            )}

            {product.water && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-50 text-sky-900 border border-sky-200/60 font-medium">
                <Droplets className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                <span className="capitalize">{product.water} Hydration</span>
              </span>
            )}

            {product.dimensions && (
              <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-stone-100 text-stone-700 font-medium border border-stone-200">
                {product.dimensions}
              </span>
            )}

            {product.packageSize && (
              <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-stone-100 text-stone-700 font-medium border border-stone-200">
                {product.packageSize}
              </span>
            )}
          </div>
        </div>

        {/* Card Footer: Price Guide + Shortlist Action */}
        <div className="pt-4 border-t border-stone-200/80 flex items-center justify-between gap-2">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-stone-400 block font-semibold">
              Price Guide
            </span>
            <span className="font-serif text-xl font-bold text-stone-900">
              {product.priceLabel}
            </span>
          </div>

          <button
            onClick={() => addItem(product)}
            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all active:scale-95 shadow-sm ${
              isAlreadyInBasket
                ? "bg-emerald-100 text-emerald-950 border border-emerald-300"
                : "bg-emerald-950 hover:bg-emerald-900 text-[#FAF7F2]"
            }`}
          >
            {isAlreadyInBasket ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-700" />
                <span>Shortlisted</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5 text-amber-300" />
                <span>Inquire List</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
}
