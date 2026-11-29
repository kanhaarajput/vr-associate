import fs from "fs";
import path from "path";
import { getCMSContent, upsertCMSContent, getEnquiries } from "./db";
import {
  CMSHero,
  CMSFooter,
  CMSSocialLinks,
  CMSCompany,
  CMSData,
  DEFAULT_HERO,
  DEFAULT_FOOTER,
  DEFAULT_SOCIALS,
  getInitialCMSData,
} from "./cmsTypes";

export type { CMSHero, CMSFooter, CMSSocialLinks, CMSCompany, CMSData };
export { DEFAULT_HERO, DEFAULT_FOOTER, DEFAULT_SOCIALS, getInitialCMSData };

const DATA_FILE = path.join(process.cwd(), "cms-data.json");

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

      // Extract hero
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

      // Extract footer
      const footerData: CMSFooter = dbData.footer && typeof dbData.footer === "object"
        ? {
            tagline: dbData.footer.tagline || DEFAULT_FOOTER.tagline,
            badgeText: dbData.footer.badgeText || DEFAULT_FOOTER.badgeText,
            copyrightText: dbData.footer.copyrightText || DEFAULT_FOOTER.copyrightText,
            disclaimer: dbData.footer.disclaimer || DEFAULT_FOOTER.disclaimer,
          }
        : local.company.footer || DEFAULT_FOOTER;

      // Extract socials
      const socialsData: CMSSocialLinks = dbData.socials && typeof dbData.socials === "object"
        ? {
            instagram: dbData.socials.instagram || DEFAULT_SOCIALS.instagram,
            facebook: dbData.socials.facebook || DEFAULT_SOCIALS.facebook,
          }
        : local.company.socials || DEFAULT_SOCIALS;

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
          footer: footerData,
          socials: socialsData,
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
      footer: data.company.footer || DEFAULT_FOOTER,
      socials: data.company.socials || DEFAULT_SOCIALS,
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
      if (parsed.company) {
        if (!parsed.company.hero) parsed.company.hero = DEFAULT_HERO;
        if (!parsed.company.footer) parsed.company.footer = DEFAULT_FOOTER;
        if (!parsed.company.socials) parsed.company.socials = DEFAULT_SOCIALS;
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
