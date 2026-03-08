-- =============================================================
-- Lil Shurface Automobile Servicing — Supabase SQL Schema
-- Run this in the Supabase Dashboard → SQL Editor
-- =============================================================

-- ──────────────────────────────────────────────────────────────
-- 1. Enable UUID extension (already enabled on Supabase by default)
-- ──────────────────────────────────────────────────────────────
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ──────────────────────────────────────────────────────────────
-- 2. BOOKINGS table
-- ──────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.bookings (
  id                        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at                TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at                TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Service info
  service_type              TEXT NOT NULL,
  service_category          TEXT,

  -- Vehicle info
  vehicle_make              TEXT NOT NULL,
  vehicle_model             TEXT NOT NULL,
  vehicle_year              TEXT NOT NULL,
  vehicle_mileage           INTEGER,
  issue_description         TEXT NOT NULL,
  urgency                   TEXT NOT NULL DEFAULT 'normal'
                              CHECK (urgency IN ('normal', 'urgent', 'emergency')),

  -- Schedule
  preferred_date            DATE NOT NULL,
  preferred_time            TEXT NOT NULL,
  location                  TEXT NOT NULL,

  -- Customer
  full_name                 TEXT NOT NULL,
  phone                     TEXT NOT NULL,
  email                     TEXT NOT NULL,
  notes                     TEXT,

  -- Admin/Status
  status                    TEXT NOT NULL DEFAULT 'pending'
                              CHECK (status IN ('pending','confirmed','in_progress','completed','cancelled')),
  assigned_technician       TEXT,
  estimated_cost_usd        NUMERIC(10,2),
  payment_status            TEXT DEFAULT 'unpaid'
                              CHECK (payment_status IN ('unpaid','deposit_paid','paid')),
  stripe_payment_intent_id  TEXT
);

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE TRIGGER bookings_updated_at
  BEFORE UPDATE ON public.bookings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Indexes
CREATE INDEX IF NOT EXISTS idx_bookings_status      ON public.bookings(status);
CREATE INDEX IF NOT EXISTS idx_bookings_email       ON public.bookings(email);
CREATE INDEX IF NOT EXISTS idx_bookings_created_at  ON public.bookings(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_bookings_date        ON public.bookings(preferred_date);

-- ──────────────────────────────────────────────────────────────
-- 3. CONTACT_INQUIRIES table
-- ──────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.contact_inquiries (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  name          TEXT NOT NULL,
  email         TEXT NOT NULL,
  phone         TEXT,
  vehicle_brand TEXT,
  subject       TEXT,
  message       TEXT NOT NULL,
  status        TEXT NOT NULL DEFAULT 'unread'
                  CHECK (status IN ('unread','read','replied','archived')),
  admin_notes   TEXT
);

CREATE OR REPLACE TRIGGER contact_inquiries_updated_at
  BEFORE UPDATE ON public.contact_inquiries
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE INDEX IF NOT EXISTS idx_contact_status     ON public.contact_inquiries(status);
CREATE INDEX IF NOT EXISTS idx_contact_created_at ON public.contact_inquiries(created_at DESC);

-- ──────────────────────────────────────────────────────────────
-- 4. SERVICES table
-- ──────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.services (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  name                TEXT NOT NULL UNIQUE,
  slug                TEXT NOT NULL UNIQUE,
  description         TEXT NOT NULL,
  long_description    TEXT,
  price_usd           NUMERIC(10,2),
  price_range_min_usd NUMERIC(10,2),
  price_range_max_usd NUMERIC(10,2),
  duration_hours      NUMERIC(4,1),
  category            TEXT NOT NULL,
  icon                TEXT,
  is_active           BOOLEAN NOT NULL DEFAULT TRUE,
  is_featured         BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order          INTEGER NOT NULL DEFAULT 0
);

CREATE OR REPLACE TRIGGER services_updated_at
  BEFORE UPDATE ON public.services
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Seed the 6 core services
INSERT INTO public.services (name, slug, description, price_range_min_usd, price_range_max_usd, duration_hours, category, icon, is_featured, sort_order)
VALUES
  ('Hybrid Vehicle Services',       'hybrid',      'Specialized expertise in hybrid vehicle systems, battery diagnostics, and electric motor maintenance.',  150, 800, 3.0, 'electrical',  'Zap',      TRUE,  1),
  ('Diesel Electronic Services',    'diesel',      'Expert diesel engine and advanced electronic system diagnostics, fuel injection, and turbocharging.',     120, 600, 4.0, 'engine',      'Fuel',     TRUE,  2),
  ('ECM & Control Board Repair',    'ecm',         'Engine Control Module diagnostics, programming, and repair with precision calibration tools.',            80,  400, 2.0, 'electronics', 'Cpu',      TRUE,  3),
  ('Air Conditioning Service',      'ac',          'Full AC system diagnosis, refrigerant recharge, compressor service, and cabin comfort restoration.',      60,  350, 2.0, 'comfort',     'Wind',     FALSE, 4),
  ('Brake & Suspension Service',    'brakes',      'Brake pad replacement, rotor resurfacing, caliper service, and suspension geometry alignment.',           80,  500, 3.0, 'safety',      'Shield',   FALSE, 5),
  ('General Automotive Service',    'general',     'Comprehensive routine maintenance: oil changes, filters, inspections, and scheduled servicing.',          40,  200, 1.5, 'maintenance', 'Wrench',   FALSE, 6)
ON CONFLICT (slug) DO NOTHING;

-- ──────────────────────────────────────────────────────────────
-- 5. GALLERY table
-- ──────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.gallery (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  url           TEXT NOT NULL,
  storage_path  TEXT NOT NULL,
  title         TEXT,
  description   TEXT,
  category      TEXT NOT NULL DEFAULT 'workshop',
  is_featured   BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order    INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_gallery_category ON public.gallery(category);

-- ──────────────────────────────────────────────────────────────
-- 6. TESTIMONIALS table
-- ──────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.testimonials (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  customer_name TEXT NOT NULL,
  email         TEXT NOT NULL,
  rating        SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  message       TEXT NOT NULL,
  vehicle_brand TEXT,
  vehicle_model TEXT,
  service_used  TEXT,
  approved      BOOLEAN NOT NULL DEFAULT FALSE,
  featured      BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE INDEX IF NOT EXISTS idx_testimonials_approved  ON public.testimonials(approved);

-- Seed demo testimonials
INSERT INTO public.testimonials (customer_name, email, rating, message, vehicle_brand, service_used, approved, featured)
VALUES
  ('James Mensah',    'james@example.com',  5, 'Excellent hybrid battery service! My Hyundai feels like new. Very professional team.', 'Hyundai',       'Hybrid Vehicle Services',  TRUE, TRUE),
  ('Abena Owusu',     'abena@example.com',  5, 'Fastest ECM repair I''ve ever experienced. They diagnosed within an hour.', 'Kia',          'ECM & Control Board Repair', TRUE, TRUE),
  ('Kwame Asante',    'kwame@example.com',  5, 'Trustworthy, transparent pricing, and exceptional workmanship. Highly recommended!', 'Toyota Hilux',  'Brake & Suspension Service', TRUE, FALSE)
ON CONFLICT DO NOTHING;

-- ──────────────────────────────────────────────────────────────
-- 7. MAINTENANCE_SCHEDULES table
-- ──────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.maintenance_schedules (
  id                   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at           TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  vehicle_brand        TEXT NOT NULL,
  vehicle_year_min     INTEGER,
  vehicle_year_max     INTEGER,
  service_name         TEXT NOT NULL,
  mileage_interval_km  INTEGER NOT NULL,
  priority             TEXT NOT NULL DEFAULT 'medium'
                         CHECK (priority IN ('high','medium','low')),
  description          TEXT
);

CREATE INDEX IF NOT EXISTS idx_maint_brand ON public.maintenance_schedules(vehicle_brand);

-- ──────────────────────────────────────────────────────────────
-- 8. ROW-LEVEL SECURITY (RLS)
-- ──────────────────────────────────────────────────────────────
-- Enable RLS on all tables
ALTER TABLE public.bookings             ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_inquiries    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services             ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery              ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials         ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.maintenance_schedules ENABLE ROW LEVEL SECURITY;

-- BOOKINGS: anyone can INSERT (public booking form), only authenticated can SELECT/UPDATE/DELETE
CREATE POLICY "Public can create bookings"
  ON public.bookings FOR INSERT
  TO anon, authenticated
  WITH CHECK (TRUE);

CREATE POLICY "Authenticated users can view bookings"
  ON public.bookings FOR SELECT
  TO authenticated
  USING (TRUE);

CREATE POLICY "Authenticated users can update bookings"
  ON public.bookings FOR UPDATE
  TO authenticated
  USING (TRUE);

CREATE POLICY "Authenticated users can delete bookings"
  ON public.bookings FOR DELETE
  TO authenticated
  USING (TRUE);

-- CONTACT_INQUIRIES: public INSERT, authenticated SELECT/UPDATE/DELETE
CREATE POLICY "Public can submit contact inquiries"
  ON public.contact_inquiries FOR INSERT
  TO anon, authenticated
  WITH CHECK (TRUE);

CREATE POLICY "Authenticated users can manage contact inquiries"
  ON public.contact_inquiries FOR ALL
  TO authenticated
  USING (TRUE);

-- SERVICES: public read, authenticated write
CREATE POLICY "Anyone can view active services"
  ON public.services FOR SELECT
  TO anon, authenticated
  USING (is_active = TRUE);

CREATE POLICY "Authenticated users can manage services"
  ON public.services FOR ALL
  TO authenticated
  USING (TRUE);

-- GALLERY: public read, authenticated write
CREATE POLICY "Anyone can view gallery"
  ON public.gallery FOR SELECT
  TO anon, authenticated
  USING (TRUE);

CREATE POLICY "Authenticated users can manage gallery"
  ON public.gallery FOR ALL
  TO authenticated
  USING (TRUE);

-- TESTIMONIALS: public can insert + view approved; authenticated manage all
CREATE POLICY "Anyone can submit testimonials"
  ON public.testimonials FOR INSERT
  TO anon, authenticated
  WITH CHECK (TRUE);

CREATE POLICY "Anyone can view approved testimonials"
  ON public.testimonials FOR SELECT
  TO anon, authenticated
  USING (approved = TRUE);

CREATE POLICY "Authenticated users can manage testimonials"
  ON public.testimonials FOR ALL
  TO authenticated
  USING (TRUE);

-- MAINTENANCE_SCHEDULES: public read, authenticated write
CREATE POLICY "Anyone can view maintenance schedules"
  ON public.maintenance_schedules FOR SELECT
  TO anon, authenticated
  USING (TRUE);

CREATE POLICY "Authenticated users can manage maintenance schedules"
  ON public.maintenance_schedules FOR ALL
  TO authenticated
  USING (TRUE);
