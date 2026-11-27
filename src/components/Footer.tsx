"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MessageSquare, ArrowUpRight } from "lucide-react";
import { COMPANY_DETAILS, SERVICES } from "@/data/company";

export default function Footer() {
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-[#04122B] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border border-amber-400 bg-slate-900 shrink-0">
                <Image
                  src="/assets/logo.jpg"
                  alt="VR Associates Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="text-xl font-black text-white tracking-wider">
                  VR ASSOCIATES
                </h3>
                <p className="text-xs text-amber-400 font-medium">
                  Labour Law &amp; Compliance Consultancy
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Your trusted partner for end-to-end statutory business compliance, EPFO, ESIC, GST, and enterprise registrations under one single roof.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-950/60 border border-emerald-700 text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Accepting New Inquiries
              </span>
            </div>
          </div>

          {/* Key Services */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wide uppercase mb-4 flex items-center gap-2">
              <span className="w-1.5 h-3.5 bg-amber-400 rounded-sm"></span>
              Our Key Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`#${s.id}`}
                    className="hover:text-amber-400 transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="text-slate-600 group-hover:text-amber-400 transition-colors">›</span>
                    <span>{s.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wide uppercase mb-4 flex items-center gap-2">
              <span className="w-1.5 h-3.5 bg-amber-400 rounded-sm"></span>
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-amber-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#about" className="hover:text-amber-400 transition-colors">
                  About VR Associates
                </Link>
              </li>
              <li>
                <Link href="#why-us" className="hover:text-amber-400 transition-colors">
                  Why Choose Us
                </Link>
              </li>
              <li>
                <Link href="#process" className="hover:text-amber-400 transition-colors">
                  Work Process (5 Steps)
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-amber-400 transition-colors">
                  Consultation &amp; Contact
                </Link>
              </li>
              <li>
                <a
                  href="/assets/services-poster.jpg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-400 transition-colors inline-flex items-center gap-1 text-amber-400/90 font-medium"
                >
                  View Official Services Poster <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact info */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-sm tracking-wide uppercase mb-4 flex items-center gap-2">
              <span className="w-1.5 h-3.5 bg-amber-400 rounded-sm"></span>
              Contact Direct
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-amber-400 mt-1 shrink-0" />
                <div>
                  <div className="text-xs text-slate-400">Phone Support</div>
                  <div className="space-y-1 mt-0.5">
                    <a
                      href={`tel:${COMPANY_DETAILS.phones[0].raw}`}
                      className="block text-white hover:text-amber-400 font-medium transition-colors"
                    >
                      {COMPANY_DETAILS.phones[0].display}
                    </a>
                    <a
                      href={`tel:${COMPANY_DETAILS.phones[1].raw}`}
                      className="block text-white hover:text-amber-400 font-medium transition-colors"
                    >
                      {COMPANY_DETAILS.phones[1].display}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageSquare className="w-4 h-4 text-emerald-400 mt-1 shrink-0" />
                <div>
                  <div className="text-xs text-slate-400">WhatsApp Instant Connect</div>
                  <a
                    href={`https://wa.me/${COMPANY_DETAILS.phones[0].whatsapp}?text=Hello%20VR%20Associates`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors inline-block mt-0.5"
                  >
                    Chat on WhatsApp &rarr;
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-amber-400 mt-1 shrink-0" />
                <div>
                  <div className="text-xs text-slate-400">Official Email</div>
                  <a
                    href={`mailto:${COMPANY_DETAILS.email}`}
                    className="text-white hover:text-amber-400 font-medium transition-colors break-all"
                  >
                    {COMPANY_DETAILS.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer & Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 text-xs text-slate-500 space-y-4">
          <p className="leading-relaxed text-slate-400">
            {COMPANY_DETAILS.disclaimer}
          </p>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-400">
            <p>
              &copy; {currentYear} <strong className="text-slate-300">VR ASSOCIATES</strong>. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <span>Labour Law &amp; Statutory Compliance</span>
              <span>•</span>
              <span>Pan India Advisory</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
