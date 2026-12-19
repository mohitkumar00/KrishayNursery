"use client";

import React, { useState } from "react";
import Image from "next/image";
import { 
  Play, 
  X, 
  Youtube, 
  Clock, 
  MessageCircle, 
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
  ExternalLink
} from "lucide-react";
import { OFFICIAL_YOUTUBE_VIDEO, YOUTUBE_VIDEOS, NURSERY_CONTACT } from "@/data/products";
import { getAssetPath } from "@/lib/utils";
import { RevealOnScroll, SpotlightCard } from "@/components/motion/MotionPrimitives";

export interface YouTubeVideoItem {
  id: string;
  title: string;
  author?: string;
  channel?: string;
  youtubeId: string;
  embedUrl: string;
  directUrl?: string;
  thumbnail: string;
  duration: string;
  tag: string;
  description: string;
}

export function YouTubeSection() {
  const [selectedVideo, setSelectedVideo] = useState<YouTubeVideoItem>(OFFICIAL_YOUTUBE_VIDEO);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section id="youtube-section" className="py-24 bg-forest-950 text-stone-100 border-t border-b border-emerald-900/60 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <RevealOnScroll className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-amber-200 font-bold bg-emerald-900/70 px-3.5 py-1.5 rounded-full border border-emerald-800">
              <Youtube className="w-4 h-4 text-red-400" />
              <span>Official Video Walkthrough &amp; Masterclasses</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
              Tour Krishav Nursery on YouTube
            </h2>
          </div>
          <p className="text-sm text-stone-300 max-w-md leading-relaxed font-normal">
            Take a video tour of our Mumbai roadside nursery grounds. See our low-price seasonal roses, 
            blooming bougainvilleas, and learn expert care tips.
          </p>
        </RevealOnScroll>

        {/* Featured Video Player Showcase */}
        <RevealOnScroll delay={0.1} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Large Player Box */}
          <div className="lg:col-span-8 bg-black rounded-[32px] overflow-hidden shadow-elevated border border-stone-800">
            <div className="relative aspect-video w-full bg-stone-950">
              {isPlaying ? (
                <iframe
                  src={`${selectedVideo.embedUrl}?autoplay=1&rel=0`}
                  title={selectedVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <div 
                  onClick={() => setIsPlaying(true)}
                  className="relative w-full h-full cursor-pointer group"
                >
                  <Image
                    src={getAssetPath(selectedVideo.thumbnail)}
                    alt={selectedVideo.title}
                    fill
                    className="object-cover opacity-85 group-hover:opacity-95 transition-opacity"
                    sizes="(max-width: 1024px) 100vw, 800px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/30" />

                  {/* Centered Large Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-red-600 text-white flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:bg-red-500 transition-all duration-300">
                      <Play className="w-8 h-8 fill-white ml-1" />
                    </div>
                  </div>

                  {/* Video Overlay Info */}
                  <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase bg-red-600 text-white">
                        {selectedVideo.tag}
                      </span>
                      <span className="text-xs text-stone-300 font-mono">
                        {selectedVideo.duration}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold leading-tight">
                      {selectedVideo.title}
                    </h3>
                  </div>
                </div>
              )}
            </div>

            {/* Video Meta & Actions */}
            <div className="p-6 sm:p-8 bg-stone-900 text-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs text-emerald-400 font-semibold block">
                  Featured on Krishav Nursery Official Website
                </span>
                <p className="text-xs text-stone-300 leading-relaxed max-w-xl">
                  {selectedVideo.description}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <a
                  href={`https://wa.me/${NURSERY_CONTACT.whatsappNumber}?text=${encodeURIComponent(`Hi Krishav Nursery! I watched your YouTube video ("${selectedVideo.title}") and want to inquire about availability and pricing for the plants shown.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-2 transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Inquire About Video Plants</span>
                </a>

                <a
                  href={selectedVideo.directUrl || `https://www.youtube.com/watch?v=${selectedVideo.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 transition-colors"
                  title="Open on YouTube"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Playlist / Video Switcher */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-emerald-900">
              <span className="text-xs font-bold uppercase tracking-wider text-stone-200">
                Nursery Video Playlist
              </span>
              <span className="text-xs text-amber-300 font-semibold">
                {YOUTUBE_VIDEOS.length} Videos
              </span>
            </div>

            <div className="space-y-3">
              {YOUTUBE_VIDEOS.map((vid) => {
                const isSelected = selectedVideo.id === vid.id;
                return (
                  <SpotlightCard
                    key={vid.id}
                    onClick={() => {
                      setSelectedVideo(vid);
                      setIsPlaying(true);
                    }}
                    className={`p-3.5 rounded-2xl border transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-emerald-900/70 border-amber-400/60 shadow-card ring-1 ring-amber-400/25"
                        : "bg-emerald-950/60 hover:bg-emerald-900/50 border-emerald-900/80"
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      {/* Thumbnail */}
                      <div className="relative w-24 h-16 rounded-xl overflow-hidden bg-stone-900 shrink-0">
                        <Image
                          src={getAssetPath(vid.thumbnail)}
                          alt={vid.title}
                          fill
                          className="object-cover"
                          sizes="96px"
                        />
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                          <Play className="w-4 h-4 fill-white text-white opacity-80" />
                        </div>
                      </div>

                      {/* Details */}
                      <div className="min-w-0 flex-1 space-y-1">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-amber-300 block">
                          {vid.tag}
                        </span>
                        <h4 className="font-serif text-xs font-bold text-white truncate">
                          {vid.title}
                        </h4>
                        <div className="flex items-center gap-2 text-[11px] text-stone-400">
                          <Clock className="w-3 h-3 text-stone-400" />
                          <span>{vid.duration}</span>
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>

            {/* Quick Visit Box */}
            <div className="p-5 rounded-2xl bg-emerald-900/50 border border-emerald-800/70 text-stone-200 space-y-3">
              <span className="text-[11px] font-bold text-amber-300 uppercase tracking-wider block">
                Want to visit in person?
              </span>
              <p className="text-xs text-stone-300 leading-relaxed">
                Our plant nursery is located near Naigaon Dadar East and Wadala West. Open all 7 days from 7:30 AM to 8:30 PM.
              </p>
              <a
                href="#nursery-visit"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white underline decoration-emerald-400 hover:text-amber-200"
              >
                <span>View Google Maps &amp; Directions</span>
                <span>→</span>
              </a>
            </div>

          </div>

        </RevealOnScroll>

      </div>
    </section>
  );
}
