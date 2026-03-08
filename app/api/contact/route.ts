import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

// ── POST /api/contact — public ───────────────────────────────────────────────
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, vehicle_brand, subject, message } = body

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      )
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email address." }, { status: 400 })
    }

    if (message.length < 10) {
      return NextResponse.json(
        { error: "Message must be at least 10 characters." },
        { status: 400 }
      )
    }

    const supabase = await createClient()
    const { data, error } = await supabase
      .from("contact_inquiries")
      .insert([{
        name:          name.trim(),
        email:         email.trim().toLowerCase(),
        phone:         phone?.trim() || null,
        vehicle_brand: vehicle_brand?.trim() || null,
        subject:       subject?.trim() || null,
        message:       message.trim(),
        status:        "unread",
      }])
      .select()
      .single()

    if (error) {
      console.error("[POST /api/contact] Supabase error:", error)
      return NextResponse.json(
        { error: "Failed to send message. Please try again." },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { success: true, data, message: "Message sent successfully!" },
      { status: 201 }
    )
  } catch (err) {
    console.error("[POST /api/contact] Unexpected error:", err)
    return NextResponse.json({ error: "Internal server error." }, { status: 500 })
  }
}

// ── GET /api/contact — admin only ────────────────────────────────────────────
export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status") ?? undefined
    const limit  = Math.min(parseInt(searchParams.get("limit") ?? "50"), 200)

    let query = supabase
      .from("contact_inquiries")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(limit)

    if (status) query = query.eq("status", status)

    const { data, error } = await query
    if (error) return NextResponse.json({ error: "Failed to fetch inquiries." }, { status: 500 })

    return NextResponse.json({ data, total: data?.length ?? 0 })
  } catch (err) {
    console.error("[GET /api/contact] Unexpected error:", err)
    return NextResponse.json({ error: "Internal server error." }, { status: 500 })
  }
}

// ── PATCH /api/contact — admin only, update status ─────────────────────────
export async function PATCH(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id, status, admin_notes } = await request.json()
    if (!id) return NextResponse.json({ error: "Inquiry ID required." }, { status: 400 })

    const VALID = ["unread", "read", "replied", "archived"]
    if (status && !VALID.includes(status)) {
      return NextResponse.json({ error: "Invalid status." }, { status: 400 })
    }

    const updates: Record<string, string> = {}
    if (status)      updates.status      = status
    if (admin_notes) updates.admin_notes = admin_notes

    const { data, error } = await supabase
      .from("contact_inquiries")
      .update(updates)
      .eq("id", id)
      .select()
      .single()

    if (error) return NextResponse.json({ error: "Failed to update inquiry." }, { status: 500 })
    return NextResponse.json({ success: true, data })
  } catch (err) {
    console.error("[PATCH /api/contact] Unexpected error:", err)
    return NextResponse.json({ error: "Internal server error." }, { status: 500 })
  }
}
