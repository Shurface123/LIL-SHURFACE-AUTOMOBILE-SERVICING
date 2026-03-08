// Supabase TypeScript Types — Auto-generated shape for all project tables
// Update this file whenever you add/change columns in Supabase

export type BookingStatus =
  | "pending"
  | "confirmed"
  | "in_progress"
  | "completed"
  | "cancelled"

export type ContactStatus = "unread" | "read" | "replied" | "archived"

// ─── bookings ───────────────────────────────────────────────────────────────
export interface Booking {
  id: string
  created_at: string
  updated_at: string

  // Step 1 – Service
  service_type: string
  service_category?: string

  // Step 2 – Vehicle
  vehicle_make: string
  vehicle_model: string
  vehicle_year: string
  vehicle_mileage?: number
  issue_description: string
  urgency?: "normal" | "urgent" | "emergency"

  // Step 3 – Schedule
  preferred_date: string
  preferred_time: string
  location: string

  // Step 4 – Customer
  full_name: string
  phone: string
  email: string
  notes?: string

  // Meta
  status: BookingStatus
  assigned_technician?: string
  estimated_cost_usd?: number
  payment_status?: "unpaid" | "deposit_paid" | "paid"
  stripe_payment_intent_id?: string
}

export type BookingInsert = Omit<Booking, "id" | "created_at" | "updated_at"> & {
  status?: BookingStatus
}

export type BookingUpdate = Partial<
  Pick<
    Booking,
    | "status"
    | "assigned_technician"
    | "estimated_cost_usd"
    | "payment_status"
    | "notes"
    | "preferred_date"
    | "preferred_time"
    | "updated_at"
  >
>

// ─── contact_inquiries ───────────────────────────────────────────────────────
export interface ContactInquiry {
  id: string
  created_at: string
  updated_at: string
  name: string
  email: string
  phone?: string
  vehicle_brand?: string
  subject?: string
  message: string
  status: ContactStatus
  admin_notes?: string
}

export type ContactInquiryInsert = Omit<ContactInquiry, "id" | "created_at" | "updated_at"> & {
  status?: ContactStatus
}

// ─── services ────────────────────────────────────────────────────────────────
export interface Service {
  id: string
  created_at: string
  updated_at: string
  name: string
  slug: string
  description: string
  long_description?: string
  price_usd?: number
  price_range_min_usd?: number
  price_range_max_usd?: number
  duration_hours?: number
  category: string
  icon?: string
  is_active: boolean
  is_featured: boolean
  sort_order: number
}

export type ServiceInsert = Omit<Service, "id" | "created_at" | "updated_at"> & {
  is_active?: boolean
  is_featured?: boolean
  sort_order?: number
}

// ─── gallery ─────────────────────────────────────────────────────────────────
export interface GalleryImage {
  id: string
  created_at: string
  url: string
  storage_path: string
  title?: string
  description?: string
  category: string
  is_featured: boolean
  sort_order: number
}

// ─── testimonials ─────────────────────────────────────────────────────────────
export interface Testimonial {
  id: string
  created_at: string
  customer_name: string
  email: string
  rating: 1 | 2 | 3 | 4 | 5
  message: string
  vehicle_brand?: string
  vehicle_model?: string
  service_used?: string
  approved: boolean
  featured: boolean
}

// ─── maintenance_schedules ───────────────────────────────────────────────────
export interface MaintenanceSchedule {
  id: string
  created_at: string
  vehicle_brand: string
  vehicle_year_min?: number
  vehicle_year_max?: number
  service_name: string
  mileage_interval_km: number
  priority: "high" | "medium" | "low"
  description?: string
}

// ─── Database helper type (mirrors Supabase Database generic) ────────────────
export interface Database {
  public: {
    Tables: {
      bookings: { Row: Booking; Insert: BookingInsert; Update: BookingUpdate }
      contact_inquiries: { Row: ContactInquiry; Insert: ContactInquiryInsert; Update: Partial<ContactInquiry> }
      services: { Row: Service; Insert: ServiceInsert; Update: Partial<Service> }
      gallery: { Row: GalleryImage; Insert: Omit<GalleryImage, "id" | "created_at">; Update: Partial<GalleryImage> }
      testimonials: { Row: Testimonial; Insert: Omit<Testimonial, "id" | "created_at">; Update: Partial<Testimonial> }
      maintenance_schedules: { Row: MaintenanceSchedule; Insert: Omit<MaintenanceSchedule, "id" | "created_at">; Update: Partial<MaintenanceSchedule> }
    }
  }
}
