"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Download, ZoomIn, ZoomOut, RotateCcw, Phone, MessageSquare, ShieldCheck } from "lucide-react";
import { COMPANY_DETAILS } from "@/data/company";

export default function ServicesPosterPage() {
  const [zoom, setZoom] = useState(1);
  const primaryPhone = COMPANY_DETAILS.phones[0];

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.25, 2.5));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.25, 0.75));
  const handleReset = () => setZoom(1);

  return (
    <div className="min-h-screen bg-[#04122B] text-white flex flex-col">
      {/* Top Sticky Header with Back Option */}
      <header className="sticky top-0 z-50 bg-[#061D43]/95 backdrop-blur-md border-b border-slate-800 shadow-xl px-4 sm:px-8 py-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          
          {/* Back Button */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800/90 hover:bg-amber-400 text-slate-200 hover:text-[#04122B] text-xs font-bold transition-all duration-200 border border-slate-700 shadow-md group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to Home</span>
          </Link>

          {/* Title & Badge */}
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-block w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <h1 className="text-sm sm:text-base font-black tracking-wide text-white">
              Official VR Associates Services Chart &amp; Poster
            </h1>
          </div>

          {/* Actions: Zoom Controls + Download + Call */}
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-slate-800/80 rounded-xl border border-slate-700 p-1">
              <button
                onClick={handleZoomOut}
                className="p-1.5 text-slate-300 hover:text-white rounded-lg hover:bg-slate-700 transition"
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                onClick={handleReset}
                className="px-2 py-1 text-[11px] font-mono text-slate-300 hover:text-white rounded-lg hover:bg-slate-700 transition"
                title="Reset Zoom"
              >
                {Math.round(zoom * 100)}%
              </button>
              <button
                onClick={handleZoomIn}
                className="p-1.5 text-slate-300 hover:text-white rounded-lg hover:bg-slate-700 transition"
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>

            <a
              href="/assets/services-poster.jpg"
              download="VR-Associates-Services-Poster.jpg"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0D3970] hover:bg-[#13498f] text-white text-xs font-bold border border-blue-400/30 transition shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download</span>
            </a>

            <a
              href={`https://wa.me/${primaryPhone.whatsapp}?text=Hello%20VR%20Associates,%20I%20am%20viewing%20your%20services%20poster%20and%20want%20to%20consult.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold transition shadow-md"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
          </div>

        </div>
      </header>

      {/* Main Canvas Viewer */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8 overflow-auto">
        <div className="max-w-5xl w-full flex flex-col items-center">
          
          <div
            className="transition-transform duration-200 ease-out flex justify-center items-center shadow-2xl rounded-2xl overflow-hidden border-2 border-slate-700 bg-slate-900"
            style={{ transform: `scale(${zoom})`, transformOrigin: "top center" }}
          >
            <Image
              src="/assets/services-poster.jpg"
              alt="VR Associates Statutory Services Poster"
              width={1000}
              height={1400}
              priority
              className="w-auto max-h-[85vh] object-contain rounded-2xl"
            />
          </div>

          {/* Quick Consultation Ribbon under poster */}
          <div className="mt-8 bg-[#061D43] border border-slate-700 rounded-2xl p-6 text-center max-w-2xl w-full shadow-xl space-y-3">
            <h3 className="text-base sm:text-lg font-bold text-white flex items-center justify-center gap-2">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
              Need clarification on any compliance listed above?
            </h3>
            <p className="text-xs text-slate-300">
              Our compliance team provides complete establishment setup, EPFO/ESIC code, payroll calculation, and annual returns filing.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link
                href="/#contact"
                className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#04122B] font-extrabold text-xs shadow-md transition"
              >
                Request Free Callback
              </Link>
              <a
                href={`tel:${primaryPhone.raw}`}
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-600 transition flex items-center gap-2"
              >
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                <span>Call {primaryPhone.display}</span>
              </a>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
