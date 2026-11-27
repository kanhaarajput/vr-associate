import { NextResponse } from "next/server";
import { readCMSDataLocal, saveCMSDataLocal } from "@/lib/cmsStore";
import { insertEnquiry, getEnquiries } from "@/lib/db";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    const enquiries = await getEnquiries();
    return NextResponse.json(
      { success: true, enquiries },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate",
        },
      }
    );
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch enquiries" }, { status: 500 });
  }
}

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
      dbError: dbResult.error || null,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to submit lead" },
      { status: 500 }
    );
  }
}

// DELETE to clear all leads or single lead (Admin action)
export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const leadId = searchParams.get("id");
    const secret = req.headers.get("x-admin-secret");

    const adminSecret = process.env.VR_ADMIN_SECRET || process.env.ADMIN_PASSWORD || "vr@admin2026";
    if (secret !== adminSecret) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const currentCMS = readCMSDataLocal();
    if (leadId && leadId !== "all") {
      currentCMS.leads = (currentCMS.leads || []).filter((l: any) => l.id !== leadId);
    } else {
      currentCMS.leads = [];
    }
    saveCMSDataLocal(currentCMS);

    return NextResponse.json({ success: true, message: "Leads cleared successfully" });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Failed to delete lead" }, { status: 500 });
  }
}
