"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { 
  Sprout, 
  MessageCircle, 
  Phone, 
  ShoppingBag, 
  Menu, 
  X, 
  MapPin, 
  ChevronRight,
  Youtube 
} from "lucide-react";
import { useInquiryBasket } from "@/hooks/useInquiryBasket";
import { NURSERY_CONTACT } from "@/data/products";
import { getAssetPath } from "@/lib/utils";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { toggleDrawer, getTotalItemsCount, getWhatsAppInquiryUrl } = useInquiryBasket();
  const itemCount = getTotalItemsCount();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Plants & Flowers", href: "#flowers-plants" },
    { label: "Pots & Planters", href: "#pots-planters" },
    { label: "Soil & Nutrients", href: "#soil-gardening" },
    { label: "Video Guides", href: "#youtube-section" },
    { label: "Mumbai Locations", href: "#nursery-visit" },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    setMobileMenuOpen(false);
    window.history.pushState(null, "", href);
    window.dispatchEvent(new CustomEvent("krishav:navigate-hash", { detail: href }));
  };

  return (
    <>
      {/* Top Banner Notice */}
      <div className="bg-emerald-950 text-stone-200 text-xs py-2 px-4 text-center font-medium tracking-wide flex items-center justify-center gap-3 border-b border-emerald-900/60">
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-amber-400" />
          <span>Mumbai Sanctuaries: Dadar East &amp; Wadala West</span>
        </span>
        <span className="hidden sm:inline text-emerald-700">•</span>
        <span className="hidden sm:inline">Open Daily 7:30 AM – 8:30 PM</span>
        <span className="hidden sm:inline text-emerald-700">•</span>
        <a 
          href={getWhatsAppInquiryUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-white transition-colors"
        >
          Chat with Resident Botanist ({NURSERY_CONTACT.phone})
        </a>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 glass-nav transition-all duration-300 ${
          isScrolled ? "shadow-soft bg-[#FAF7F2]/92" : "bg-[#FAF7F2]/80"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`flex items-center justify-between transition-all duration-300 ${
              isScrolled ? "h-16" : "h-20"
            }`}
          >
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3.5 group">
              <div className="relative w-11 h-11 rounded-full overflow-hidden bg-white border border-stone-200 shadow-sm flex items-center justify-center p-1 group-hover:scale-105 transition-transform">
                <Image
                  src={getAssetPath("/assets/images/krishav/logo.png")}
                  alt="Krishav Nursery Logo"
                  width={38}
                  height={38}
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold tracking-tight text-stone-900 group-hover:text-emerald-900 transition-colors">
                  Krishav Nursery
                </span>
                <span className="text-[10px] uppercase tracking-widest text-emerald-800 font-semibold -mt-1">
                  Botanical Living &amp; Pottery • Mumbai
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-xs font-semibold uppercase tracking-wider text-stone-700 hover:text-emerald-900 transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-emerald-900 hover:after:w-full after:transition-all"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Right Action Icons */}
            <div className="flex items-center gap-3 sm:gap-4">
              {/* WhatsApp Direct */}
              <a
                href={getWhatsAppInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-full bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100 transition-colors"
                title="Direct WhatsApp Consultation"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>WhatsApp ({NURSERY_CONTACT.phone})</span>
              </a>

              {/* Inquiry Basket Button */}
              <button
                onClick={toggleDrawer}
                className="relative inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-emerald-950 hover:bg-emerald-900 text-[#FAF7F2] text-xs sm:text-sm font-medium shadow-card hover:shadow-elevated active:scale-[0.98] transition-all"
                aria-label="View Inquiry Basket"
              >
                <ShoppingBag className="w-4 h-4 text-amber-300" />
                <span className="hidden sm:inline">Inquiry List</span>
                {itemCount > 0 ? (
                  <span className="inline-flex items-center justify-center w-5 h-5 text-[11px] font-bold rounded-full bg-amber-600 text-white animate-pulse">
                    {itemCount}
                  </span>
                ) : (
                  <span className="text-stone-300 text-xs">(0)</span>
                )}
              </button>

              {/* Mobile menu hamburger */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 text-stone-700 hover:text-stone-950 rounded-lg focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden overflow-hidden bg-[#FAF7F2] border-b border-stone-300"
            >
              <div className="px-4 pt-3 pb-6 space-y-3">
                {navLinks.map((link, idx) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.2 }}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="flex items-center justify-between py-2.5 text-base font-medium text-stone-800 hover:text-emerald-950 border-b border-stone-200"
                  >
                    <span>{link.label}</span>
                    <ChevronRight className="w-4 h-4 text-stone-400" />
                  </motion.a>
                ))}
                <div className="pt-2 flex flex-col gap-2">
                  <a
                    href={getWhatsAppInquiryUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-700 text-white font-medium text-sm shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat on WhatsApp ({NURSERY_CONTACT.phone})</span>
                  </a>
                  <a
                    href={`tel:${NURSERY_CONTACT.phone}`}
                    className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-stone-300 text-stone-800 font-medium text-sm bg-white"
                  >
                    <Phone className="w-4 h-4 text-emerald-700" />
                    <span>Call Front Desk Directly</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
