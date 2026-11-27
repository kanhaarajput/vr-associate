import { NextResponse } from "next/server";
import { readCMSDataLocal, saveCMSDataLocal } from "@/lib/cmsStore";
import { insertEnquiry } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, phone, email, service, message } = body;

    if (!name || !phone) {
      return NextResponse.json(
        { success: false, error: "Name and Phone are mandatory fields" },
        { status: 400 }
      );
    }

    const newLead = {
      id: `lead-${Date.now()}`,
      name: String(name).trim(),
      phone: String(phone).trim(),
      email: email ? String(email).trim() : "Not provided",
      service: service ? String(service).trim() : "General Compliance",
      message: message ? String(message).trim() : "No custom message",
      createdAt: new Date().toISOString(),
    };

    // 1. Insert into Supabase 'enquiries' table
    const dbResult = await insertEnquiry({
      name: newLead.name,
      phone: newLead.phone,
      email: newLead.email,
      service: newLead.service,
      message: newLead.message,
      status: "new",
    });

    if (!dbResult.success) {
      console.warn("Supabase lead insertion note (fallback to local cache):", dbResult.error);
    }

    // 2. Also save to local CMS data file as reliable redundancy
    try {
      const currentCMS = readCMSDataLocal();
      currentCMS.leads = [newLead, ...(currentCMS.leads || [])];
      saveCMSDataLocal(currentCMS);
    } catch (fileErr) {
      console.warn("Local cache save note:", fileErr);
    }

    return NextResponse.json({
      success: true,
      message: "Consultation enquiry received! Our compliance team will reach out promptly.",
      lead: newLead,
      syncedWithDb: dbResult.success,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to submit lead" },
      { status: 500 }
    );
  }
}
