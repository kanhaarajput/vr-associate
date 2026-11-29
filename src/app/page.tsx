"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  MessageSquare,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  FileText,
  Users,
  Calculator,
  Gavel,
  Receipt,
  ShieldAlert,
  Store,
  FileCheck2,
  Clock,
  Sparkles,
  Send
} from "lucide-react";
import {
  COMPANY_DETAILS,
  SERVICES,
  WHY_CHOOSE_US,
  WORK_PROCESS
} from "@/data/company";
import { DEFAULT_HERO, DEFAULT_SOCIALS, CMSSocialLinks } from "@/lib/cmsTypes";
import FloatingBubbles from "@/components/FloatingBubbles";
import WhyChooseCarousel from "@/components/WhyChooseCarousel";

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

export default function HomePage() {
  const [cmsData, setCmsData] = useState<{
    company: typeof COMPANY_DETAILS & { hero?: typeof DEFAULT_HERO; socials?: CMSSocialLinks };
    services: typeof SERVICES;
    whyChooseUs: typeof WHY_CHOOSE_US;
    workProcess: typeof WORK_PROCESS;
  }>({
    company: {
      ...COMPANY_DETAILS,
      hero: DEFAULT_HERO,
      socials: DEFAULT_SOCIALS,
    },
    services: SERVICES,
    whyChooseUs: WHY_CHOOSE_US,
    workProcess: WORK_PROCESS,
  });

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "EPFO (PF) Services",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [logoModalOpen, setLogoModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync live dynamic content from CMS store (Supabase or local JSON cache)
  useEffect(() => {
    fetch("/api/cms", { cache: "no-store" })
      .then((res) => res.json())
      .then((json) => {
        if (json.success && json.data) {
          setCmsData({
            company: {
              ...COMPANY_DETAILS,
              ...json.data.company,
              hero: {
                ...DEFAULT_HERO,
                ...(json.data.company?.hero || {})
              },
              socials: {
                ...DEFAULT_SOCIALS,
                ...(json.data.company?.socials || {})
              }
            },
            services: Array.isArray(json.data.services) && json.data.services.length > 0 ? json.data.services : SERVICES,
            whyChooseUs: Array.isArray(json.data.whyChooseUs) && json.data.whyChooseUs.length > 0 ? json.data.whyChooseUs : WHY_CHOOSE_US,
            workProcess: Array.isArray(json.data.workProcess) && json.data.workProcess.length > 0 ? json.data.workProcess : WORK_PROCESS,
          });
        }
      })
      .catch((err) => console.log("Using initial fallback data:", err));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      setSubmitted(true);
    } catch (e) {
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const primaryPhone = cmsData.company.phones?.[0] || COMPANY_DETAILS.phones[0];
  const secondaryPhone = cmsData.company.phones?.[1] || COMPANY_DETAILS.phones[1];
  const hero = cmsData.company.hero || DEFAULT_HERO;
  const socials = cmsData.company.socials || DEFAULT_SOCIALS;

  return (
    <div className="flex flex-col">
      {/* ======================================================== */}
      {/* 1. HERO SECTION WITH CINEMATIC BACKGROUND VIDEO */}
      {/* ======================================================== */}
      <section className="relative text-white pt-16 pb-24 lg:pt-20 lg:pb-32 border-b border-slate-900/80 overflow-hidden bg-slate-950">
        {/* Background Cinematic Video - Perfectly Balanced Color Vibrancy */}
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover object-center opacity-90 scale-[1.02]"
          >
            <source src="/assets/hero-bg.mp4" type="video/mp4" />
          </video>
          {/* Subtle cinematic gradient lens ensuring harmonious deep tones without washing out colors */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/75 via-slate-950/40 to-slate-950/65" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/30" />
        </div>

        {/* Animated Floating Bubbles */}
        <FloatingBubbles />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left hero-animate-fade-up">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0F172A] border border-amber-400/40 text-amber-400 text-xs sm:text-sm font-semibold tracking-wide">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>{hero.badge || cmsData.company.tagline}</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.15] text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]">
                {hero.titlePart1 || "Compliance Made Simple."}{" "}
                <span className="text-amber-400 drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]">
                  {hero.titleHighlight || "Business Made Stronger."}
                </span>
              </h1>

              {/* Supporting Copy */}
              <p className="text-base sm:text-lg text-slate-100 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                {hero.subtitle || cmsData.company.subheadline}
              </p>

              {/* Key Highlights bullet points */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs sm:text-sm text-slate-100 font-semibold drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
                {(hero.points && hero.points.length > 0 ? hero.points : DEFAULT_HERO.points).map((pt, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>

              {/* Call to Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                <a
                  href="#contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-500 text-[#04122B] font-extrabold px-7 py-3.5 rounded-xl text-base shadow-lg hover:scale-105 active:scale-95 transition-all duration-300"
                >
                  <ShieldCheck className="w-5 h-5 text-[#04122B]" />
                  <span>{hero.ctaPrimaryText || "Get Free Consultation"}</span>
                </a>

                <a
                  href="#services"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#334155] hover:bg-[#0f4487] border border-slate-700 text-white font-semibold px-6 py-3.5 rounded-xl text-base hover:scale-105 active:scale-95 transition-all duration-300"
                >
                  <span>{hero.ctaSecondaryText || "Explore Our Services"}</span>
                  <ArrowRight className="w-4 h-4 text-amber-400" />
                </a>
              </div>

              {/* Direct call & whatsapp badge */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-3 text-xs text-slate-300">
                <span>Immediate Inquiry:</span>
                <a
                  href={`tel:${primaryPhone.raw}`}
                  className="text-amber-400 hover:text-amber-300 font-bold transition"
                >
                  📞 {primaryPhone.display}
                </a>
                <span>•</span>
                <a
                  href={`https://wa.me/${primaryPhone.whatsapp}?text=Hello%20VR%20Associates`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 font-bold transition"
                >
                  💬 WhatsApp Available
                </a>
              </div>
            </div>

            {/* Right Column: Premium Luxury Glassmorphic Visual Card */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-md backdrop-blur-xl bg-slate-950/60 p-7 rounded-3xl border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.6)] hover:border-amber-400/80 hover:shadow-[0_20px_60px_rgba(249,203,5,0.25)] hover:-translate-y-1.5 transition-all duration-500 group overflow-hidden">
                
                {/* Subtle Ambient Radial Glow Inside Card */}
                <div className="absolute -top-20 -right-20 w-48 h-48 bg-amber-400/15 rounded-full blur-2xl pointer-events-none group-hover:bg-amber-400/25 transition-all duration-500" />
                <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-blue-600/20 rounded-full blur-2xl pointer-events-none" />

                {/* Top Status Header */}
                <div className="flex items-center justify-between pb-5 border-b border-white/10 relative z-10">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] animate-pulse" />
                    <span className="text-[11px] font-extrabold uppercase tracking-widest text-slate-200">
                      Corporate Advisory
                    </span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded-full border border-amber-400/30">
                    Govt Certified
                  </span>
                </div>

                {/* Visual Emblem Centerpiece */}
                <div
                  onClick={() => setLogoModalOpen(true)}
                  className="flex flex-col items-center text-center py-6 cursor-pointer relative z-10"
                  title="Click to view full VR emblem"
                >
                  <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full p-[3px] bg-gradient-to-tr from-amber-500 via-white/80 to-amber-300 shadow-[0_0_30px_rgba(249,203,5,0.35)] group-hover:scale-105 group-hover:shadow-[0_0_45px_rgba(249,203,5,0.6)] transition-all duration-500">
                    <div className="relative w-full h-full rounded-full overflow-hidden bg-slate-950">
                      <Image
                        src="/assets/logo.jpg"
                        alt="VR Associates Metallic Emblem"
                        fill
                        className="object-cover"
                        priority
                      />
                    </div>
                  </div>

                  <h2 className="mt-4 text-2xl font-black tracking-wider text-white group-hover:text-amber-400 transition-colors drop-shadow-md">
                    {cmsData.company.name}
                  </h2>
                  <p className="text-xs uppercase tracking-widest text-amber-400 font-extrabold mt-1">
                    {cmsData.company.category}
                  </p>
                  <span className="text-[10px] font-semibold text-slate-300 mt-2 bg-white/10 hover:bg-white/20 backdrop-blur-md px-3.5 py-1 rounded-full border border-white/20 transition-all flex items-center gap-1.5 shadow-sm">
                    🔍 Click emblem to enlarge
                  </span>
                </div>

                {/* Quick Service Highlights Pills */}
                <div className="pt-4 border-t border-white/10 space-y-3 relative z-10">
                  <div className="flex items-center justify-between text-[11px] text-slate-300 font-extrabold px-1">
                    <span>KEY DISCIPLINES</span>
                    <span className="text-amber-400">ALL-IN-ONE DESK</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {cmsData.services.slice(0, 4).map((srv) => (
                      <Link
                        key={srv.id}
                        href={`/services#${srv.id}`}
                        className="p-2.5 bg-white/5 hover:bg-amber-400/20 backdrop-blur-md rounded-xl border border-white/10 hover:border-amber-400 text-slate-200 hover:text-white flex items-center gap-2 transition-all group/item shadow-sm"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 group-hover/item:scale-125 transition-transform" />
                        <span className="font-semibold truncate text-[11px]">{srv.title}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Poster reference link button */}
                <div className="mt-5 pt-3 border-t border-white/10 text-center relative z-10">
                  <Link
                    href="/services-poster"
                    className="text-xs text-amber-400 hover:text-amber-300 font-bold inline-flex items-center gap-1.5 transition hover:translate-x-1 duration-200"
                  >
                    <span>View Official Statutory Services Poster &rarr;</span>
                  </Link>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 2. ABOUT VR ASSOCIATES SECTION */}
      {/* ======================================================== */}
      <section id="about" className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Visual Column */}
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-slate-200 hover:border-amber-400 bg-[#061D43] group transition-all duration-300 p-2 sm:p-3">
                <div className="relative w-full rounded-2xl overflow-hidden bg-slate-950">
                  <Image
                    src="/assets/about-showcase.jpg"
                    alt="VR Associates Professional Consultancy Showcase"
                    width={1024}
                    height={576}
                    priority
                    className="w-full h-auto object-contain rounded-2xl group-hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>
                <div className="pt-4 pb-2 px-3 text-center sm:text-left">
                  <span className="text-xs font-black text-amber-400 tracking-wider uppercase block mb-1">
                    Digital Compliance Hub
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-white leading-snug">
                    {cmsData.company.headline}
                  </h3>
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-900 text-xs font-bold uppercase tracking-wider">
                <FileText className="w-3.5 h-3.5 text-blue-800" />
                <span>About {cmsData.company.name}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                Your Trusted Partner in Business Compliance
              </h2>

              <p className="text-slate-600 text-base leading-relaxed">
                <strong>{cmsData.company.name}</strong> operates as a specialized consultancy focused on Labour Laws, Statutory Registrations, Social Security compliance, and Corporate Licencing. We provide enterprises with structured compliance workflows to remain aligned with statutory mandates seamlessly.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="p-1 rounded-lg bg-blue-100 text-blue-900 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">End-to-End Compliance Accountability</h4>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                      Managing registrations, periodic returns, monthly challans, employee coverage, and audits under a single advisory roof.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="p-1 rounded-lg bg-blue-100 text-blue-900 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Pan-India Regulatory Reach</h4>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                      Expertise spanning Delhi, Uttar Pradesh, Haryana, and other commercial regions across India.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="p-1 rounded-lg bg-blue-100 text-blue-900 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Direct Consultant Access</h4>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                      Speak directly with knowledgeable professionals via call and WhatsApp without unnecessary delays or automated call trees.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap gap-4 items-center">
                <a
                  href="#contact"
                  className="bg-[#1E293B] hover:bg-[#334155] text-white font-bold px-6 py-3 rounded-xl text-sm transition-all shadow-md"
                >
                  Contact Our Advisors
                </a>
                <a
                  href={`tel:${primaryPhone.raw}`}
                  className="text-slate-700 hover:text-blue-900 font-semibold text-sm flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-amber-500" />
                  <span>Call {primaryPhone.display}</span>
                </a>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 3. DYNAMIC SERVICES SHOWCASE */}
      {/* ======================================================== */}
      <section id="services" className="py-24 bg-[#F5F7FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold tracking-widest text-slate-800 uppercase bg-amber-400/20 px-3 py-1 rounded-full border border-amber-400/30">
              Core Capabilities
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
              Our Professional Services
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Structured, error-free compliance and registration services designed to give business owners absolute peace of mind.
            </p>
          </div>

          {/* Dynamic Service Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cmsData.services.map((s) => (
              <div
                key={s.id}
                id={s.id}
                className="bg-white hover:bg-[#061D43] rounded-2xl p-6 border-2 border-slate-200 hover:border-amber-400 shadow-sm hover:shadow-2xl hover:shadow-amber-400/35 hover:-translate-y-3 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Dynamic light reflection sweep on hover */}
                <div className="card-shimmer" />

                {/* Glowing top accent stripe */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-slate-200 group-hover:bg-gradient-to-r group-hover:from-amber-400 group-hover:via-yellow-300 group-hover:to-amber-500 transition-all duration-300" />

                <div className="relative z-10">
                  {/* Icon Box with 3D scale and gentle rotation */}
                  <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200/60 flex items-center justify-center mb-5 group-hover:bg-amber-400 group-hover:border-amber-300 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-sm">
                    <div className="transition-all duration-300 group-hover:scale-105">
                      {getServiceIcon(s.icon)}
                    </div>
                  </div>

                  {/* Category Badge */}
                  <span className="text-[11px] font-black text-amber-600 group-hover:text-amber-400 uppercase tracking-widest block mb-1.5 transition-colors">
                    {s.category}
                  </span>

                  {/* Service Title */}
                  <h3 className="text-xl font-black text-[#061D43] group-hover:text-white transition-colors duration-200 leading-snug">
                    {s.title}
                  </h3>

                  {/* Short Description */}
                  <p className="text-slate-600 group-hover:text-slate-200 text-xs sm:text-sm mt-2.5 leading-relaxed transition-colors duration-200 font-medium">
                    {s.shortDesc}
                  </p>

                  <div className="my-5 border-t border-slate-100 group-hover:border-slate-700/80 transition-colors"></div>

                  {/* Feature Checklist Points */}
                  <ul className="space-y-2.5 text-xs text-slate-700 group-hover:text-white transition-colors font-medium">
                    {s.points.map((p, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="text-amber-500 group-hover:text-amber-400 font-black text-sm shrink-0 leading-none mt-0.5 group-hover:scale-125 transition-transform duration-200">
                          ✓
                        </span>
                        <span className="leading-tight">{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card CTA Action with interactive glow */}
                <div className="pt-6 mt-4 border-t border-slate-100 group-hover:border-slate-700/80 transition-colors relative z-10">
                  <a
                    href="#contact"
                    className="w-full py-3 px-4 rounded-xl bg-slate-50 group-hover:bg-amber-400 text-slate-800 group-hover:text-[#04122B] font-extrabold text-xs flex items-center justify-center gap-2 transition-all duration-300 shadow-sm group-hover:shadow-lg group-hover:shadow-amber-400/40"
                  >
                    <span>Inquire for {s.title}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Under Service Banner with solid high-contrast dark background */}
          <div className="mt-14 bg-[#061D43] border-2 border-slate-700 rounded-3xl p-8 sm:p-10 text-white shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
            <div className="space-y-2 text-center md:text-left z-10">
              <span className="text-[11px] font-black text-amber-400 uppercase tracking-widest block">
                Expert Guidance
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Need assistance with a customized statutory filing?
              </h3>
              <p className="text-sm text-slate-200 max-w-xl font-medium">
                Our advisors will review your business configuration and formulate an exact compliance roadmap.
              </p>
            </div>
            <a
              href={`https://wa.me/${primaryPhone.whatsapp}?text=Hello%20VR%20Associates,%20I%20need%20assistance%20with%20custom%20compliance.`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-7 py-4 rounded-xl text-sm flex items-center gap-2.5 shrink-0 shadow-xl hover:shadow-emerald-500/30 hover:-translate-y-0.5 transition-all z-10"
            >
              <MessageSquare className="w-5 h-5 text-slate-950" />
              <span>Chat With an Advisor</span>
            </a>
          </div>

        </div>
      </section>

      {/* ======================================================== */}
      {/* 4. WHY CHOOSE VR ASSOCIATES SECTION (DYNAMIC CAROUSEL) */}
      {/* ======================================================== */}
      <section id="why-us" className="py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold tracking-widest text-slate-800 uppercase bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Value Proposition
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
              Why Choose {cmsData.company.name}?
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Reliable, dependable advisory tailored to protect your enterprise from compliance pitfalls.
            </p>
          </div>

          {/* Auto-scrolling interactive carousel with dynamic items */}
          <WhyChooseCarousel items={cmsData.whyChooseUs} />

        </div>
      </section>

      {/* ======================================================== */}
      {/* 5. WORK PROCESS (DYNAMIC STEPS) */}
      {/* ======================================================== */}
      <section id="process" className="py-24 bg-white text-slate-800 relative overflow-hidden border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
            <span className="text-xs font-black tracking-widest text-blue-900 uppercase bg-blue-50 px-4 py-1.5 rounded-full border border-blue-200 shadow-sm inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Step-by-Step Execution</span>
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
              Our Work Process
            </h2>
            <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              How we take your organization from initial requirement discovery to seamless routine compliance.
            </p>
          </div>

          {/* Connected timeline cards container */}
          <div className="relative">
            {/* Horizontal timeline connector bar for desktop */}
            <div className="hidden lg:block absolute top-[52px] left-[5%] right-[5%] h-1 bg-gradient-to-r from-amber-400/20 via-amber-400/60 to-amber-400/20 z-0" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
              {cmsData.workProcess.map((proc, index) => (
                <div
                  key={proc.step || index}
                  className="bg-[#F8FAFC] hover:bg-[#061D43] rounded-3xl p-7 border-2 border-slate-200 hover:border-amber-400 shadow-md hover:shadow-2xl hover:shadow-amber-400/25 hover:-translate-y-3 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
                >
                  <div className="card-shimmer" />

                  {/* Top Step Pill Badge */}
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-13 h-13 rounded-2xl bg-white group-hover:bg-amber-400 border border-slate-200 group-hover:border-amber-300 flex items-center justify-center text-xl font-black text-[#061D43] group-hover:text-slate-950 transition-all duration-300 shadow-sm group-hover:scale-110 group-hover:rotate-6">
                        {proc.step || `0${index + 1}`}
                      </div>
                      <span className="text-[11px] font-black uppercase tracking-wider text-slate-500 group-hover:text-amber-300 bg-white group-hover:bg-slate-900 px-2.5 py-1 rounded-full border border-slate-200 group-hover:border-slate-700 transition-colors shadow-xs">
                        Phase {index + 1}
                      </span>
                    </div>

                    <h3 className="text-lg font-black text-slate-900 group-hover:text-white mb-3 leading-snug transition-colors duration-200">
                      {proc.title}
                    </h3>

                    <p className="text-xs text-slate-600 group-hover:text-slate-200 leading-relaxed transition-colors duration-200">
                      {proc.desc}
                    </p>
                  </div>

                  {/* Bottom Progress Footprint */}
                  <div className="pt-6 mt-6 border-t border-slate-200 group-hover:border-slate-700 flex items-center justify-between text-[11px] text-slate-500 group-hover:text-slate-200 transition-colors">
                    <span className="flex items-center gap-1.5 font-bold">
                      <Clock className="w-3.5 h-3.5 text-amber-500 group-hover:text-amber-400" />
                      <span>Stage 0{index + 1} of 0{cmsData.workProcess.length}</span>
                    </span>
                    <span className="w-2 h-2 rounded-full bg-slate-300 group-hover:bg-amber-400 transition-colors" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Process CTA Banner */}
          <div className="mt-16 text-center">
            <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-slate-100 p-2 sm:pr-8 rounded-full border border-slate-200">
              <span className="bg-[#061D43] text-amber-400 text-xs font-black px-4 py-2 rounded-full uppercase tracking-wider">
                Fast Turnaround
              </span>
              <span className="text-xs sm:text-sm font-semibold text-slate-700">
                Most statutory registrations completed within standard government SLA timelines.
              </span>
              <a
                href="#contact"
                className="text-xs font-extrabold text-blue-900 hover:text-blue-700 flex items-center gap-1 underline underline-offset-4"
              >
                <span>Consult Our Advisors</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* ======================================================== */}
      {/* 6. CONTACT & LEAD INQUIRY FORM */}
      {/* ======================================================== */}
      <section id="contact" className="py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

            {/* Left Contact Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-900 text-xs font-bold uppercase tracking-wider">
                <Phone className="w-3.5 h-3.5 text-blue-800" />
                <span>Get In Touch</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                Ready to Streamline Your Business Compliance?
              </h2>

              <p className="text-slate-600 text-base leading-relaxed">
                Connect with our advisory desk today. Whether you need an urgent PF/ESIC code, monthly payroll management, or complete labour law advisory, our team is at your service.
              </p>

              <div className="space-y-4 pt-2">
                {/* Direct Call Card */}
                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-900 shrink-0">
                    <Phone className="w-5 h-5 text-blue-900" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Call Us Directly</h4>
                    <p className="text-xs text-slate-500 mb-2">Speak with a compliance consultant</p>
                    <div className="space-y-1">
                      <a
                        href={`tel:${primaryPhone.raw}`}
                        className="block text-blue-900 hover:text-blue-700 font-bold text-sm"
                      >
                        {primaryPhone.display}
                      </a>
                      <a
                        href={`tel:${secondaryPhone.raw}`}
                        className="block text-blue-900 hover:text-blue-700 font-bold text-sm"
                      >
                        {secondaryPhone.display}
                      </a>
                    </div>
                  </div>
                </div>

                {/* WhatsApp Card */}
                <div className="p-5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-800 shrink-0">
                    <MessageSquare className="w-5 h-5 text-emerald-700" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">WhatsApp Business Support</h4>
                    <p className="text-xs text-slate-600 mb-2">Instant messaging for quick questions &amp; document queries</p>
                    <a
                      href={`https://wa.me/${primaryPhone.whatsapp}?text=Hello%20VR%20Associates,%20I%20would%20like%20to%20consult%20regarding%20business%20compliance.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-white px-3 py-1.5 rounded-lg border border-emerald-300 shadow-sm"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Start WhatsApp Chat &rarr;</span>
                    </a>
                  </div>
                </div>

                {/* Email Card */}
                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-900 shrink-0">
                    <FileText className="w-5 h-5 text-amber-800" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Official Email</h4>
                    <p className="text-xs text-slate-500 mb-1">For formal queries and proposals</p>
                    <a
                      href={`mailto:${cmsData.company.email}`}
                      className="text-blue-900 hover:text-blue-700 font-bold text-sm break-all"
                    >
                      {cmsData.company.email}
                    </a>
                  </div>
                </div>

                {/* Social Channels Card */}
                <div className="p-5 rounded-xl bg-gradient-to-r from-pink-50/70 via-purple-50/50 to-blue-50/70 border border-slate-200">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-bold text-slate-900 text-sm">Connect on Social Platforms</h4>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Official Handles</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {socials.instagram && (
                      <a
                        href={socials.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-pink-200 hover:border-pink-500 text-pink-600 hover:text-pink-700 shadow-sm transition-all group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-pink-100 flex items-center justify-center text-pink-600 group-hover:scale-110 transition-transform">
                          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                          </svg>
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-800">Instagram</div>
                          <div className="text-[11px] text-pink-600 font-medium">@vr.associates99</div>
                        </div>
                      </a>
                    )}

                    {socials.facebook && (
                      <a
                        href={socials.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-blue-200 hover:border-blue-500 text-blue-600 hover:text-blue-700 shadow-sm transition-all group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                          </svg>
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-800">Facebook</div>
                          <div className="text-[11px] text-blue-600 font-medium">VR Associates Page</div>
                        </div>
                      </a>
                    )}
                  </div>
                </div>

              </div>

            </div>

            {/* Consultation Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="bg-[#F5F7FA] p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-sm">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">
                  Request a Free Callback
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mb-6">
                  Fill in your details and an advisor will connect with you within 24 hours.
                </p>

                {submitted ? (
                  <div className="p-6 bg-emerald-100 border border-emerald-300 rounded-2xl text-emerald-900 text-center space-y-3">
                    <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                    <h4 className="font-bold text-lg">Thank You! Your Inquiry is Received.</h4>
                    <p className="text-sm">
                      Our consultant will contact you on <strong>{formData.phone}</strong> shortly. For urgent help, please reach out via WhatsApp.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="text-xs text-emerald-700 underline font-semibold mt-2"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Ramesh Kumar"
                          className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="e.g. 9876543210"
                          className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="e.g. info@business.com"
                          className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                          Service Required
                        </label>
                        <select
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400"
                        >
                          {cmsData.services.map((s) => (
                            <option key={s.id} value={s.title}>
                              {s.title}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Brief Requirements / Message
                      </label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Please describe your business requirements or any pending compliance notices..."
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 bg-amber-400 hover:bg-amber-500 text-[#04122B] font-extrabold rounded-xl text-base shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      <Send className="w-5 h-5 text-[#04122B]" />
                      <span>{isSubmitting ? "Submitting Inquiry..." : "Submit Consultation Request"}</span>
                    </button>

                    <p className="text-[11px] text-slate-500 text-center pt-1">
                      🔒 Your commercial information remains private and confidential. No promotional spam.
                    </p>
                  </form>
                )}

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* LOGO ENLARGEMENT MODAL LIGHTBOX */}
      {/* ======================================================== */}
      {logoModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLogoModalOpen(false)}
        >
          <div
            className="relative max-w-lg w-full bg-[#061D43] rounded-3xl border-2 border-amber-400 p-8 text-center text-white shadow-2xl animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLogoModalOpen(false)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 flex items-center justify-center text-sm font-bold"
            >
              ✕
            </button>

            <div className="relative w-64 h-64 sm:w-80 sm:h-80 mx-auto rounded-full overflow-hidden border-4 border-amber-400 shadow-2xl bg-black">
              <Image
                src="/assets/logo.jpg"
                alt="VR Associates Logo"
                fill
                className="object-cover"
              />
            </div>

            <h3 className="text-2xl font-black mt-6 tracking-wider text-white">
              {cmsData.company.name}
            </h3>
            <p className="text-sm font-bold text-amber-400 mt-1 uppercase tracking-widest">
              {cmsData.company.category}
            </p>
            <p className="text-xs text-slate-300 mt-3 max-w-sm mx-auto">
              Official Registered Emblem for VR ASSOCIATES Labour Law &amp; Compliance Consultancy.
            </p>

            <div className="mt-6 flex justify-center gap-3">
              <button
                onClick={() => setLogoModalOpen(false)}
                className="px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-[#04122B] font-extrabold text-xs"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
