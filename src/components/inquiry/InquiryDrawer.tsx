"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  MessageCircle, 
  Mail, 
  ShoppingBag, 
  ArrowRight,
  Sparkles,
  CheckCircle2
} from "lucide-react";
import { useInquiryBasket } from "@/hooks/useInquiryBasket";
import { NURSERY_CONTACT } from "@/data/products";
import { getAssetPath } from "@/lib/utils";

export function InquiryDrawer() {
  const { 
    isDrawerOpen, 
    closeDrawer, 
    items, 
    removeItem, 
    updateQuantity, 
    clearBasket,
    getWhatsAppInquiryUrl,
    getTotalItemsCount 
  } = useInquiryBasket();

  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [emailSenderName, setEmailSenderName] = useState("");
  const [emailSenderPhone, setEmailSenderPhone] = useState("");
  const [emailNotes, setEmailNotes] = useState("");
  const [emailSentSuccess, setEmailSentSuccess] = useState(false);

  const totalCount = getTotalItemsCount();

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoSubject = encodeURIComponent(`Krishay Nursery Inquiry - ${emailSenderName || "Customer"}`);
    const itemsBody = items
      .map((it, idx) => `${idx + 1}. ${it.product.name} (SKU: ${it.product.sku}) - Qty: ${it.quantity}`)
      .join("\n");
    
    const bodyContent = `Customer Name: ${emailSenderName}
Contact Phone: ${emailSenderPhone}
Special Notes / Location: ${emailNotes}

Inquiry Items:
${itemsBody}

Total Selected Items: ${totalCount}`;

    window.open(`mailto:${NURSERY_CONTACT.email}?subject=${mailtoSubject}&body=${encodeURIComponent(bodyContent)}`);
    setEmailSentSuccess(true);
    setTimeout(() => {
      setEmailSentSuccess(false);
      setEmailModalOpen(false);
    }, 2500);
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-forest-950/60 backdrop-blur-sm"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between border-l border-cream-300"
            >
          
          {/* Header */}
          <div className="p-6 border-b border-cream-200 flex items-center justify-between bg-cream-50">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-forest-800 text-terracotta-300 flex items-center justify-center">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-forest-950">
                  Your Inquiry List
                </h3>
                <p className="text-xs text-charcoal-muted">
                  {totalCount} {totalCount === 1 ? "item" : "items"} shortlisted
                </p>
              </div>
            </div>

            <button
              onClick={closeDrawer}
              className="p-2 text-charcoal-subtle hover:text-charcoal rounded-full hover:bg-cream-200 transition-colors"
              aria-label="Close inquiry basket"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body: Items List or Empty State */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length === 0 ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-cream-100 mx-auto flex items-center justify-center text-forest-700">
                  <ShoppingBag className="w-8 h-8 text-cream-400" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-lg font-bold text-forest-900">
                    Your shortlist is empty
                  </h4>
                  <p className="text-xs text-charcoal-muted max-w-xs mx-auto leading-relaxed">
                    Explore our flowering plants, artisanal terracotta pots, and enriched soils. Click 
                    <strong> "Inquire List"</strong> on any item to build a combined inquiry.
                  </p>
                </div>
                <button
                  onClick={closeDrawer}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-forest-800 text-cream-50 text-xs font-semibold hover:bg-forest-900 transition-colors"
                >
                  <span>Browse Catalog</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between pb-2 border-b border-cream-100 text-xs text-charcoal-muted">
                  <span>Selected Specimens</span>
                  <button
                    onClick={clearBasket}
                    className="text-terracotta-700 hover:text-terracotta-900 font-medium"
                  >
                    Clear All
                  </button>
                </div>

                <div className="space-y-3">
                  {items.map((item) => (
                    <div 
                      key={item.product.id}
                      className="p-3.5 rounded-2xl bg-cream-50 border border-cream-200/80 flex items-center gap-3.5"
                    >
                      {/* Thumbnail */}
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-cream-200 shrink-0">
                        <Image
                          src={getAssetPath(item.product.image)}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                          sizes="64px"
                        />
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono text-forest-700 uppercase">
                            {item.product.sku}
                          </span>
                          <button
                            onClick={() => removeItem(item.product.id)}
                            className="text-charcoal-subtle hover:text-red-600 p-1 transition-colors"
                            title="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <h4 className="font-serif text-sm font-bold text-forest-950 truncate">
                          {item.product.name}
                        </h4>

                        <div className="flex items-center justify-between pt-1">
                          <span className="text-xs font-bold text-forest-900">
                            {item.product.priceLabel}
                          </span>

                          {/* Quantity Controls */}
                          <div className="flex items-center gap-2 bg-white rounded-lg border border-cream-300 px-2 py-0.5">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="p-0.5 text-charcoal hover:text-forest-800"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-bold w-4 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="p-0.5 text-charcoal hover:text-forest-800"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Footer Actions */}
          {items.length > 0 && (
            <div className="p-6 border-t border-cream-200 bg-cream-50/60 space-y-3">
              <div className="space-y-1">
                <span className="text-xs text-charcoal-muted block">
                  Clicking below will format your list into a WhatsApp inquiry:
                </span>
              </div>

              {/* Primary WhatsApp Action */}
              <a
                href={getWhatsAppInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-soft transition-all active:scale-[0.99]"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Send WhatsApp Inquiry ({totalCount} items)</span>
              </a>

              {/* Email Quotation Modal Trigger */}
              <button
                onClick={() => setEmailModalOpen(true)}
                className="w-full py-2.5 px-4 rounded-xl border border-cream-300 bg-white hover:bg-cream-100 text-charcoal text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <Mail className="w-4 h-4 text-forest-700" />
                <span>Request Email Quotation / Bulk Order</span>
              </button>

              <p className="text-[11px] text-charcoal-subtle text-center">
                🌿 No online payment needed. Our nursery team confirms availability first.
              </p>
            </div>
          )}

            </motion.div>
          </div>

          {/* Email Quotation Modal */}
      {emailModalOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="relative w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-cream-300 space-y-5">
            <button
              onClick={() => setEmailModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-charcoal-subtle hover:text-charcoal rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <span className="text-xs uppercase tracking-wider text-forest-700 font-bold">
                Email Quotation
              </span>
              <h3 className="font-serif text-xl font-bold text-forest-950">
                Inquire for Quotation / Bulk
              </h3>
              <p className="text-xs text-charcoal-muted">
                We will prepare a formal estimate for your {totalCount} selected items.
              </p>
            </div>

            {emailSentSuccess ? (
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h4 className="font-serif text-base font-bold text-emerald-950">
                  Email Client Opened!
                </h4>
                <p className="text-xs text-emerald-800">
                  Your prefilled email is ready. We usually reply within 2–4 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleEmailSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={emailSenderName}
                    onChange={(e) => setEmailSenderName(e.target.value)}
                    placeholder="e.g. Priya Sharma"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-cream-300 focus:outline-none focus:ring-2 focus:ring-forest-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={emailSenderPhone}
                    onChange={(e) => setEmailSenderPhone(e.target.value)}
                    placeholder="+91 98765 00000"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-cream-300 focus:outline-none focus:ring-2 focus:ring-forest-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1">
                    Delivery Area or Project Notes (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={emailNotes}
                    onChange={(e) => setEmailNotes(e.target.value)}
                    placeholder="e.g., Koramangala 4th block, balcony garden setup"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-cream-300 focus:outline-none focus:ring-2 focus:ring-forest-600"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-forest-800 hover:bg-forest-900 text-cream-50 text-xs font-semibold transition-colors"
                >
                  Generate Email Quotation
                </button>
              </form>
            )}
          </div>
        </div>
      )}
        </div>
      )}
    </AnimatePresence>
  );
}
