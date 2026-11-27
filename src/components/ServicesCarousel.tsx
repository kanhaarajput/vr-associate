"use client";

import React, { useRef, useState, useEffect } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Users, ShieldCheck, Calculator, Gavel, Receipt, ShieldAlert, Store, FileCheck2 } from "lucide-react";
import { SERVICES, ServiceItem } from "@/data/company";

const getServiceIcon = (iconName: string) => {
  switch (iconName) {
    case "Users":
      return <Users className="w-6 h-6 text-amber-500" />;
    case "ShieldCheck":
      return <ShieldCheck className="w-6 h-6 text-amber-500" />;
    case "Calculator":
      return <Calculator className="w-6 h-6 text-amber-500" />;
    case "Gavel":
      return <Gavel className="w-6 h-6 text-amber-500" />;
    case "Receipt":
      return <Receipt className="w-6 h-6 text-amber-500" />;
    case "ShieldAlert":
      return <ShieldAlert className="w-6 h-6 text-amber-500" />;
    case "Store":
      return <Store className="w-6 h-6 text-amber-500" />;
    case "FileCheck2":
    default:
      return <FileCheck2 className="w-6 h-6 text-amber-500" />;
  }
};

export default function ServicesCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Smooth continuous auto-scroll ticker with pause-on-hover
  useEffect(() => {
    let animId: number;
    const container = containerRef.current;
    if (!container) return;

    const scrollStep = () => {
      if (!isPaused && container) {
        // When halfway through cloned items, seamless reset
        if (container.scrollLeft >= container.scrollWidth / 2) {
          container.scrollLeft = 0;
        } else {
          container.scrollLeft += 1.2; // Smooth steady speed
        }
      }
      animId = requestAnimationFrame(scrollStep);
    };

    animId = requestAnimationFrame(scrollStep);
    return () => cancelAnimationFrame(animId);
  }, [isPaused]);

  // Arrow controls
  const handleScroll = (direction: "left" | "right") => {
    if (containerRef.current) {
      const scrollAmount = 340;
      containerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  // Duplicate items for continuous looping
  const carouselItems = [...SERVICES, ...SERVICES];

  return (
    <div className="relative w-full">
      {/* Navigation Arrows */}
      <div className="flex items-center justify-end gap-3 mb-6 px-4">
        <button
          onClick={() => handleScroll("left")}
          className="w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm hover:border-[#061D43] hover:bg-[#061D43] hover:text-white flex items-center justify-center transition-all duration-200 group"
          aria-label="Previous service"
        >
          <ChevronLeft className="w-5 h-5 text-slate-700 group-hover:text-white" />
        </button>
        <button
          onClick={() => handleScroll("right")}
          className="w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm hover:border-[#061D43] hover:bg-[#061D43] hover:text-white flex items-center justify-center transition-all duration-200 group"
          aria-label="Next service"
        >
          <ChevronRight className="w-5 h-5 text-slate-700 group-hover:text-white" />
        </button>
      </div>

      {/* Carousel Track */}
      <div
        ref={containerRef}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="flex gap-6 overflow-x-auto scrollbar-none pb-8 pt-2 px-4 select-none cursor-grab active:cursor-grabbing scroll-smooth"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {carouselItems.map((s, idx) => (
          <div
            key={`${s.id}-${idx}`}
            className="w-[310px] sm:w-[330px] shrink-0 bg-white rounded-3xl p-7 border-2 border-slate-200/90 shadow-sm transition-all duration-300 flex flex-col justify-between group hover:border-amber-400 hover:shadow-2xl hover:shadow-amber-400/25 hover:-translate-y-2 hover:bg-gradient-to-b hover:from-amber-50/20 hover:to-white"
          >
            <div>
              {/* Icon with hover glow */}
              <div className="w-13 h-13 w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center mb-5 group-hover:bg-[#061D43] group-hover:border-[#061D43] group-hover:scale-110 transition-all duration-300 shadow-sm">
                {getServiceIcon(s.icon)}
              </div>

              {/* Category */}
              <span className="text-[11px] font-black text-amber-500 uppercase tracking-widest block mb-1 group-hover:text-amber-600">
                {s.category}
              </span>

              {/* Title */}
              <h3 className="text-xl font-bold text-[#061D43] group-hover:text-blue-950 transition-colors">
                {s.title}
              </h3>

              {/* Description */}
              <p className="text-slate-500 text-xs sm:text-sm mt-2.5 leading-relaxed">
                {s.shortDesc}
              </p>

              <div className="my-5 border-t border-slate-100 group-hover:border-amber-200/60 transition-colors"></div>

              {/* Bullet Features */}
              <ul className="space-y-2.5 text-xs text-slate-700">
                {s.points.map((p, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-amber-500 font-bold shrink-0">✓</span>
                    <span className="leading-tight font-medium text-slate-600 group-hover:text-slate-900 transition-colors">
                      {p}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Inquire Action button */}
            <div className="pt-6 mt-4 border-t border-slate-100 group-hover:border-amber-200/60 transition-colors">
              <a
                href="#contact"
                className="w-full py-2.5 px-4 rounded-xl bg-slate-50 group-hover:bg-amber-400 text-slate-800 group-hover:text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition-all duration-300 shadow-sm group-hover:shadow-md"
              >
                <span>Inquire for {s.title}</span>
                <ArrowRight className="w-3.5 h-3.5 text-amber-600 group-hover:text-slate-950 group-hover:translate-x-1 transition-all" />
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Floating Pause Indicator */}
      <div className="text-center mt-2">
        <span className="text-[11px] font-semibold text-slate-400 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
          {isPaused ? "⏸️ Auto-scroll paused (card hovered)" : "✨ Auto-moving carousel (hover any card to pause)"}
        </span>
      </div>
    </div>
  );
}
