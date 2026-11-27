import fs from "fs";
import path from "path";
import { COMPANY_DETAILS, SERVICES, WHY_CHOOSE_US, WORK_PROCESS } from "@/data/company";
import { getCMSContent, upsertCMSContent, getEnquiries } from "./db";

export interface CMSCompany {
  name: string;
  category: string;
  tagline: string;
  headline: string;
  subheadline: string;
  phones: Array<{ display: string; raw: string; whatsapp: string }>;
  email: string;
  disclaimer: string;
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

export function getInitialCMSData(): CMSData {
  return {
    company: COMPANY_DETAILS,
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

      return {
        company: {
          name: dbData.company_name || local.company.name,
          category: dbData.category || local.company.category,
          tagline: dbData.tagline || local.company.tagline,
          headline: dbData.headline || local.company.headline,
          subheadline: dbData.subheadline || local.company.subheadline,
          phones: dbData.phones || local.company.phones,
          email: dbData.email || local.company.email,
          disclaimer: dbData.disclaimer || local.company.disclaimer,
        },
        services: dbData.services || local.services,
        whyChooseUs: dbData.why_choose || local.whyChooseUs,
        workProcess: dbData.process_steps || local.workProcess,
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
      return JSON.parse(content);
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
