import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"
import type { ServiceInsert } from "@/lib/supabase/types"

async function requireAuth() {
  const supabase = await createClient()
  const { data: { user }, error } = await supabase.auth.getUser()
  if (error || !user) throw Object.assign(new Error("Unauthorized"), { status: 401 })
  return { supabase, user }
}

// ── GET /api/services — Public: list active services ────────────────────────
export async function GET() {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from("services")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true })

    if (error) return NextResponse.json({ error: "Failed to fetch services." }, { status: 500 })
    return NextResponse.json({ data, total: data?.length ?? 0 })
  } catch {
    return NextResponse.json({ error: "Internal server error." }, { status: 500 })
  }
}

// ── POST /api/services — Admin: create a service ────────────────────────────
export async function POST(request: NextRequest) {
  try {
    const { supabase } = await requireAuth()
    const body = await request.json()
    const { name, slug, description, price_range_min_usd, price_range_max_usd, duration_hours, category, icon } = body

    if (!name || !slug || !description || !category) {
      return NextResponse.json(
        { error: "name, slug, description, and category are required." },
        { status: 400 }
      )
    }

    const serviceData: ServiceInsert = {
      name, slug, description,
      price_range_min_usd: price_range_min_usd ?? null,
      price_range_max_usd: price_range_max_usd ?? null,
      duration_hours:      duration_hours      ?? null,
      category,
      icon:      icon  ?? null,
      is_active:   true,
      is_featured: false,
      sort_order:  99,
    }

    const { data, error } = await supabase
      .from("services")
      .insert([serviceData])
      .select()
      .single()

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json({ error: "A service with this slug already exists." }, { status: 409 })
      }
      return NextResponse.json({ error: "Failed to create service." }, { status: 500 })
    }

    return NextResponse.json({ success: true, data }, { status: 201 })
  } catch (err) {
    const e = err as { status?: number; message?: string }
    return NextResponse.json({ error: e.message ?? "Internal server error." }, { status: e.status ?? 500 })
  }
}

// ── PATCH /api/services — Admin: update a service ───────────────────────────
export async function PATCH(request: NextRequest) {
  try {
    const { supabase } = await requireAuth()
    const body = await request.json()
    const { id, ...updates } = body

    if (!id) return NextResponse.json({ error: "Service ID is required." }, { status: 400 })

    const ALLOWED = ["name", "slug", "description", "long_description", "price_range_min_usd",
      "price_range_max_usd", "duration_hours", "category", "icon", "is_active", "is_featured", "sort_order"] as const

    const safeUpdates: Record<string, unknown> = {}
    for (const field of ALLOWED) {
      if (field in updates) safeUpdates[field] = updates[field]
    }

    if (Object.keys(safeUpdates).length === 0) {
      return NextResponse.json({ error: "No valid fields to update." }, { status: 400 })
    }

    const { data, error } = await supabase
      .from("services")
      .update({ ...safeUpdates, updated_at: new Date().toISOString() })
      .eq("id", id)
      .select()
      .single()

    if (error) return NextResponse.json({ error: "Failed to update service." }, { status: 500 })
    return NextResponse.json({ success: true, data })
  } catch (err) {
    const e = err as { status?: number; message?: string }
    return NextResponse.json({ error: e.message ?? "Internal server error." }, { status: e.status ?? 500 })
  }
}

// ── DELETE /api/services?id=... — Admin: delete a service ───────────────────
export async function DELETE(request: NextRequest) {
  try {
    const { supabase } = await requireAuth()
    const id = new URL(request.url).searchParams.get("id")
    if (!id) return NextResponse.json({ error: "Service ID is required." }, { status: 400 })

    const { error } = await supabase.from("services").delete().eq("id", id)
    if (error) return NextResponse.json({ error: "Failed to delete service." }, { status: 500 })
    return NextResponse.json({ success: true, message: "Service deleted." })
  } catch (err) {
    const e = err as { status?: number; message?: string }
    return NextResponse.json({ error: e.message ?? "Internal server error." }, { status: e.status ?? 500 })
  }
}
