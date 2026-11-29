"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ShieldCheck, Award, Users, FileText, Phone, MessageSquare } from "lucide-react";
import { COMPANY_DETAILS, WHY_CHOOSE_US } from "@/data/company";

export default function AboutPage() {
  const [data, setData] = useState({
    company: COMPANY_DETAILS,
    whyChooseUs: WHY_CHOOSE_US,
  });

  useEffect(() => {
    fetch("/api/cms", { cache: "no-store" })
      .then((res) => res.json())
      .then((json) => {
        if (json.success && json.data) {
          setData({
            company: { ...COMPANY_DETAILS, ...json.data.company },
            whyChooseUs: Array.isArray(json.data.whyChooseUs) && json.data.whyChooseUs.length > 0 ? json.data.whyChooseUs : WHY_CHOOSE_US,
          });
        }
      })
      .catch((err) => console.log(err));
  }, []);

  const primaryPhone = data.company.phones?.[0] || COMPANY_DETAILS.phones[0];

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-slate-800">
      {/* Top Banner Header */}
      <section className="bg-[#061D43] text-white py-16 px-4 sm:px-8 border-b border-slate-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-amber-400 text-slate-300 hover:text-[#04122B] text-xs font-bold transition duration-200 border border-slate-700 w-fit group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to Home</span>
          </Link>
          <div className="space-y-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block">
              Corporate Overview
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
              About {data.company.name}
            </h1>
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl font-medium">
              {data.company.category} — Your dedicated partner for complete statutory compliance, labour laws, and business registrations.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Mission & Vision Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-800 bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
              Who We Are
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#061D43] leading-tight">
              Delivering Statutory Precision, Legal Compliance &amp; Business Security
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              At <strong>{data.company.name}</strong>, we recognize that staying compliant with constantly evolving central and state labour legislations can be demanding. Our consultancy provides specialized advisory, filing, and audit management for enterprises across India.
            </p>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              From new enterprise setup and EPFO/ESIC registrations to monthly payroll management, GST compliance, and PSARA security licensing, our multidisciplinary advisors protect your business from statutory penalties and inspections.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm flex items-start gap-3">
                <ShieldCheck className="w-6 h-6 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">100% Statutory Precision</h4>
                  <p className="text-xs text-slate-500 mt-1">Zero-defect filings verified by senior labour practitioners.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm flex items-start gap-3">
                <Award className="w-6 h-6 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Pan-India Reach</h4>
                  <p className="text-xs text-slate-500 mt-1">Multi-state compliance support across state commercial jurisdictions.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border-4 border-white shadow-2xl bg-[#061D43] p-8 text-white space-y-6">
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-amber-400 bg-slate-900 shrink-0">
                  <Image src="/assets/logo.jpg" alt="VR Associates Logo" fill className="object-cover" />
                </div>
                <div>
                  <h3 className="font-black text-lg text-white">{data.company.name}</h3>
                  <p className="text-xs text-amber-400 font-semibold">{data.company.category}</p>
                </div>
              </div>

              <div className="space-y-3 text-xs text-slate-300">
                <p>📍 Complete statutory &amp; legal solutions under one single roof.</p>
                <p>💼 Serving startups, MSMEs, manufacturing, services &amp; corporates.</p>
                <p>⚡ Fast turnaround with dedicated advisor communication.</p>
              </div>

              <div className="pt-4 border-t border-slate-700/80 flex flex-col gap-3">
                <Link
                  href="/#contact"
                  className="w-full text-center py-3 rounded-xl bg-amber-400 hover:bg-amber-500 text-[#04122B] font-extrabold text-xs shadow-md transition"
                >
                  Schedule an Executive Consultation
                </Link>
                <a
                  href={`tel:${primaryPhone.raw}`}
                  className="w-full text-center py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-600 transition"
                >
                  Call {primaryPhone.display}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Core Values Section */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-blue-900 uppercase tracking-widest bg-blue-100 px-3 py-1 rounded-full">
              Our Value Proposition
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-[#061D43]">
              Why Leading Enterprises Trust Us
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.whyChooseUs.map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                <span className="w-8 h-8 rounded-lg bg-amber-400 text-slate-950 font-black text-xs flex items-center justify-center">
                  0{idx + 1}
                </span>
                <h4 className="font-bold text-slate-900 text-base">{item.title}</h4>
                <p className="text-slate-600 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Ribbon */}
        <div className="bg-[#061D43] text-white p-8 sm:p-12 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-black text-white">Need an end-to-end statutory audit?</h3>
            <p className="text-slate-300 text-xs sm:text-sm">Connect with our senior compliance officers today for a comprehensive evaluation.</p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/#contact"
              className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-500 text-[#04122B] font-extrabold text-xs shadow-md transition"
            >
              Get Free Consultation
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
