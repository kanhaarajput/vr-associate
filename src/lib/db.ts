// Resilient Supabase REST Client
// Uses environment variables with robust fallback keys to ensure Vercel runtime always connects

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://pdchrjueriyxuoolffxa.supabase.co";
// Publishable key is safe in public code and guarantees Vercel serverless has access even if env vars weren't applied during build
const SUPABASE_KEY =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "sb_publishable_mlebwNq-s-u4h--b4xHSQg_EN4EvGoq";

export interface EnquiryRecord {
  id?: string;
  name: string;
  phone: string;
  email?: string;
  service?: string;
  message?: string;
  status?: string;
  created_at?: string;
}

export async function insertEnquiry(enquiry: EnquiryRecord): Promise<{ success: boolean; data?: any; error?: string }> {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/enquiries`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        Prefer: "return=representation",
      },
      body: JSON.stringify(enquiry),
    });

    if (!res.ok) {
      const errText = await res.text();
      return { success: false, error: errText };
    }

    const data = await res.json();
    return { success: true, data: data[0] };
  } catch (err: any) {
    return { success: false, error: err?.message || "Unknown error" };
  }
}

export async function getEnquiries(): Promise<EnquiryRecord[]> {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/enquiries?select=*&order=created_at.desc`, {
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
      },
      cache: "no-store",
    });

    if (!res.ok) {
      console.warn("getEnquiries fetch not ok:", res.status, res.statusText);
      return [];
    }

    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.warn("getEnquiries exception:", err);
    return [];
  }
}

export async function getCMSContent(): Promise<any | null> {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/cms_content?id=eq.main&select=*`, {
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
      },
      cache: "no-store",
    });

    if (!res.ok) return null;
    const data = await res.json();
    return data && data.length > 0 ? data[0] : null;
  } catch {
    return null;
  }
}

export async function upsertCMSContent(payload: any): Promise<{ success: boolean; error?: string }> {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/cms_content`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        Prefer: "resolution=merge-duplicates,return=representation",
      },
      body: JSON.stringify({ ...payload, id: "main" }),
    });

    if (!res.ok) {
      const errText = await res.text();
      return { success: false, error: errText };
    }
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err?.message || "Network exception" };
  }
}
