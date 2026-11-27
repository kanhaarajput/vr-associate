"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, MessageSquare, Menu, X, ArrowRight, ShieldCheck } from "lucide-react";
import { COMPANY_DETAILS, SERVICES } from "@/data/company";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#061D43]/95 backdrop-blur-md border-b border-slate-800 shadow-lg text-white transition-all duration-300">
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
            <a
              href={`tel:${COMPANY_DETAILS.phones[0].raw}`}
              className="flex items-center gap-1.5 text-slate-800 hover:text-[#0D3970] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-500" />
              <span>{COMPANY_DETAILS.phones[0].display}</span>
            </a>
            <span className="text-slate-300">|</span>
            <a
              href={`https://wa.me/${COMPANY_DETAILS.phones[0].whatsapp}?text=Hello%20VR%20Associates,%20I%20would%20like%20to%20inquire%20about%20your%20compliance%20services.`}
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
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium">
          <Link href="/" className="hover:text-amber-400 transition-colors">
            Home
          </Link>
          <Link href="#about" className="hover:text-amber-400 transition-colors">
            About Us
          </Link>
          <div
            className="relative"
            onMouseEnter={() => setServicesDropdown(true)}
            onMouseLeave={() => setServicesDropdown(false)}
          >
            <Link
              href="#services"
              className="hover:text-amber-400 transition-colors flex items-center gap-1 py-2"
            >
              Services
              <span className="text-xs text-amber-400">▾</span>
            </Link>

            {servicesDropdown && (
              <div className="absolute top-full -left-10 w-72 bg-[#061D43] border border-slate-700 shadow-2xl rounded-xl py-3 px-2 grid gap-1 z-50">
                {SERVICES.map((s) => (
                  <Link
                    key={s.id}
                    href={`#${s.id}`}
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

          <Link href="#why-us" className="hover:text-amber-400 transition-colors">
            Why Choose Us
          </Link>
          <Link href="#process" className="hover:text-amber-400 transition-colors">
            Our Process
          </Link>
          <Link href="#contact" className="hover:text-amber-400 transition-colors">
            Contact
          </Link>
        </nav>

        {/* CTA Button with yellow background, strong contrast, and hover animations */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-[#F9CB05] hover:bg-[#ffe14d] text-[#04122B] font-extrabold px-5 py-2.5 rounded-xl text-sm shadow-md hover:shadow-xl hover:shadow-amber-400/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 border border-amber-300"
          >
            <ShieldCheck className="w-4 h-4 text-[#04122B]" />
            <span>Get Free Consultation</span>
          </a>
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
            href="#about"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium hover:text-amber-400"
          >
            About Us
          </Link>
          <Link
            href="#services"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium hover:text-amber-400"
          >
            Services Overview
          </Link>
          <div className="pl-4 space-y-2 border-l border-slate-700">
            {SERVICES.slice(0, 4).map((s) => (
              <Link
                key={s.id}
                href={`#${s.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-xs text-slate-300 hover:text-amber-400"
              >
                • {s.title}
              </Link>
            ))}
          </div>
          <Link
            href="#why-us"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium hover:text-amber-400"
          >
            Why Choose Us
          </Link>
          <Link
            href="#process"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium hover:text-amber-400"
          >
            Our Work Process
          </Link>
          <Link
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium hover:text-amber-400"
          >
            Contact Details
          </Link>

          <div className="pt-4 border-t border-slate-800 space-y-3">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-center bg-amber-400 text-slate-950 font-bold py-2.5 rounded-lg text-sm shadow"
            >
              Get Free Consultation
            </a>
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
