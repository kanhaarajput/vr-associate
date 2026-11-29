"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MessageSquare, ArrowUpRight } from "lucide-react";
import { COMPANY_DETAILS, SERVICES } from "@/data/company";
import { DEFAULT_FOOTER, DEFAULT_SOCIALS, CMSFooter, CMSSocialLinks } from "@/lib/cmsTypes";

export default function Footer() {
  const [currentYear, setCurrentYear] = useState(2026);
  const [footerData, setFooterData] = useState<{
    company: typeof COMPANY_DETAILS & { footer?: CMSFooter; socials?: CMSSocialLinks };
    services: typeof SERVICES;
  }>({
    company: {
      ...COMPANY_DETAILS,
      footer: DEFAULT_FOOTER,
      socials: DEFAULT_SOCIALS,
    },
    services: SERVICES,
  });

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());

    fetch("/api/cms", { cache: "no-store" })
      .then((res) => res.json())
      .then((json) => {
        if (json.success && json.data) {
          setFooterData({
            company: {
              ...COMPANY_DETAILS,
              ...json.data.company,
              footer: {
                ...DEFAULT_FOOTER,
                ...(json.data.company?.footer || {}),
              },
              socials: {
                ...DEFAULT_SOCIALS,
                ...(json.data.company?.socials || {}),
              },
            },
            services: Array.isArray(json.data.services) && json.data.services.length > 0 ? json.data.services : SERVICES,
          });
        }
      })
      .catch((err) => console.log("Using initial footer data:", err));
  }, []);

  const company = footerData.company;
  const footer = company.footer || DEFAULT_FOOTER;
  const socials = company.socials || DEFAULT_SOCIALS;
  const services = footerData.services;
  const primaryPhone = company.phones?.[0] || COMPANY_DETAILS.phones[0];
  const secondaryPhone = company.phones?.[1] || COMPANY_DETAILS.phones[1];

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
                  {company.name}
                </h3>
                <p className="text-xs text-amber-400 font-medium">
                  {company.category}
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              {footer.tagline}
            </p>
            <div className="flex items-center gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-950/60 border border-emerald-700 text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                {footer.badgeText}
              </span>
            </div>

            {/* Social Media Links */}
            <div className="pt-3">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">
                Follow Our Social Channels
              </div>
              <div className="flex items-center gap-2.5">
                {socials.instagram && (
                  <a
                    href={socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="VR Associates on Instagram"
                    className="group flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gradient-to-r from-fuchsia-600/20 via-pink-600/20 to-amber-600/20 hover:from-fuchsia-600 hover:via-pink-600 hover:to-amber-500 border border-pink-500/30 hover:border-transparent text-pink-300 hover:text-white transition-all duration-300 shadow-sm hover:shadow-pink-500/25 text-xs font-semibold"
                  >
                    <svg className="w-4 h-4 fill-current shrink-0 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                    <span>Instagram</span>
                  </a>
                )}

                {socials.facebook && (
                  <a
                    href={socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="VR Associates on Facebook"
                    className="group flex items-center gap-2 px-3 py-1.5 rounded-xl bg-blue-600/20 hover:bg-blue-600 border border-blue-500/30 hover:border-transparent text-blue-300 hover:text-white transition-all duration-300 shadow-sm hover:shadow-blue-500/25 text-xs font-semibold"
                  >
                    <svg className="w-4 h-4 fill-current shrink-0 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                    <span>Facebook</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Key Services (Dynamic list) */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wide uppercase mb-4 flex items-center gap-2">
              <span className="w-1.5 h-3.5 bg-amber-400 rounded-sm"></span>
              Our Key Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`#${s.id}`}
                    className="hover:text-amber-400 transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="text-slate-600 group-hover:text-amber-400 transition-colors">›</span>
                    <span className="truncate">{s.title}</span>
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
                  About {company.name}
                </Link>
              </li>
              <li>
                <Link href="#why-us" className="hover:text-amber-400 transition-colors">
                  Why Choose Us
                </Link>
              </li>
              <li>
                <Link href="#process" className="hover:text-amber-400 transition-colors">
                  Work Process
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
                      href={`tel:${primaryPhone.raw}`}
                      className="block text-white hover:text-amber-400 font-medium transition-colors"
                    >
                      {primaryPhone.display}
                    </a>
                    {secondaryPhone && (
                      <a
                        href={`tel:${secondaryPhone.raw}`}
                        className="block text-white hover:text-amber-400 font-medium transition-colors"
                      >
                        {secondaryPhone.display}
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageSquare className="w-4 h-4 text-emerald-400 mt-1 shrink-0" />
                <div>
                  <div className="text-xs text-slate-400">WhatsApp Instant Connect</div>
                  <a
                    href={`https://wa.me/${primaryPhone.whatsapp}?text=Hello%20VR%20Associates`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-white hover:text-emerald-400 font-medium transition-colors mt-0.5"
                  >
                    💬 WhatsApp Chat Available
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-amber-400 mt-1 shrink-0" />
                <div>
                  <div className="text-xs text-slate-400">Email Inquiry</div>
                  <a
                    href={`mailto:${company.email}`}
                    className="block text-white hover:text-amber-400 font-medium transition-colors mt-0.5 break-all"
                  >
                    {company.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Legal Disclaimer Box */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 text-xs text-slate-300 space-y-4">
          <p className="leading-relaxed bg-slate-900/60 p-4 rounded-xl border border-slate-800">
            {footer.disclaimer}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-400 text-xs">
            <p>
              &copy; {currentYear} {company.name}. {footer.copyrightText}
            </p>
            <div className="flex items-center gap-6">
              <span className="text-slate-400">Pan-India Support</span>
              <span>•</span>
              <span className="text-slate-400">Corporate Compliance</span>
              <span>•</span>
              <a href="#contact" className="hover:text-amber-400 transition-colors">
                Request Callback
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
