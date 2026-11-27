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
  Award,
  Send
} from "lucide-react";
import {
  COMPANY_DETAILS,
  SERVICES,
  WHY_CHOOSE_US,
  WORK_PROCESS
} from "@/data/company";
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
  const [cmsData, setCmsData] = useState({
    company: COMPANY_DETAILS,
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

  // Sync live dynamic content from CMS store
  useEffect(() => {
    fetch("/api/cms")
      .then((res) => res.json())
      .then((json) => {
        if (json.success && json.data) {
          setCmsData({
            company: json.data.company || COMPANY_DETAILS,
            services: json.data.services || SERVICES,
            whyChooseUs: json.data.whyChooseUs || WHY_CHOOSE_US,
            workProcess: json.data.workProcess || WORK_PROCESS,
          });
        }
      })
      .catch((err) => console.log("Using initial data:", err));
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

  return (
    <div className="flex flex-col">
      {/* ======================================================== */}
      {/* 1. HERO SECTION WITH ANIMATED FLOATING BUBBLES */}
      {/* ======================================================== */}
      <section className="relative bg-[#061D43] text-white pt-16 pb-24 lg:pt-20 lg:pb-32 border-b border-slate-800 overflow-hidden">
        {/* Animated Floating Bubbles */}
        <FloatingBubbles />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0F172A] border border-amber-400/40 text-amber-400 text-xs sm:text-sm font-semibold tracking-wide">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Your Trusted Compliance Partner for Businesses</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.15] text-white">
                Compliance Made Simple.{" "}
                <span className="text-amber-400">
                  Business Made Stronger.
                </span>
              </h1>

              {/* Supporting Copy */}
              <p className="text-base sm:text-lg text-slate-200 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Complete business registration, labour law and compliance solutions under one roof. We help enterprises manage their statutory responsibilities with professional guidance and timely assistance.
              </p>

              {/* Key Highlights bullet points */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs sm:text-sm text-slate-200 font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>EPFO &amp; ESIC Management</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Payroll &amp; Labour Laws</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>GST &amp; All Business Licences</span>
                </div>
              </div>

              {/* Call to Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                <a
                  href="#contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-500 text-[#04122B] font-extrabold px-7 py-3.5 rounded-xl text-base shadow-lg transition-all"
                >
                  <ShieldCheck className="w-5 h-5 text-[#04122B]" />
                  <span>Get Free Consultation</span>
                </a>

                <a
                  href="#services"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#334155] hover:bg-[#0f4487] border border-slate-700 text-white font-semibold px-6 py-3.5 rounded-xl text-base transition-all"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4 text-amber-400" />
                </a>
              </div>

              {/* Direct call & whatsapp badge */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-3 text-xs text-slate-300">
                <span>Immediate Inquiry:</span>
                <a
                  href={`tel:${COMPANY_DETAILS.phones[0].raw}`}
                  className="text-amber-400 hover:text-amber-300 font-bold transition"
                >
                  📞 {COMPANY_DETAILS.phones[0].display}
                </a>
                <span>•</span>
                <a
                  href={`https://wa.me/${COMPANY_DETAILS.phones[0].whatsapp}?text=Hello%20VR%20Associates`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 font-bold transition"
                >
                  💬 WhatsApp Available
                </a>
              </div>
            </div>

            {/* Right Column: Hero Visual with VR Associates Logo Emblem */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-md bg-[#0F172A] p-7 rounded-3xl border border-slate-700/80 shadow-2xl hover:border-amber-400 hover:shadow-amber-400/20 hover:-translate-y-1 transition-all duration-300 group">

                {/* Visual Emblem Centerpiece with click-to-preview and hover animation */}
                <div
                  onClick={() => setLogoModalOpen(true)}
                  className="flex flex-col items-center text-center pb-6 border-b border-slate-800 cursor-pointer"
                  title="Click to view full VR emblem"
                >
                  <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border-4 border-amber-400 shadow-2xl bg-black group-hover:scale-105 group-hover:border-amber-300 group-hover:shadow-amber-400/40 transition-all duration-300">
                    <Image
                      src="/assets/logo.jpg"
                      alt="VR Associates Metallic Emblem"
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                  <h2 className="mt-4 text-2xl font-black tracking-wider text-white group-hover:text-amber-400 transition-colors">
                    VR ASSOCIATES
                  </h2>
                  <p className="text-xs uppercase tracking-widest text-amber-400 font-bold mt-1">
                    Labour Law &amp; Compliance Consultancy
                  </p>
                  <span className="text-[11px] text-slate-400 mt-2 bg-slate-800/80 px-3 py-0.5 rounded-full border border-slate-700 group-hover:text-amber-400 group-hover:border-amber-400/50 transition-all flex items-center gap-1">
                    🔍 Click emblem to enlarge
                  </span>
                </div>

                {/* Quick Service Highlights */}
                <div className="mt-6 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-300 font-bold px-1">
                    <span>COMPLETE SOLUTION</span>
                    <span className="text-amber-400">UNDER ONE ROOF</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <a href="#epfo" className="p-3 bg-[#1E293B] hover:bg-[#334155] rounded-xl border border-slate-700/70 hover:border-amber-400 flex items-center gap-2 transition-all">
                      <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                      <span className="text-slate-200 font-medium">EPFO &amp; ESIC</span>
                    </a>
                    <a href="#payroll-hr" className="p-3 bg-[#1E293B] hover:bg-[#334155] rounded-xl border border-slate-700/70 hover:border-amber-400 flex items-center gap-2 transition-all">
                      <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                      <span className="text-slate-200 font-medium">Payroll &amp; HR</span>
                    </a>
                    <a href="#labour-law" className="p-3 bg-[#1E293B] hover:bg-[#334155] rounded-xl border border-slate-700/70 hover:border-amber-400 flex items-center gap-2 transition-all">
                      <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                      <span className="text-slate-200 font-medium">Labour Law</span>
                    </a>
                    <a href="#gst" className="p-3 bg-[#1E293B] hover:bg-[#334155] rounded-xl border border-slate-700/70 hover:border-amber-400 flex items-center gap-2 transition-all">
                      <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                      <span className="text-slate-200 font-medium">GST &amp; Licences</span>
                    </a>
                  </div>
                </div>

                {/* Poster reference link button */}
                <div className="mt-6 pt-4 border-t border-slate-800 text-center">
                  <a
                    href="/assets/services-poster.jpg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-amber-400 hover:text-amber-300 font-medium inline-flex items-center gap-1.5"
                  >
                    <span>Click to view official service brochure &rarr;</span>
                  </a>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 2. ABOUT VR ASSOCIATES SECTION (PREVIOUS CLEAN WHITE) */}
      {/* ======================================================== */}
      <section id="about" className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Visual Column: Complete uncropped showcase image with natural aspect ratio */}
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
                    Complete Business Compliance &amp; Registration Services Under One Roof
                  </h3>
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-blue-900 bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-200">
                <Award className="w-3.5 h-3.5 text-amber-500" />
                <span>About VR Associates</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Your Trusted Partner in Business Compliance
              </h2>

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                <strong>VR ASSOCIATES</strong> operates as a specialized consultancy focused on Labour Laws, Statutory Registrations, Social Security compliance, and Corporate Licencing. We provide enterprises with structured compliance workflows to remain aligned with statutory mandates seamlessly.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3.5">
                  <div className="w-7 h-7 rounded-lg bg-blue-100 flex items-center justify-center text-blue-900 shrink-0 mt-0.5 font-bold text-sm">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">End-to-End Compliance Accountability</h4>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                      Managing registrations, periodic returns, monthly challans, employee coverage, and audits under a single advisory roof.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-7 h-7 rounded-lg bg-blue-100 flex items-center justify-center text-blue-900 shrink-0 mt-0.5 font-bold text-sm">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Pan-India Regulatory Reach</h4>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                      Expertise spanning Delhi, Uttar Pradesh, Haryana, and other commercial regions across India.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-7 h-7 rounded-lg bg-blue-100 flex items-center justify-center text-blue-900 shrink-0 mt-0.5 font-bold text-sm">
                    ✓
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
                  href={`tel:${COMPANY_DETAILS.phones[0].raw}`}
                  className="text-slate-700 hover:text-blue-900 font-semibold text-sm flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-amber-500" />
                  <span>Call {COMPANY_DETAILS.phones[0].display}</span>
                </a>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 3. ALL 8 SERVICES SHOWCASE (PREVIOUS CLEAN LIGHT CARDS) */}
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

          {/* Service Cards Grid (8 Core Services with animated shimmer light & hover glow) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((s) => (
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
              href={`https://wa.me/${COMPANY_DETAILS.phones[0].whatsapp}?text=Hello%20VR%20Associates,%20I%20need%20assistance%20with%20custom%20compliance.`}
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
      {/* 4. WHY CHOOSE VR ASSOCIATES SECTION (PREVIOUS CLEAN WHITE) */}
      {/* ======================================================== */}
      <section id="why-us" className="py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold tracking-widest text-slate-800 uppercase bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Value Proposition
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
              Why Choose VR Associates?
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Reliable, dependable advisory tailored to protect your enterprise from compliance pitfalls.
            </p>
          </div>

          {/* Auto-scrolling interactive carousel */}
          <WhyChooseCarousel items={WHY_CHOOSE_US} />

        </div>
      </section>

      {/* ======================================================== */}
      {/* 5. WORK PROCESS (INTERACTIVE ENHANCED ROADMAP) */}
      {/* ======================================================== */}
      <section id="process" className="py-24 bg-[#061D43] text-white relative overflow-hidden border-b border-slate-800">
        {/* Subtle ambient lighting */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-amber-400/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
            <span className="text-xs font-black tracking-widest text-amber-400 uppercase bg-[#04122B] px-4 py-1.5 rounded-full border border-amber-400/30 shadow-sm inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Step-by-Step Execution</span>
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              Our Work Process
            </h2>
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              How we take your organization from initial requirement discovery to seamless routine compliance.
            </p>
          </div>

          {/* Connected timeline cards container */}
          <div className="relative">
            {/* Horizontal timeline connector bar for desktop */}
            <div className="hidden lg:block absolute top-[52px] left-[5%] right-[5%] h-1 bg-gradient-to-r from-amber-400/20 via-amber-400/60 to-amber-400/20 z-0" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
              {WORK_PROCESS.map((proc, index) => (
                <div
                  key={proc.step}
                  className="bg-[#04122B] hover:bg-gradient-to-b hover:from-[#08285c] hover:to-[#04122B] rounded-3xl p-7 border-2 border-slate-700/80 hover:border-amber-400 shadow-xl hover:shadow-2xl hover:shadow-amber-400/20 hover:-translate-y-3 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
                >
                  {/* Subtle hover shimmer */}
                  <div className="card-shimmer" />

                  {/* Top Step Pill Badge */}
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-13 h-13 rounded-2xl bg-[#061D43] group-hover:bg-amber-400 border border-slate-700 group-hover:border-amber-300 flex items-center justify-center text-xl font-black text-amber-400 group-hover:text-slate-950 transition-all duration-300 shadow-md group-hover:scale-110 group-hover:rotate-6">
                        {proc.step}
                      </div>
                      <span className="text-[11px] font-black uppercase tracking-wider text-slate-400 group-hover:text-amber-300 bg-slate-900/90 px-2.5 py-1 rounded-full border border-slate-700 transition-colors">
                        Phase {index + 1}
                      </span>
                    </div>

                    <h3 className="text-lg font-black text-white group-hover:text-amber-300 mb-3 leading-snug transition-colors duration-200">
                      {proc.title}
                    </h3>

                    <p className="text-xs text-slate-300 group-hover:text-slate-100 leading-relaxed transition-colors duration-200">
                      {proc.desc}
                    </p>
                  </div>

                  {/* Bottom Progress Footprint */}
                  <div className="pt-6 mt-6 border-t border-slate-800/80 group-hover:border-slate-700 flex items-center justify-between text-[11px] text-slate-400 group-hover:text-white transition-colors">
                    <span className="flex items-center gap-1.5 font-bold">
                      <Clock className="w-3.5 h-3.5 text-amber-400" />
                      <span>Stage 0{index + 1} of 05</span>
                    </span>
                    <span className="w-2 h-2 rounded-full bg-slate-600 group-hover:bg-amber-400 transition-colors" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Process CTA Banner */}
          <div className="mt-16 text-center">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#F9CB05] hover:bg-[#ffe14d] text-[#04122B] font-extrabold px-8 py-4 rounded-xl text-sm shadow-xl hover:shadow-amber-400/30 hover:-translate-y-1 transition-all duration-200"
            >
              <ShieldCheck className="w-5 h-5 text-[#04122B]" />
              <span>Initiate Phase 1: Free Discovery Consultation</span>
            </a>
          </div>

        </div>
      </section>

      {/* ======================================================== */}
      {/* 6. CONTACT & FREE CONSULTATION SECTION (PREVIOUS CLEAN LIGHT) */}
      {/* ======================================================== */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

            {/* Contact Details Column */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-xs font-bold tracking-widest text-slate-800 uppercase bg-amber-400/20 px-3 py-1 rounded-full border border-amber-400/30">
                  Direct Consultation
                </span>
                <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-3 tracking-tight">
                  Get Free Consultation For Your Business
                </h2>
                <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
                  Have questions about EPFO/ESIC applicability, GST filing, labour laws, or licensing? Reach out directly to our advisory desk.
                </p>
              </div>

              {/* Direct Touchpoints */}
              <div className="space-y-4">

                {/* Phone Call Card */}
                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-900 shrink-0">
                    <Phone className="w-5 h-5 text-blue-900" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Call Us Directly</h4>
                    <p className="text-xs text-slate-500 mb-2">Speak with a compliance consultant</p>
                    <div className="space-y-1">
                      <a
                        href={`tel:${COMPANY_DETAILS.phones[0].raw}`}
                        className="block text-blue-900 hover:text-blue-700 font-bold text-sm"
                      >
                        {COMPANY_DETAILS.phones[0].display}
                      </a>
                      <a
                        href={`tel:${COMPANY_DETAILS.phones[1].raw}`}
                        className="block text-blue-900 hover:text-blue-700 font-bold text-sm"
                      >
                        {COMPANY_DETAILS.phones[1].display}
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
                      href={`https://wa.me/${COMPANY_DETAILS.phones[0].whatsapp}?text=Hello%20VR%20Associates,%20I%20would%20like%20to%20consult%20regarding%20business%20compliance.`}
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
                      href={`mailto:${COMPANY_DETAILS.email}`}
                      className="text-blue-900 hover:text-blue-700 font-bold text-sm break-all"
                    >
                      {COMPANY_DETAILS.email}
                    </a>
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
                          className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#061D43] text-sm bg-white text-slate-900"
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
                          placeholder="10-digit mobile number"
                          className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#061D43] text-sm bg-white text-slate-900"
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
                          placeholder="name@company.com"
                          className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#061D43] text-sm bg-white text-slate-900"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                          Service of Interest
                        </label>
                        <select
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#061D43] text-sm bg-white text-slate-900"
                        >
                          {SERVICES.map((s) => (
                            <option key={s.id} value={s.title}>
                              {s.title}
                            </option>
                          ))}
                          <option value="General Consultation">General Consultation / Multi-Service</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        How can we help you?
                      </label>
                      <textarea
                        rows={3}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Briefly describe your business entity type, number of staff, or specific compliance questions..."
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#061D43] text-sm bg-white text-slate-900"
                      ></textarea>
                    </div>

                    <p className="text-[11px] text-slate-500">
                      * We respect your privacy. Your information is strictly used for this compliance consultation.
                    </p>

                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#1E293B] hover:bg-[#334155] text-white font-bold px-8 py-3.5 rounded-xl text-sm transition-all shadow-md hover:shadow-lg"
                    >
                      <Send className="w-4 h-4 text-amber-400" />
                      <span>Submit Consultation Request</span>
                    </button>
                  </form>
                )}

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Modal for full logo preview when clicked */}
      {logoModalOpen && (
        <div
          onClick={() => setLogoModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#0F172A] border-2 border-amber-400 p-6 rounded-3xl max-w-sm w-full text-center relative shadow-2xl"
          >
            <button
              onClick={() => setLogoModalOpen(false)}
              className="absolute top-3 right-3 text-slate-400 hover:text-white bg-slate-800 rounded-full w-8 h-8 flex items-center justify-center font-bold"
            >
              ✕
            </button>
            <div className="relative w-48 h-48 mx-auto rounded-full overflow-hidden border-4 border-amber-400 shadow-xl bg-black">
              <Image
                src="/assets/logo.jpg"
                alt="VR Associates Logo Full"
                fill
                className="object-cover"
              />
            </div>
            <h3 className="text-xl font-black text-white mt-4">VR ASSOCIATES</h3>
            <p className="text-xs text-amber-400 font-bold uppercase mt-1">
              Labour Law &amp; Compliance Consultancy
            </p>
            <p className="text-xs text-slate-300 mt-3">
              Metallic silver VR monogram emblem
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
