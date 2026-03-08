import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"
import type { BookingInsert } from "@/lib/supabase/types"

// ── POST /api/bookings — public, creates a new booking ──────────────────────
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      service, vehicleMake, vehicleModel, vehicleYear,
      issueDescription, location, preferredDate, preferredTime,
      fullName, phone, email, notes, urgency,
    } = body

    // Validation
    const missing: string[] = []
    if (!service)           missing.push("service")
    if (!vehicleMake)       missing.push("vehicleMake")
    if (!vehicleModel)      missing.push("vehicleModel")
    if (!vehicleYear)       missing.push("vehicleYear")
    if (!issueDescription)  missing.push("issueDescription")
    if (!location)          missing.push("location")
    if (!preferredDate)     missing.push("preferredDate")
    if (!preferredTime)     missing.push("preferredTime")
    if (!fullName)          missing.push("fullName")
    if (!phone)             missing.push("phone")
    if (!email)             missing.push("email")

    if (missing.length > 0) {
      return NextResponse.json(
        { error: `Missing required fields: ${missing.join(", ")}` },
        { status: 400 }
      )
    }

    // Email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email address." }, { status: 400 })
    }

    const bookingData: BookingInsert = {
      service_type:      service,
      vehicle_make:      vehicleMake,
      vehicle_model:     vehicleModel,
      vehicle_year:      String(vehicleYear),
      issue_description: issueDescription,
      location,
      preferred_date:    preferredDate,
      preferred_time:    preferredTime,
      full_name:         fullName,
      phone,
      email,
      notes:             notes || undefined,
      urgency:           urgency || "normal",
      status:            "pending",
    }

    const supabase = await createClient()
    const { data, error } = await supabase
      .from("bookings")
      .insert([bookingData])
      .select()
      .single()

    if (error) {
      console.error("[POST /api/bookings] Supabase error:", error)
      return NextResponse.json(
        { error: "Failed to save booking. Please try again." },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { success: true, data, message: "Booking submitted successfully!" },
      { status: 201 }
    )
  } catch (err) {
    console.error("[POST /api/bookings] Unexpected error:", err)
    return NextResponse.json({ error: "Internal server error." }, { status: 500 })
  }
}

// ── GET /api/bookings — admin only, lists bookings ──────────────────────────
export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()

    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const status    = searchParams.get("status")   ?? undefined
    const location  = searchParams.get("location") ?? undefined
    const fromDate  = searchParams.get("from")     ?? undefined
    const limit     = Math.min(parseInt(searchParams.get("limit") ?? "50"), 200)

    let query = supabase
      .from("bookings")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(limit)

    if (status)   query = query.eq("status", status)
    if (location) query = query.eq("location", location)
    if (fromDate) query = query.gte("preferred_date", fromDate)

    const { data, error } = await query
    if (error) {
      return NextResponse.json({ error: "Failed to fetch bookings." }, { status: 500 })
    }

    return NextResponse.json({ data, total: data?.length ?? 0 })
  } catch (err) {
    console.error("[GET /api/bookings] Unexpected error:", err)
    return NextResponse.json({ error: "Internal server error." }, { status: 500 })
  }
}
