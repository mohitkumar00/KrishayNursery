import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { InquiryDrawer } from "@/components/inquiry/InquiryDrawer";
import { ProductDetailModal } from "@/components/catalog/ProductDetailModal";
import { WhatsAppConcierge } from "@/components/layout/WhatsAppConcierge";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Krishay Nursery — Botanical Architecture & Artisanal Pottery",
  description: "Curated collection of flowering plants, indoor foliage, handcrafted terracotta planters, and organic soils. Inquire directly on WhatsApp or visit our Bengaluru botanical sanctuary.",
  keywords: [
    "Krishay Nursery",
    "botanical Bangalore",
    "flowering plants",
    "terracotta pots",
    "indoor plants WhatsApp inquiry",
    "balcony garden styling",
    "Vastu plants",
  ],
  openGraph: {
    title: "Krishay Nursery — Botanical Architecture & Artisanal Pottery",
    description: "Hand-nurtured botanical flora and artisanal pottery with direct WhatsApp consultation.",
    siteName: "Krishay Nursery",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${plusJakarta.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col justify-between font-sans bg-[#FAF7F2] text-[#18201a] antialiased selection:bg-emerald-100 selection:text-emerald-950">
        <SmoothScrollProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />

          {/* Global Floating Concierge & Overlays */}
          <WhatsAppConcierge />
          <InquiryDrawer />
          <ProductDetailModal />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
