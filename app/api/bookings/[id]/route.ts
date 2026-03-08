import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"
import type { BookingStatus } from "@/lib/supabase/types"

const VALID_STATUSES: BookingStatus[] = [
  "pending", "confirmed", "in_progress", "completed", "cancelled",
]

async function requireAuth() {
  const supabase = await createClient()
  const { data: { user }, error } = await supabase.auth.getUser()
  if (error || !user) throw Object.assign(new Error("Unauthorized"), { status: 401 })
  return { supabase, user }
}

// ── GET /api/bookings/[id] ───────────────────────────────────────────────────
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { supabase } = await requireAuth()
    const { id } = await params

    const { data, error } = await supabase
      .from("bookings")
      .select("*")
      .eq("id", id)
      .single()

    if (error) return NextResponse.json({ error: "Booking not found." }, { status: 404 })
    return NextResponse.json({ data })
  } catch (err) {
    const e = err as { status?: number; message?: string }
    return NextResponse.json({ error: e.message ?? "Internal server error." }, { status: e.status ?? 500 })
  }
}

// ── PATCH /api/bookings/[id] — update status / fields ───────────────────────
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { supabase } = await requireAuth()
    const { id } = await params
    const body = await request.json()

    const ALLOWED = ["status", "notes", "preferred_date", "preferred_time", "location", "assigned_technician", "estimated_cost_usd", "payment_status"] as const
    type AllowedKey = typeof ALLOWED[number]

    const updates: Partial<Record<AllowedKey, unknown>> = {}
    for (const field of ALLOWED) {
      if (field in body) updates[field] = body[field]
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ error: "No valid fields to update." }, { status: 400 })
    }

    if (updates.status && !VALID_STATUSES.includes(updates.status as BookingStatus)) {
      return NextResponse.json(
        { error: `Invalid status. Must be one of: ${VALID_STATUSES.join(", ")}` },
        { status: 400 }
      )
    }

    const { data, error } = await supabase
      .from("bookings")
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq("id", id)
      .select()
      .single()

    if (error) return NextResponse.json({ error: "Failed to update booking." }, { status: 500 })
    return NextResponse.json({ success: true, data })
  } catch (err) {
    const e = err as { status?: number; message?: string }
    return NextResponse.json({ error: e.message ?? "Internal server error." }, { status: e.status ?? 500 })
  }
}

// ── DELETE /api/bookings/[id] ────────────────────────────────────────────────
export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { supabase } = await requireAuth()
    const { id } = await params

    const { error } = await supabase.from("bookings").delete().eq("id", id)
    if (error) return NextResponse.json({ error: "Failed to delete booking." }, { status: 500 })
    return NextResponse.json({ success: true, message: "Booking deleted." })
  } catch (err) {
    const e = err as { status?: number; message?: string }
    return NextResponse.json({ error: e.message ?? "Internal server error." }, { status: e.status ?? 500 })
  }
}
