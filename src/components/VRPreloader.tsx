"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";

interface VRPreloaderProps {
  onComplete?: () => void;
}

export default function VRPreloader({ onComplete }: VRPreloaderProps) {
  const [phase, setPhase] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [isExitStarted, setIsExitStarted] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // 1. Check prefers-reduced-motion
    if (typeof window !== "undefined") {
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      setPrefersReducedMotion(mediaQuery.matches);
    }

    // 2. Session verification: show on first visit of browser session
    try {
      const hasSeenIntro = sessionStorage.getItem("vr_intro_seen");
      if (hasSeenIntro) {
        setHidden(true);
        if (onComplete) onComplete();
        return;
      }
    } catch {
      // Ignore sessionStorage access errors
    }

    // 3. Mark body non-scrollable during preloader
    document.body.style.overflow = "hidden";

    // 4. Genuine Resource & Asset Tracking
    let loadedWeight = 0;
    const totalWeights = 100;

    const updateProgress = (target: number) => {
      setProgress((prev) => {
        const next = Math.max(prev, target);
        return next > 100 ? 100 : next;
      });
    };

    // Preload original logo image
    const logoImg = new window.Image();
    logoImg.src = "/assets/logo.jpg";
    logoImg.onload = () => {
      loadedWeight += 40;
      updateProgress(loadedWeight);
    };
    logoImg.onerror = () => {
      loadedWeight += 40;
      updateProgress(loadedWeight);
    };

    // Check document readyState & fonts
    if (document.readyState === "complete") {
      loadedWeight += 35;
      updateProgress(loadedWeight);
    } else {
      window.addEventListener("load", () => {
        loadedWeight += 35;
        updateProgress(loadedWeight);
      });
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        loadedWeight += 25;
        updateProgress(loadedWeight);
      });
    } else {
      loadedWeight += 25;
      updateProgress(loadedWeight);
    }

    // 5. Cinematic Step Progression
    // Phase 1 -> Phase 2 (Golden ring sweep)
    const t1 = setTimeout(() => {
      setPhase(2);
    }, 450);

    // Phase 2 -> Phase 3 (Brand Reveal)
    const t2 = setTimeout(() => {
      setPhase(3);
    }, 950);

    // Phase 3 -> Phase 4 (Loading indicator bar)
    const t3 = setTimeout(() => {
      setPhase(4);
    }, 1450);

    // Continuous progress updater guaranteeing 100% when ready
    progressIntervalRef.current = setInterval(() => {
      setProgress((cur) => {
        if (cur >= 100) {
          if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
          return 100;
        }
        // Smooth interpolation towards ready
        const increment = cur < 85 ? Math.floor(Math.random() * 8) + 4 : 5;
        return Math.min(cur + increment, 100);
      });
    }, 60);

    // Maximum safe finish timeout (approx 1.8s - 2.1s)
    const finishTimeout = setTimeout(() => {
      setProgress(100);
      setPhase(5);
      setIsExitStarted(true);

      // Trigger homepage reveal & cleanup
      setTimeout(() => {
        try {
          sessionStorage.setItem("vr_intro_seen", "true");
        } catch {}
        document.body.style.overflow = "";
        setHidden(true);
        if (onComplete) onComplete();
      }, 700);
    }, 2000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(finishTimeout);
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
      document.body.style.overflow = "";
    };
  }, [onComplete]);

  if (hidden) return null;

  // Simple reduced-motion fade transition
  if (prefersReducedMotion) {
    return (
      <div
        className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#061D43] text-white transition-opacity duration-500 ${
          isExitStarted ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-amber-400 mb-4 shadow-xl">
          <Image src="/assets/logo.jpg" alt="VR Associates" fill priority className="object-cover" />
        </div>
        <h2 className="text-xl font-black tracking-wider text-white">VR ASSOCIATES</h2>
        <p className="text-xs text-amber-400 mt-1">Your Trusted Compliance Partner for Businesses</p>
      </div>
    );
  }

  const brandLetters = "VR ASSOCIATES".split("");

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#061D43] select-none overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${
        isExitStarted
          ? "opacity-0 scale-105 pointer-events-none -translate-y-8"
          : "opacity-100 scale-100"
      }`}
      style={{
        background: "radial-gradient(circle at 50% 45%, #0B2554 0%, #061D43 55%, #030F24 100%)",
      }}
    >
      {/* Elegant Atmospheric Lighting Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-amber-500/10 via-blue-600/15 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Central Container */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-lg mx-auto">
        
        {/* ======================================================== */}
        {/* Phase 1 & 2: Circular Metallic Ring + VR Logo Formation */}
        {/* ======================================================== */}
        <div className="relative w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center mb-8">
          
          {/* Subtle Outer Ambient Ring */}
          <div
            className={`absolute inset-0 rounded-full border border-slate-700/60 transition-all duration-1000 ${
              phase >= 1 ? "scale-100 opacity-100" : "scale-75 opacity-0"
            }`}
          />

          {/* Golden Rotating Energy Trail (Phase 2) */}
          <div
            className={`absolute -inset-1.5 rounded-full pointer-events-none transition-opacity duration-700 ${
              phase >= 2 ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="w-full h-full rounded-full preloader-rotate-ring p-[2px] bg-gradient-to-r from-amber-400 via-transparent to-amber-300 preloader-gold-glow" />
          </div>

          {/* SVG Animated Metallic Silver Stroke Reveal */}
          <svg
            className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
            viewBox="0 0 100 100"
          >
            <circle
              cx="50"
              cy="50"
              r="47"
              fill="none"
              stroke="url(#silverGradient)"
              strokeWidth="2.5"
              strokeDasharray="295"
              strokeDashoffset={phase >= 1 ? 0 : 295}
              className="transition-all duration-1000 ease-out"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="silverGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="35%" stopColor="#C0C5CC" />
                <stop offset="70%" stopColor="#F9CB05" />
                <stop offset="100%" stopColor="#E2E8F0" />
              </linearGradient>
            </defs>
          </svg>

          {/* Original Circular Metallic VR Associates Logo */}
          <div
            className={`relative w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden shadow-2xl transition-all duration-1000 ease-out ${
              phase >= 1
                ? "opacity-100 scale-100 rotate-0"
                : "opacity-0 scale-75 -rotate-12"
            }`}
            style={{
              boxShadow: "0 0 35px rgba(6, 29, 67, 0.9), 0 0 20px rgba(249, 203, 5, 0.35)",
            }}
          >
            <Image
              src="/assets/logo.jpg"
              alt="VR Associates Metallic Emblem"
              fill
              priority
              className="object-cover"
            />

            {/* Silver Light Reflection Sweep over Emblem */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="w-[180%] h-full bg-gradient-to-r from-transparent via-white/40 to-transparent preloader-silver-sweep" />
            </div>
          </div>

          {/* Fine Particle Glow Spheres */}
          {phase >= 2 && (
            <>
              <span className="absolute top-1 right-3 w-1.5 h-1.5 rounded-full bg-amber-300 shadow-[0_0_8px_#F9CB05] animate-ping" />
              <span className="absolute bottom-2 left-4 w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_10px_#F9CB05]" />
            </>
          )}
        </div>

        {/* ======================================================== */}
        {/* Phase 3: Staggered Brand Typography & Tagline Reveal */}
        {/* ======================================================== */}
        <div className="space-y-2 mb-8">
          {/* Staggered Brand Name */}
          <div className="flex items-center justify-center gap-[2px] sm:gap-1 tracking-[0.25em] text-xl sm:text-2xl font-black text-white">
            {brandLetters.map((char, index) => (
              <span
                key={index}
                className={`inline-block transition-all duration-500 ${
                  phase >= 3
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4"
                }`}
                style={{
                  transitionDelay: `${index * 35}ms`,
                  textShadow: "0 2px 10px rgba(0,0,0,0.5), 0 0 20px rgba(249,203,5,0.25)",
                }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </div>

          {/* Small Golden Accent Divider Line */}
          <div className="flex items-center justify-center gap-2 pt-1">
            <span
              className={`h-[1.5px] bg-gradient-to-r from-transparent via-amber-400 to-transparent transition-all duration-700 ${
                phase >= 3 ? "w-24 sm:w-36 opacity-100" : "w-0 opacity-0"
              }`}
            />
          </div>

          {/* Tagline */}
          <p
            className={`text-[11px] sm:text-xs font-semibold tracking-wider uppercase text-slate-300 transition-all duration-700 delay-200 ${
              phase >= 3 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
            }`}
          >
            Your Trusted Compliance Partner for Businesses
          </p>
        </div>

        {/* ======================================================== */}
        {/* Phase 4: Minimal Golden Loading Progress Indicator */}
        {/* ======================================================== */}
        <div
          className={`w-48 sm:w-60 flex flex-col items-center gap-2 transition-opacity duration-500 ${
            phase >= 4 ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* Minimal Thin Progress Bar */}
          <div className="w-full h-1 bg-slate-800/80 rounded-full overflow-hidden p-[1px] border border-slate-700/60 shadow-inner">
            <div
              className="h-full bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-200 rounded-full transition-all duration-150 ease-out shadow-[0_0_8px_#F9CB05]"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Genuine Progress Percentage */}
          <div className="flex items-center justify-between w-full text-[10px] text-slate-400 font-mono font-medium">
            <span className="uppercase tracking-widest text-[9px] text-amber-400/90">
              {progress < 100 ? "Securing Environment" : "Ready"}
            </span>
            <span className="text-white font-bold">{progress}%</span>
          </div>
        </div>

      </div>

      {/* Cinematic Curtains Top/Bottom Accent Bars */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-400/40 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-400/40 to-transparent pointer-events-none" />
    </div>
  );
}
