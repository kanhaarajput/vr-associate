"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, MessageSquare, Menu, X, ArrowRight, ShieldCheck } from "lucide-react";
import { COMPANY_DETAILS, SERVICES } from "@/data/company";
import { DEFAULT_SOCIALS, CMSSocialLinks } from "@/lib/cmsTypes";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [navData, setNavData] = useState<{
    phone: typeof COMPANY_DETAILS.phones[0];
    socials: CMSSocialLinks;
    services: typeof SERVICES;
  }>({
    phone: COMPANY_DETAILS.phones[0],
    socials: DEFAULT_SOCIALS,
    services: SERVICES,
  });

  useEffect(() => {
    fetch("/api/cms", { cache: "no-store" })
      .then((res) => res.json())
      .then((json) => {
        if (json.success && json.data) {
          const ph = json.data.company?.phones?.[0] || COMPANY_DETAILS.phones[0];
          const soc = {
            ...DEFAULT_SOCIALS,
            ...(json.data.company?.socials || {}),
          };
          const serv = Array.isArray(json.data.services) && json.data.services.length > 0 ? json.data.services : SERVICES;
          setNavData({ phone: ph, socials: soc, services: serv });
        }
      })
      .catch((err) => console.log("Using initial navbar data:", err));
  }, []);

  const phone = navData.phone;
  const socials = navData.socials;
  const services = navData.services;

  return (
    <header className="sticky top-0 z-50 bg-[#061D43]/95 backdrop-blur-md border-b border-slate-800 shadow-lg text-white transition-all duration-300 hero-animate-slide-down">
      {/* Top micro bar for quick contacts */}
      <div className="bg-white text-slate-800 text-xs py-2 px-4 sm:px-8 border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline font-bold text-[#061D43]">
              Trusted Compliance Partner for Businesses
            </span>
            <span className="sm:hidden font-bold text-[#061D43]">VR Associates</span>
          </div>

          <div className="flex items-center gap-4 ml-auto text-xs font-semibold">
            {/* Social quick links */}
            {socials.instagram && (
              <a
                href={socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Profile"
                className="flex items-center gap-1 text-pink-600 hover:text-pink-700 transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                <span className="hidden sm:inline">Instagram</span>
              </a>
            )}
            {socials.facebook && (
              <a
                href={socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Page"
                className="flex items-center gap-1 text-blue-600 hover:text-blue-700 transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                <span className="hidden sm:inline">Facebook</span>
              </a>
            )}
            <span className="text-slate-300">|</span>
            <a
              href={`tel:${phone.raw}`}
              className="flex items-center gap-1.5 text-slate-800 hover:text-[#0D3970] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-500" />
              <span>{phone.display}</span>
            </a>
            <span className="text-slate-300">|</span>
            <a
              href={`https://wa.me/${phone.whatsapp}?text=Hello%20VR%20Associates,%20I%20would%20like%20to%20inquire%20about%20your%20compliance%20services.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-emerald-600 hover:text-emerald-700 transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <Link href="/" className="flex items-center gap-3.5 group">
          <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-amber-400 shadow-md group-hover:scale-105 transition-transform duration-300 bg-slate-900 shrink-0">
            <Image
              src="/assets/logo.jpg"
              alt="VR Associates Logo"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="text-xl sm:text-2xl font-black tracking-wider text-white group-hover:text-amber-400 transition-colors">
              VR ASSOCIATES
            </span>
            <span className="text-[10px] sm:text-xs text-slate-300 tracking-wide uppercase font-semibold">
              Labour Law &amp; Compliance Consultancy
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium">
          <Link href="/" className="hover:text-amber-400 transition-colors">
            Home
          </Link>
          <Link href="/about" className="hover:text-amber-400 transition-colors">
            About Us
          </Link>
          <div
            className="relative"
            onMouseEnter={() => setServicesDropdown(true)}
            onMouseLeave={() => setServicesDropdown(false)}
          >
            <Link
              href="/services"
              className="hover:text-amber-400 transition-colors flex items-center gap-1 py-2"
            >
              Services
              <span className="text-xs text-amber-400">▾</span>
            </Link>

            {servicesDropdown && (
              <div className="absolute top-full -left-10 w-72 bg-[#061D43] border border-slate-700 shadow-2xl rounded-xl py-3 px-2 grid gap-1 z-50">
                <Link
                  href="/services"
                  onClick={() => setServicesDropdown(false)}
                  className="p-2 bg-[#0D3970] rounded-lg text-xs font-bold flex items-center justify-between text-amber-400 hover:text-white transition-all mb-1"
                >
                  <span>View All Services</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                {SERVICES.map((s) => (
                  <Link
                    key={s.id}
                    href={`/services#${s.id}`}
                    onClick={() => setServicesDropdown(false)}
                    className="p-2 hover:bg-[#0D3970] rounded-lg text-xs flex items-center justify-between text-slate-200 hover:text-white transition-all"
                  >
                    <span>{s.title}</span>
                    <ArrowRight className="w-3 h-3 text-amber-400 opacity-60" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/services-poster" className="hover:text-amber-400 transition-colors">
            Official Poster
          </Link>
          <Link href="/#why-us" className="hover:text-amber-400 transition-colors">
            Why Choose Us
          </Link>
          <Link href="/#process" className="hover:text-amber-400 transition-colors">
            Our Process
          </Link>
          <Link href="/contact" className="hover:text-amber-400 transition-colors">
            Contact
          </Link>
        </nav>

        {/* CTA Button shifted to far right with margin-left auto & ample breathing room */}
        <div className="hidden sm:flex items-center ml-auto lg:ml-8 pl-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-[#F9CB05] hover:bg-[#ffe14d] text-[#04122B] font-extrabold px-5 py-2.5 rounded-xl text-sm shadow-md hover:shadow-xl hover:shadow-amber-400/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 border border-amber-300 shrink-0"
          >
            <ShieldCheck className="w-4 h-4 text-[#04122B]" />
            <span>Get Free Consultation</span>
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#061D43] border-t border-slate-800 px-6 py-6 space-y-4">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium hover:text-amber-400"
          >
            Home
          </Link>
          <Link
            href="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium hover:text-amber-400"
          >
            About Us
          </Link>
          <Link
            href="/services"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium hover:text-amber-400"
          >
            Services Portfolio
          </Link>
          <Link
            href="/services-poster"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium text-amber-400 hover:text-amber-300"
          >
            Official Services Poster
          </Link>
          <Link
            href="/#why-us"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium hover:text-amber-400"
          >
            Why Choose Us
          </Link>
          <Link
            href="/#process"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium hover:text-amber-400"
          >
            Our Work Process
          </Link>
          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium hover:text-amber-400"
          >
            Contact Details
          </Link>

          <div className="pt-4 border-t border-slate-800 space-y-3">
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-center bg-amber-400 text-slate-950 font-bold py-2.5 rounded-lg text-sm shadow"
            >
              Get Free Consultation
            </Link>
            <div className="flex gap-2">
              <a
                href={`tel:${COMPANY_DETAILS.phones[0].raw}`}
                className="flex-1 text-center py-2 bg-slate-800 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 text-slate-200"
              >
                <Phone className="w-3.5 h-3.5 text-amber-400" /> Call
              </a>
              <a
                href={`https://wa.me/${COMPANY_DETAILS.phones[0].whatsapp}?text=Hello%20VR%20Associates`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center py-2 bg-emerald-700/80 hover:bg-emerald-700 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 text-white"
              >
                <MessageSquare className="w-3.5 h-3.5" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
