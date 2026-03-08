import { createClient } from "./server"
import type {
  Booking, BookingInsert, BookingUpdate,
  ContactInquiry, ContactInquiryInsert,
  Service, ServiceInsert,
  GalleryImage,
  Testimonial,
  MaintenanceSchedule,
} from "./types"

// ─── BOOKINGS ─────────────────────────────────────────────────────────────────

export async function createBooking(data: BookingInsert): Promise<{ data: Booking | null; error: string | null }> {
  const supabase = await createClient()
  const { data: booking, error } = await supabase
    .from("bookings")
    .insert([{ ...data, status: data.status ?? "pending" }])
    .select()
    .single()
  if (error) return { data: null, error: error.message }
  return { data: booking, error: null }
}

export async function getBookings(filters?: {
  status?: string
  location?: string
  from_date?: string
  limit?: number
}): Promise<{ data: Booking[]; error: string | null }> {
  const supabase = await createClient()
  let query = supabase.from("bookings").select("*")

  if (filters?.status)    query = query.eq("status", filters.status)
  if (filters?.location)  query = query.eq("location", filters.location)
  if (filters?.from_date) query = query.gte("created_at", filters.from_date)
  if (filters?.limit)     query = query.limit(filters.limit)

  const { data, error } = await query.order("created_at", { ascending: false })
  if (error) return { data: [], error: error.message }
  return { data: data ?? [], error: null }
}

export async function getBookingById(id: string): Promise<{ data: Booking | null; error: string | null }> {
  const supabase = await createClient()
  const { data, error } = await supabase.from("bookings").select("*").eq("id", id).single()
  if (error) return { data: null, error: error.message }
  return { data, error: null }
}

export async function updateBooking(id: string, updates: BookingUpdate): Promise<{ data: Booking | null; error: string | null }> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from("bookings")
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single()
  if (error) return { data: null, error: error.message }
  return { data, error: null }
}

export async function deleteBooking(id: string): Promise<{ error: string | null }> {
  const supabase = await createClient()
  const { error } = await supabase.from("bookings").delete().eq("id", id)
  return { error: error?.message ?? null }
}

export async function getBookingStats(): Promise<{
  total: number
  pending: number
  confirmed: number
  inProgress: number
  completed: number
  cancelled: number
}> {
  const supabase = await createClient()
  const { data } = await supabase.from("bookings").select("status")
  const rows = data ?? []
  return {
    total:      rows.length,
    pending:    rows.filter(r => r.status === "pending").length,
    confirmed:  rows.filter(r => r.status === "confirmed").length,
    inProgress: rows.filter(r => r.status === "in_progress").length,
    completed:  rows.filter(r => r.status === "completed").length,
    cancelled:  rows.filter(r => r.status === "cancelled").length,
  }
}

// ─── CONTACT INQUIRIES ────────────────────────────────────────────────────────

export async function createContactInquiry(data: ContactInquiryInsert): Promise<{ data: ContactInquiry | null; error: string | null }> {
  const supabase = await createClient()
  const { data: inquiry, error } = await supabase
    .from("contact_inquiries")
    .insert([{ ...data, status: data.status ?? "unread" }])
    .select()
    .single()
  if (error) return { data: null, error: error.message }
  return { data: inquiry, error: null }
}

export async function getContactInquiries(filters?: { status?: string }): Promise<{ data: ContactInquiry[]; error: string | null }> {
  const supabase = await createClient()
  let query = supabase.from("contact_inquiries").select("*")
  if (filters?.status) query = query.eq("status", filters.status)
  const { data, error } = await query.order("created_at", { ascending: false })
  if (error) return { data: [], error: error.message }
  return { data: data ?? [], error: null }
}

export async function updateContactStatus(id: string, status: ContactInquiry["status"]): Promise<{ error: string | null }> {
  const supabase = await createClient()
  const { error } = await supabase.from("contact_inquiries").update({ status }).eq("id", id)
  return { error: error?.message ?? null }
}

// ─── SERVICES ─────────────────────────────────────────────────────────────────

export async function getServices(activeOnly = true): Promise<{ data: Service[]; error: string | null }> {
  const supabase = await createClient()
  let query = supabase.from("services").select("*")
  if (activeOnly) query = query.eq("is_active", true)
  const { data, error } = await query.order("sort_order", { ascending: true })
  if (error) return { data: [], error: error.message }
  return { data: data ?? [], error: null }
}

export async function getServiceBySlug(slug: string): Promise<{ data: Service | null; error: string | null }> {
  const supabase = await createClient()
  const { data, error } = await supabase.from("services").select("*").eq("slug", slug).single()
  if (error) return { data: null, error: error.message }
  return { data, error: null }
}

export async function createService(data: ServiceInsert): Promise<{ data: Service | null; error: string | null }> {
  const supabase = await createClient()
  const { data: service, error } = await supabase.from("services").insert([data]).select().single()
  if (error) return { data: null, error: error.message }
  return { data: service, error: null }
}

export async function updateService(id: string, updates: Partial<Service>): Promise<{ error: string | null }> {
  const supabase = await createClient()
  const { error } = await supabase.from("services").update(updates).eq("id", id)
  return { error: error?.message ?? null }
}

// ─── GALLERY ──────────────────────────────────────────────────────────────────

export async function getGalleryImages(category?: string): Promise<{ data: GalleryImage[]; error: string | null }> {
  const supabase = await createClient()
  let query = supabase.from("gallery").select("*")
  if (category) query = query.eq("category", category)
  const { data, error } = await query.order("sort_order", { ascending: true })
  if (error) return { data: [], error: error.message }
  return { data: data ?? [], error: null }
}

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────

export async function getTestimonials(approvedOnly = true): Promise<{ data: Testimonial[]; error: string | null }> {
  const supabase = await createClient()
  let query = supabase.from("testimonials").select("*")
  if (approvedOnly) query = query.eq("approved", true)
  const { data, error } = await query.order("created_at", { ascending: false })
  if (error) return { data: [], error: error.message }
  return { data: data ?? [], error: null }
}

export async function createTestimonial(data: Omit<Testimonial, "id" | "created_at" | "approved" | "featured">): Promise<{ error: string | null }> {
  const supabase = await createClient()
  const { error } = await supabase.from("testimonials").insert([{ ...data, approved: false, featured: false }])
  return { error: error?.message ?? null }
}

export async function approveTestimonial(id: string, featured = false): Promise<{ error: string | null }> {
  const supabase = await createClient()
  const { error } = await supabase.from("testimonials").update({ approved: true, featured }).eq("id", id)
  return { error: error?.message ?? null }
}

// ─── MAINTENANCE SCHEDULES ────────────────────────────────────────────────────

export async function getMaintenanceSchedules(vehicleBrand?: string): Promise<{ data: MaintenanceSchedule[]; error: string | null }> {
  const supabase = await createClient()
  let query = supabase.from("maintenance_schedules").select("*")
  if (vehicleBrand) query = query.ilike("vehicle_brand", vehicleBrand)
  const { data, error } = await query.order("mileage_interval_km", { ascending: true })
  if (error) return { data: [], error: error.message }
  return { data: data ?? [], error: null }
}
