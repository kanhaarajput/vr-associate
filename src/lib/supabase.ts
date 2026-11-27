import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://pdchrjueriyxuoolffxa.supabase.co";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || supabaseAnonKey;

// Public client for browser interactions
export const supabase = createClient(supabaseUrl, supabaseAnonKey || "dummy-anon-key", {
  auth: {
    persistSession: false,
  },
  realtime: {
    params: {
      eventsPerSecond: 10,
    },
  },
});

// Admin / Service client for server routes
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey || "dummy-service-key", {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
});
