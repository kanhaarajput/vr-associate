import { NextResponse } from "next/server";
import { fetchCMSData, persistCMSData } from "@/lib/cmsStore";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    const data = await fetchCMSData();
    return NextResponse.json(
      { success: true, data },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
        },
      }
    );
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

    const adminSecret = process.env.VR_ADMIN_SECRET || process.env.ADMIN_PASSWORD || "vr@admin2026";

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

    const saved = await persistCMSData(data);
    if (!saved) {
      return NextResponse.json(
        { success: false, error: "Failed to persist CMS modifications" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, message: "CMS updated and synced successfully", data });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Server processing exception" },
      { status: 500 }
    );
  }
}
