-- Lil Shurface Automobile Servicing Database Schema

-- ============================================================
-- 1. SERVICES TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL, -- 'hybrid', 'diesel', 'ecm', 'ac', 'programming', 'abs', 'brand-specific'
  duration_minutes INTEGER,
  price_range_min DECIMAL(10, 2),
  price_range_max DECIMAL(10, 2),
  applicable_brands TEXT[], -- Array of brands: ['Hyundai', 'Kia', etc]
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE services ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Services are viewable by everyone" ON services FOR SELECT USING (true);
CREATE POLICY "Only admins can insert services" ON services FOR INSERT WITH CHECK (false);
CREATE POLICY "Only admins can update services" ON services FOR UPDATE USING (false);
CREATE POLICY "Only admins can delete services" ON services FOR DELETE USING (false);

-- ============================================================
-- 2. BOOKINGS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  service_id UUID REFERENCES services(id),
  vehicle_make TEXT NOT NULL, -- Hyundai, Kia, Mitsubishi, etc
  vehicle_model TEXT NOT NULL,
  vehicle_year INTEGER,
  issue_description TEXT,
  preferred_location TEXT NOT NULL, -- 'Tema Community 9' or 'East Legon Hills'
  booking_date DATE NOT NULL,
  booking_time TEXT NOT NULL, -- Format: "09:00-11:00"
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  additional_notes TEXT,
  status TEXT DEFAULT 'pending', -- 'pending', 'confirmed', 'completed', 'cancelled'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own bookings" ON bookings FOR SELECT USING (auth.uid() = customer_id OR customer_id IS NULL);
CREATE POLICY "Users can create bookings" ON bookings FOR INSERT WITH CHECK (true);
CREATE POLICY "Users can update their own bookings" ON bookings FOR UPDATE USING (auth.uid() = customer_id OR customer_id IS NULL);

-- ============================================================
-- 3. CONTACT INQUIRIES TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS contact_inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  vehicle_type TEXT,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'new', -- 'new', 'read', 'responded'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE contact_inquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Contact inquiries are viewable by everyone" ON contact_inquiries FOR SELECT USING (true);
CREATE POLICY "Anyone can submit contact inquiries" ON contact_inquiries FOR INSERT WITH CHECK (true);

-- ============================================================
-- 4. GALLERY TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS gallery (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT NOT NULL,
  category TEXT NOT NULL, -- 'hybrid', 'diesel', 'ecm', 'ac', 'workshop', 'team', 'before-after'
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Gallery is viewable by everyone" ON gallery FOR SELECT USING (is_active = true);
CREATE POLICY "Only admins can manage gallery" ON gallery FOR INSERT WITH CHECK (false);
CREATE POLICY "Only admins can update gallery" ON gallery FOR UPDATE USING (false);
CREATE POLICY "Only admins can delete gallery" ON gallery FOR DELETE USING (false);

-- ============================================================
-- 5. CUSTOMERS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS customers (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  phone TEXT,
  email TEXT,
  vehicle_make TEXT,
  vehicle_model TEXT,
  vehicle_year INTEGER,
  total_bookings INTEGER DEFAULT 0,
  loyalty_points INTEGER DEFAULT 0,
  last_service_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own customer profile" ON customers FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update their own profile" ON customers FOR UPDATE USING (auth.uid() = id);

-- ============================================================
-- 6. ADMIN USERS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS admin_users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE NOT NULL,
  full_name TEXT,
  role TEXT DEFAULT 'staff', -- 'admin', 'staff', 'manager'
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admin users are only viewable by admins" ON admin_users FOR SELECT USING (false);
CREATE POLICY "Only admins can manage admin users" ON admin_users FOR INSERT WITH CHECK (false);
CREATE POLICY "Only admins can update admin users" ON admin_users FOR UPDATE USING (false);
CREATE POLICY "Only admins can delete admin users" ON admin_users FOR DELETE USING (false);

-- ============================================================
-- 7. TESTIMONIALS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
  customer_name TEXT NOT NULL,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT NOT NULL,
  service_used TEXT,
  is_approved BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Approved testimonials are viewable by everyone" ON testimonials FOR SELECT USING (is_approved = true);
CREATE POLICY "Users can submit testimonials" ON testimonials FOR INSERT WITH CHECK (true);

-- ============================================================
-- 8. MAINTENANCE SCHEDULES TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS maintenance_schedules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  vehicle_make TEXT NOT NULL,
  vehicle_model TEXT NOT NULL,
  vehicle_year INTEGER,
  next_service_date DATE,
  service_type TEXT, -- 'oil-change', 'tire-rotation', 'battery-check', 'hybrid-battery', etc
  mileage_interval INTEGER, -- kilometers
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE maintenance_schedules ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own maintenance schedules" ON maintenance_schedules FOR SELECT USING (auth.uid() = customer_id);
CREATE POLICY "Users can create maintenance schedules" ON maintenance_schedules FOR INSERT WITH CHECK (auth.uid() = customer_id);
CREATE POLICY "Users can update their own schedules" ON maintenance_schedules FOR UPDATE USING (auth.uid() = customer_id);

-- ============================================================
-- INDEXES FOR PERFORMANCE
-- ============================================================
CREATE INDEX idx_bookings_customer_id ON bookings(customer_id);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_bookings_booking_date ON bookings(booking_date);
CREATE INDEX idx_contact_inquiries_created_at ON contact_inquiries(created_at);
CREATE INDEX idx_gallery_category ON gallery(category);
CREATE INDEX idx_testimonials_approved ON testimonials(is_approved);
CREATE INDEX idx_maintenance_customer_id ON maintenance_schedules(customer_id);

-- ============================================================
-- Insert Sample Services
-- ============================================================
INSERT INTO services (name, description, category, duration_minutes, price_range_min, price_range_max, applicable_brands) VALUES
('Hybrid Vehicle Diagnosis', 'Complete diagnostic check for hybrid vehicles', 'hybrid', 60, 50, 100, ARRAY['Hyundai', 'Kia', 'Toyota', 'Nissan']),
('Hybrid Battery Replacement', 'Professional hybrid battery replacement and testing', 'hybrid', 180, 800, 2500, ARRAY['Hyundai', 'Kia', 'Toyota', 'Nissan']),
('Diesel Electronic Servicing', 'Comprehensive diesel electronic system servicing', 'diesel', 120, 100, 300, ARRAY['Mitsubishi', 'Toyota Hilux', 'Nissan']),
('ECM/ECU Repair & Programming', 'Engine Control Module repair and reprogramming', 'ecm', 90, 150, 500, ARRAY['Hyundai', 'Kia', 'Mitsubishi', 'Toyota', 'Nissan']),
('Vehicle AC Installation', 'Professional AC system installation', 'ac', 120, 200, 600, ARRAY['Hyundai', 'Kia', 'Mitsubishi', 'Toyota', 'Nissan', 'SUV']),
('ABS System Calibration', 'ABS testing, diagnosis and calibration', 'abs', 90, 100, 250, ARRAY['Hyundai', 'Kia', 'Mitsubishi', 'Toyota', 'Nissan']),
('Full Vehicle Diagnostics', 'Complete vehicle system diagnostic scan', 'programming', 60, 50, 150, ARRAY['Hyundai', 'Kia', 'Mitsubishi', 'Toyota', 'Nissan', 'SUV']),
('General Servicing - Hyundai', 'Complete servicing for Hyundai vehicles', 'brand-specific', 120, 100, 400, ARRAY['Hyundai']),
('General Servicing - Toyota', 'Complete servicing for Toyota vehicles', 'brand-specific', 120, 100, 400, ARRAY['Toyota', 'Toyota Hilux']),
('SUV Maintenance Package', 'Comprehensive maintenance for SUVs', 'brand-specific', 150, 150, 500, ARRAY['SUV']);
