"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ShieldCheck, CheckCircle2, Phone, MessageSquare, Users, Calculator, Gavel, Receipt, ShieldAlert, Store, FileCheck2 } from "lucide-react";
import { SERVICES, COMPANY_DETAILS } from "@/data/company";

const getIcon = (iconName: string) => {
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
    default:
      return <FileCheck2 className="w-6 h-6 text-amber-500" />;
  }
};

export default function ServicesPage() {
  const [services, setServices] = useState(SERVICES);
  const primaryPhone = COMPANY_DETAILS.phones[0];

  useEffect(() => {
    fetch("/api/cms", { cache: "no-store" })
      .then((res) => res.json())
      .then((json) => {
        if (json.success && json.data && Array.isArray(json.data.services) && json.data.services.length > 0) {
          setServices(json.data.services);
        }
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-slate-800">
      {/* Header */}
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
              Statutory Services Portfolio
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
              Compliance &amp; Legal Solutions
            </h1>
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl font-medium">
              End-to-end guidance for EPFO, ESIC, payroll computation, state labour laws, GST filings, and business licensing.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#061D43]">
              All Compliance Practices ({services.length})
            </h2>
            <p className="text-xs text-slate-500">
              Select any practice below to consult or request direct assistance
            </p>
          </div>

          <Link
            href="/services-poster"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-500 text-[#04122B] text-xs font-extrabold shadow-sm transition"
          >
            <span>View Full Official Services Chart</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s) => (
            <div
              key={s.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {getIcon(s.icon)}
                  </div>
                  <span className="text-[11px] font-bold text-blue-900 bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-full uppercase">
                    {s.category}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-black text-slate-900 group-hover:text-blue-900 transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    {s.shortDesc}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">
                    Key Deliverables:
                  </span>
                  <ul className="space-y-1.5">
                    {s.points.map((pt, idx) => (
                      <li key={idx} className="text-xs text-slate-600 flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100">
                <Link
                  href="/#contact"
                  className="w-full py-2.5 rounded-xl bg-slate-50 group-hover:bg-[#061D43] text-slate-700 group-hover:text-white font-extrabold text-xs flex items-center justify-center gap-2 transition-all"
                >
                  <span>Inquire for {s.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Contact Box */}
        <div className="bg-[#061D43] text-white p-8 sm:p-10 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-black text-white">Need Customized Enterprise Advisory?</h3>
            <p className="text-slate-300 text-xs sm:text-sm">Speak with our labour consultants directly via phone or WhatsApp.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`tel:${primaryPhone.raw}`}
              className="px-5 py-3 rounded-xl bg-white hover:bg-slate-100 text-[#04122B] font-extrabold text-xs shadow-md transition flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#061D43]" />
              <span>{primaryPhone.display}</span>
            </a>
            <a
              href={`https://wa.me/${primaryPhone.whatsapp}?text=Hello%20VR%20Associates,%20I%20need%20custom%20service%20guidance.`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs shadow-md transition flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Chat</span>
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
