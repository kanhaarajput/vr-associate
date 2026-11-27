import { NextResponse } from "next/server";
import { readCMSData, saveCMSData } from "@/lib/cmsStore";

export async function GET() {
  try {
    const data = readCMSData();
    return NextResponse.json({ success: true, data });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch CMS data" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { password, data } = body;

    // Secure simple admin passphrase (configurable or default)
    const adminSecret = process.env.VR_ADMIN_SECRET || "vr@admin2026";

    if (password !== adminSecret) {
      return NextResponse.json(
        { success: false, error: "Unauthorized: Invalid administrative credentials" },
        { status: 401 }
      );
    }

    if (!data) {
      return NextResponse.json(
        { success: false, error: "No data payload provided" },
        { status: 400 }
      );
    }

    const saved = saveCMSData(data);
    if (!saved) {
      return NextResponse.json(
        { success: false, error: "Failed to persist CMS modifications" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, message: "CMS updated successfully", data });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Server processing exception" },
      { status: 500 }
    );
  }
}
