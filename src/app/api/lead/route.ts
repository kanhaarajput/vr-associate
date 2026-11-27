import { NextResponse } from "next/server";
import { readCMSData, saveCMSData } from "@/lib/cmsStore";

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

    const currentCMS = readCMSData();
    const newLead = {
      id: `lead-${Date.now()}`,
      name,
      phone,
      email: email || "Not provided",
      service: service || "General Compliance",
      message: message || "No custom message",
      createdAt: new Date().toISOString(),
    };

    currentCMS.leads = [newLead, ...(currentCMS.leads || [])];
    saveCMSData(currentCMS);

    return NextResponse.json({ success: true, message: "Lead submitted successfully", lead: newLead });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to submit lead" },
      { status: 500 }
    );
  }
}
