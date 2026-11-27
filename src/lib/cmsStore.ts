import fs from "fs";
import path from "path";
import { COMPANY_DETAILS, SERVICES, WHY_CHOOSE_US, WORK_PROCESS } from "@/data/company";

export interface CMSData {
  company: typeof COMPANY_DETAILS;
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
    leads: [
      {
        id: "lead-1",
        name: "Rohit Sharma",
        phone: "9876543210",
        email: "rohit@enterprise.in",
        service: "EPFO (PF) Services",
        message: "Need assistance with monthly ECR and establishment PF registration.",
        createdAt: new Date().toISOString(),
      },
    ],
  };
}

export function readCMSData(): CMSData {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const content = fs.readFileSync(DATA_FILE, "utf-8");
      return JSON.parse(content);
    }
  } catch (e) {
    console.error("Error reading CMS file, falling back to initial data:", e);
  }
  const initial = getInitialCMSData();
  saveCMSData(initial);
  return initial;
}

export function saveCMSData(data: CMSData): boolean {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
    return true;
  } catch (e) {
    console.error("Error saving CMS data:", e);
    return false;
  }
}
