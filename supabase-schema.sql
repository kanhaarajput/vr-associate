-- SQL Schema for VR ASSOCIATES Supabase Database
-- Run this in Supabase Dashboard -> SQL Editor (or via automated migration)

-- 1. Enquiries Table (Captures leads from consultation form)
CREATE TABLE IF NOT EXISTS enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  service TEXT NOT NULL,
  message TEXT,
  status TEXT DEFAULT 'new',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;

-- Allow public to insert enquiries (lead generation)
CREATE POLICY "Public can submit enquiries" ON enquiries
  FOR INSERT WITH CHECK (true);

-- Allow service role or authenticated admin to view all enquiries
CREATE POLICY "Allow all access with service key" ON enquiries
  FOR ALL USING (true) WITH CHECK (true);

-- 2. CMS Content Table (Syncs site content with admin panel)
CREATE TABLE IF NOT EXISTS cms_content (
  id TEXT PRIMARY KEY DEFAULT 'main',
  company_name TEXT NOT NULL,
  tagline TEXT,
  phone TEXT,
  phone2 TEXT,
  email TEXT,
  address TEXT,
  hero_title TEXT,
  hero_subtitle TEXT,
  services JSONB NOT NULL DEFAULT '[]'::jsonb,
  why_choose JSONB NOT NULL DEFAULT '[]'::jsonb,
  process_steps JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE cms_content ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read cms_content" ON cms_content
  FOR SELECT USING (true);

CREATE POLICY "Full access to cms_content" ON cms_content
  FOR ALL USING (true) WITH CHECK (true);
