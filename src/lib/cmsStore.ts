import fs from "fs";
import path from "path";
import { COMPANY_DETAILS, SERVICES, WHY_CHOOSE_US, WORK_PROCESS } from "@/data/company";
import { getCMSContent, upsertCMSContent, getEnquiries } from "./db";

export interface CMSHero {
  badge: string;
  titlePart1: string;
  titleHighlight: string;
  subtitle: string;
  points: string[];
  ctaPrimaryText: string;
  ctaSecondaryText: string;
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

const DATA_FILE = path.join(process.cwd(), "cms-data.json");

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

export function getInitialCMSData(): CMSData {
  return {
    company: {
      ...COMPANY_DETAILS,
      hero: DEFAULT_HERO,
    },
    services: SERVICES,
    whyChooseUs: WHY_CHOOSE_US,
    workProcess: WORK_PROCESS,
    leads: [],
  };
}

// 1. Fetch CMS data (Attempts Supabase DB first, falls back to local file)
export async function fetchCMSData(): Promise<CMSData> {
  const local = readCMSDataLocal();
  try {
    const dbData = await getCMSContent();
    const dbLeads = await getEnquiries();

    if (dbData) {
      const mappedLeads = (dbLeads.length > 0 ? dbLeads : local.leads).map((l: any) => ({
        id: l.id || `lead-${Date.now()}`,
        name: l.name,
        phone: l.phone,
        email: l.email || "Not provided",
        service: l.service || "General Compliance",
        message: l.message || "",
        createdAt: l.created_at || l.createdAt || new Date().toISOString(),
      }));

      // Extract hero either from dbData.hero (if jsonb/object) or fallback to local/defaults
      const heroData: CMSHero = dbData.hero && typeof dbData.hero === "object"
        ? {
            badge: dbData.hero.badge || DEFAULT_HERO.badge,
            titlePart1: dbData.hero.titlePart1 || DEFAULT_HERO.titlePart1,
            titleHighlight: dbData.hero.titleHighlight || DEFAULT_HERO.titleHighlight,
            subtitle: dbData.hero.subtitle || DEFAULT_HERO.subtitle,
            points: Array.isArray(dbData.hero.points) && dbData.hero.points.length > 0
              ? dbData.hero.points
              : DEFAULT_HERO.points,
            ctaPrimaryText: dbData.hero.ctaPrimaryText || DEFAULT_HERO.ctaPrimaryText,
            ctaSecondaryText: dbData.hero.ctaSecondaryText || DEFAULT_HERO.ctaSecondaryText,
          }
        : local.company.hero || DEFAULT_HERO;

      return {
        company: {
          name: dbData.company_name || local.company.name,
          category: dbData.category || local.company.category,
          tagline: dbData.tagline || local.company.tagline,
          headline: dbData.headline || local.company.headline,
          subheadline: dbData.subheadline || local.company.subheadline,
          phones: Array.isArray(dbData.phones) && dbData.phones.length > 0 ? dbData.phones : local.company.phones,
          email: dbData.email || local.company.email,
          disclaimer: dbData.disclaimer || local.company.disclaimer,
          hero: heroData,
        },
        services: Array.isArray(dbData.services) && dbData.services.length > 0 ? dbData.services : local.services,
        whyChooseUs: Array.isArray(dbData.why_choose) && dbData.why_choose.length > 0 ? dbData.why_choose : local.whyChooseUs,
        workProcess: Array.isArray(dbData.process_steps) && dbData.process_steps.length > 0 ? dbData.process_steps : local.workProcess,
        leads: mappedLeads,
      };
    } else if (dbLeads.length > 0) {
      local.leads = dbLeads.map((l: any) => ({
        id: l.id,
        name: l.name,
        phone: l.phone,
        email: l.email || "Not provided",
        service: l.service || "General",
        message: l.message || "",
        createdAt: l.created_at || new Date().toISOString(),
      }));
      return local;
    }
  } catch (err) {
    console.warn("Supabase fetchCMSData fallback to local file:", err);
  }

  return local;
}

// 2. Persist CMS modifications (Saves to Supabase DB and local JSON backup)
export async function persistCMSData(data: CMSData): Promise<boolean> {
  saveCMSDataLocal(data);

  try {
    await upsertCMSContent({
      company_name: data.company.name,
      category: data.company.category,
      tagline: data.company.tagline,
      headline: data.company.headline,
      subheadline: data.company.subheadline,
      phones: data.company.phones,
      email: data.company.email,
      disclaimer: data.company.disclaimer,
      services: data.services,
      why_choose: data.whyChooseUs,
      process_steps: data.workProcess,
      hero: data.company.hero || DEFAULT_HERO,
      updated_at: new Date().toISOString(),
    });
    return true;
  } catch (err) {
    console.error("Error persisting to Supabase:", err);
    return true;
  }
}

// Local filesystem helpers
export function readCMSDataLocal(): CMSData {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const content = fs.readFileSync(DATA_FILE, "utf-8");
      const parsed = JSON.parse(content);
      if (parsed.company && !parsed.company.hero) {
        parsed.company.hero = DEFAULT_HERO;
      }
      return parsed;
    }
  } catch (e) {
    console.error("Error reading local CMS file:", e);
  }
  const initial = getInitialCMSData();
  saveCMSDataLocal(initial);
  return initial;
}

export function saveCMSDataLocal(data: CMSData): boolean {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
    return true;
  } catch (e) {
    console.error("Error saving local CMS data:", e);
    return false;
  }
}
