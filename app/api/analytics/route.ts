import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

// GET /api/analytics — Admin-only aggregated stats
export async function GET() {
  try {
    const supabase = await createClient()

    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const now = new Date()
    const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString()
    const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1).toISOString()

    // Parallel queries for performance
    const [bookingsRes, contactsRes, servicesRes] = await Promise.all([
      supabase.from("bookings").select("id, status, service_type, created_at, estimated_cost_usd"),
      supabase.from("contact_inquiries").select("id, status, created_at"),
      supabase.from("services").select("id, name, is_active"),
    ])

    const bookings  = bookingsRes.data  ?? []
    const contacts  = contactsRes.data  ?? []
    const services  = servicesRes.data  ?? []

    const thisMonthBookings = bookings.filter(b => b.created_at >= thisMonthStart)
    const lastMonthBookings = bookings.filter(b => b.created_at >= lastMonthStart && b.created_at < thisMonthStart)

    // Revenue estimate (sum of estimated_cost_usd for completed bookings)
    const totalRevenue = bookings
      .filter(b => b.status === "completed" && b.estimated_cost_usd)
      .reduce((sum, b) => sum + (b.estimated_cost_usd ?? 0), 0)

    const monthRevenue = thisMonthBookings
      .filter(b => b.status === "completed" && b.estimated_cost_usd)
      .reduce((sum, b) => sum + (b.estimated_cost_usd ?? 0), 0)

    // Service frequency breakdown
    const serviceBreakdown = bookings.reduce((acc, b) => {
      const svc = b.service_type || "Unknown"
      acc[svc] = (acc[svc] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    // Monthly trend (last 6 months)
    const monthlyTrend = Array.from({ length: 6 }, (_, i) => {
      const d    = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1)
      const next = new Date(now.getFullYear(), now.getMonth() - (5 - i) + 1, 1)
      const label = d.toLocaleString("en-US", { month: "short", year: "2-digit" })
      const count = bookings.filter(b => b.created_at >= d.toISOString() && b.created_at < next.toISOString()).length
      return { month: label, count }
    })

    const stats = {
      bookings: {
        total:     bookings.length,
        pending:   bookings.filter(b => b.status === "pending").length,
        confirmed: bookings.filter(b => b.status === "confirmed").length,
        inProgress:bookings.filter(b => b.status === "in_progress").length,
        completed: bookings.filter(b => b.status === "completed").length,
        cancelled: bookings.filter(b => b.status === "cancelled").length,
        thisMonth: thisMonthBookings.length,
        lastMonth: lastMonthBookings.length,
        growth:    lastMonthBookings.length > 0
          ? Math.round(((thisMonthBookings.length - lastMonthBookings.length) / lastMonthBookings.length) * 100)
          : 100,
      },
      contacts: {
        total:     contacts.length,
        unread:    contacts.filter(c => c.status === "unread").length,
        thisMonth: contacts.filter(c => c.created_at >= thisMonthStart).length,
      },
      revenue: {
        total:     Math.round(totalRevenue * 100) / 100,
        thisMonth: Math.round(monthRevenue * 100) / 100,
      },
      services: {
        total:  services.length,
        active: services.filter(s => s.is_active).length,
      },
      serviceBreakdown,
      monthlyTrend,
    }

    return NextResponse.json({
      data: stats,
      generatedAt: now.toISOString(),
    })
  } catch (err) {
    console.error("[GET /api/analytics]:", err)
    return NextResponse.json({ error: "Internal server error." }, { status: 500 })
  }
}
