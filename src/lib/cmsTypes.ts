import { COMPANY_DETAILS, SERVICES, WHY_CHOOSE_US, WORK_PROCESS } from "@/data/company";

export interface CMSHero {
  badge: string;
  titlePart1: string;
  titleHighlight: string;
  subtitle: string;
  points: string[];
  ctaPrimaryText: string;
  ctaSecondaryText: string;
}

export interface CMSFooterLink {
  label: string;
  href: string;
}

export interface CMSFooter {
  tagline: string;
  badgeText: string;
  copyrightText: string;
  disclaimer?: string;
  quickLinks?: CMSFooterLink[];
  posterLinkText?: string;
  posterLinkUrl?: string;
  bottomTags?: string[];
}

export interface CMSSocialLinks {
  instagram: string;
  facebook: string;
}

export interface CMSCompany {
  name: string;
  category: string;
  tagline: string;
  headline: string;
  subheadline: string;
  phones: Array<{ display: string; raw: string; whatsapp: string }>;
  email: string;
  disclaimer: string;
  hero?: CMSHero;
  footer?: CMSFooter;
  socials?: CMSSocialLinks;
}

export interface CMSData {
  company: CMSCompany;
  services: typeof SERVICES;
  whyChooseUs: typeof WHY_CHOOSE_US;
  workProcess: typeof WORK_PROCESS;
  leads: Array<{
    id: string;
    name: string;
    phone: string;
    email: string;
    service: string;
    message: string;
    createdAt: string;
  }>;
}

export const DEFAULT_HERO: CMSHero = {
  badge: "Your Trusted Compliance Partner for Businesses",
  titlePart1: "Compliance Made Simple.",
  titleHighlight: "Business Made Stronger.",
  subtitle: "Complete business registration, labour law and compliance solutions under one roof. We help enterprises manage their statutory responsibilities with professional guidance and timely assistance.",
  points: [
    "EPFO & ESIC Management",
    "Payroll & Labour Laws",
    "GST & All Business Licences"
  ],
  ctaPrimaryText: "Get Free Consultation",
  ctaSecondaryText: "Explore Our Services"
};

export const DEFAULT_FOOTER: CMSFooter = {
  tagline: "Your trusted partner for end-to-end statutory business compliance, EPFO, ESIC, GST, and enterprise registrations under one single roof.",
  badgeText: "Accepting New Inquiries",
  copyrightText: "All rights reserved. Dedicated to corporate legal adherence & statutory precision.",
  disclaimer: "",
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "About VR ASSOCIATES", href: "/about" },
    { label: "Services Portfolio", href: "/services" },
    { label: "Why Choose Us", href: "/#why-us" },
    { label: "Work Process", href: "/#process" },
    { label: "Consultation & Contact", href: "/contact" },
  ],
  posterLinkText: "View Official Services Poster",
  posterLinkUrl: "/services-poster",
  bottomTags: ["Pan-India Support", "Corporate Compliance", "Statutory Precision"],
};

export const DEFAULT_SOCIALS: CMSSocialLinks = {
  instagram: "https://www.instagram.com/vr.associates99?gwpx=MXh5aW1qNHNoaDhrcw==",
  facebook: "https://www.facebook.com/share/14yHuvccZJf/",
};

export function getInitialCMSData(): CMSData {
  return {
    company: {
      ...COMPANY_DETAILS,
      hero: DEFAULT_HERO,
      footer: DEFAULT_FOOTER,
      socials: DEFAULT_SOCIALS,
    },
    services: SERVICES,
    whyChooseUs: WHY_CHOOSE_US,
    workProcess: WORK_PROCESS,
    leads: [],
  };
}
