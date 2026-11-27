"use client";

import React, { useRef, useState, useEffect } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

interface WhyChooseItem {
  title: string;
  desc: string;
}

interface WhyChooseCarouselProps {
  items: WhyChooseItem[];
}

export default function WhyChooseCarousel({ items }: WhyChooseCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-scroll loop
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let animId: number;
    const speed = 0.8; // Smooth steady scrolling speed

    const step = () => {
      if (!isPaused && el) {
        el.scrollLeft += speed;
        // If scrolled past half (where duplicated content begins), reset smoothly
        if (el.scrollLeft >= el.scrollWidth / 2) {
          el.scrollLeft -= el.scrollWidth / 2;
        }
      }
      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [isPaused]);

  // Manual arrow navigation
  const scrollManual = (direction: "left" | "right") => {
    if (containerRef.current) {
      const scrollAmount = 360;
      containerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  // Combine items with the 6th "Verified Approach" highlight card
  const allCards = [
    ...items.map((item, idx) => ({ ...item, isBanner: false, num: `0${idx + 1}` })),
    {
      title: "100% Statutory Focus",
      desc: "Every filing and challan undergoes rigorous verification against applicable central and state guidelines.",
      isBanner: true,
      num: "VERIFIED",
    },
  ];

  // Duplicate for seamless infinite loop
  const displayCards = [...allCards, ...allCards];

  return (
    <div
      className="relative w-full overflow-hidden py-4"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
      {/* Scroll Navigation Controls */}
      <div className="flex justify-end gap-2 mb-4 px-4 sm:px-0">
        <button
          onClick={() => scrollManual("left")}
          className="w-10 h-10 rounded-full bg-slate-100 hover:bg-amber-400 hover:text-slate-950 text-slate-700 flex items-center justify-center transition-all shadow-sm border border-slate-200"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => scrollManual("right")}
          className="w-10 h-10 rounded-full bg-slate-100 hover:bg-amber-400 hover:text-slate-950 text-slate-700 flex items-center justify-center transition-all shadow-sm border border-slate-200"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Carousel Track with smooth auto-scroll */}
      <div
        ref={containerRef}
        className="flex gap-6 overflow-x-hidden select-none py-2 px-2 scroll-smooth"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {displayCards.map((card, idx) => (
          <div
            key={idx}
            className={`w-[320px] sm:w-[360px] shrink-0 rounded-2xl p-7 transition-all duration-300 relative cursor-pointer group flex flex-col justify-between ${
              card.isBanner
                ? "bg-[#061D43] text-white border-2 border-slate-800 hover:border-amber-400 hover:shadow-2xl hover:shadow-amber-400/20 hover:-translate-y-2"
                : "bg-white text-slate-800 border-2 border-slate-200 hover:border-amber-400 hover:shadow-2xl hover:shadow-amber-400/20 hover:-translate-y-2"
            }`}
          >
            {/* Top Indicator badge */}
            <div>
              <div
                className={`inline-flex items-center justify-center font-black text-xs px-3 py-1.5 rounded-xl mb-5 shadow-sm transition-transform duration-300 group-hover:scale-110 ${
                  card.isBanner
                    ? "bg-amber-400 text-slate-950 uppercase tracking-widest text-[10px]"
                    : "bg-amber-400 text-slate-950"
                }`}
              >
                {card.num}
              </div>

              {card.isBanner && (
                <span className="block text-amber-400 text-[11px] font-bold tracking-widest uppercase mb-1">
                  Verified Approach
                </span>
              )}

              <h3
                className={`text-xl font-bold mb-3 tracking-tight transition-colors ${
                  card.isBanner
                    ? "text-white group-hover:text-amber-400"
                    : "text-[#061D43] group-hover:text-amber-600"
                }`}
              >
                {card.title}
              </h3>

              <p
                className={`text-sm leading-relaxed ${
                  card.isBanner ? "text-slate-300" : "text-slate-600"
                }`}
              >
                {card.desc}
              </p>
            </div>

            {/* Bottom highlight bar / action */}
            <div className="pt-6 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold">
              {card.isBanner ? (
                <a
                  href="#contact"
                  className="text-amber-400 hover:text-amber-300 inline-flex items-center gap-1.5"
                >
                  <span>Connect with us today</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
              ) : (
                <span className="text-amber-500 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                  VR Associates Advantage <ArrowRight className="w-3.5 h-3.5" />
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Floating status note */}
      <div className="text-center mt-4">
        <span className="text-xs text-slate-500 font-medium bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
          Hover over any card to pause auto-scroll
        </span>
      </div>
    </div>
  );
}
