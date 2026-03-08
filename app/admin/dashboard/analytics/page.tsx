"use client"

import { useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import Link from "next/link"
import {
  LayoutDashboard, TrendingUp, Wrench, Calendar, MessageSquare,
  LogOut, Menu, X, Loader2, Users, CheckCircle, Clock, XCircle,
  BarChart3, RefreshCw,
} from "lucide-react"
import { Button } from "@/components/ui/button"

interface AnalyticsData {
  bookings: {
    total: number
    pending: number
    confirmed: number
    inProgress: number
    completed: number
    cancelled: number
    thisMonth: number
  }
  contacts: {
    total: number
    unread: number
    thisMonth: number
  }
  serviceBreakdown: Record<string, number>
}

const NAV_ITEMS = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/dashboard/analytics", label: "Analytics", icon: TrendingUp },
  { href: "/admin/fleet-management", label: "Fleet", icon: Wrench },
]

export default function AdminAnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [userEmail, setUserEmail] = useState("")
  const router = useRouter()

  const fetchAnalytics = useCallback(async () => {
    const res = await fetch("/api/analytics")
    if (res.status === 401) {
      router.push("/admin/login")
      return
    }
    const json = await res.json()
    if (json.data) setData(json.data)
  }, [router])

  useEffect(() => {
    const init = async () => {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { router.push("/admin/login"); return }
      setUserEmail(user.email ?? "")
      await fetchAnalytics()
      setLoading(false)
    }
    init()
  }, [router, fetchAnalytics])

  const handleRefresh = async () => {
    setRefreshing(true)
    await fetchAnalytics()
    setRefreshing(false)
  }

  const handleSignOut = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/admin/login")
  }

  const Sidebar = () => (
    <div className="w-64 bg-primary text-white flex flex-col h-full">
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-accent rounded-lg flex items-center justify-center">
            <Wrench className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-bold text-sm">Admin Panel</p>
            <p className="text-white/60 text-xs truncate max-w-[120px]">{userEmail}</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${href === "/admin/dashboard/analytics" ? "bg-white/15 text-white" : "text-white/80 hover:bg-white/10 hover:text-white"}`}>
            <Icon className="w-4 h-4" />{label}
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t border-white/10">
        <button onClick={handleSignOut} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-white/70 hover:bg-red-500/20 hover:text-red-300 w-full transition-colors">
          <LogOut className="w-4 h-4" />Sign Out
        </button>
      </div>
    </div>
  )

  if (loading) {
    return (
      <div className="min-h-screen bg-secondary flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-accent" />
      </div>
    )
  }

  const BOOKING_STATS = data ? [
    { label: "Total Bookings", value: data.bookings.total, icon: Calendar, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "This Month", value: data.bookings.thisMonth, icon: TrendingUp, color: "text-indigo-600", bg: "bg-indigo-50" },
    { label: "Pending", value: data.bookings.pending, icon: Clock, color: "text-yellow-600", bg: "bg-yellow-50" },
    { label: "Confirmed", value: data.bookings.confirmed, icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "In Progress", value: data.bookings.inProgress, icon: Wrench, color: "text-purple-600", bg: "bg-purple-50" },
    { label: "Completed", value: data.bookings.completed, icon: CheckCircle, color: "text-green-600", bg: "bg-green-50" },
    { label: "Cancelled", value: data.bookings.cancelled, icon: XCircle, color: "text-red-600", bg: "bg-red-50" },
    { label: "Inquiries (Unread)", value: data.contacts.unread, icon: MessageSquare, color: "text-orange-600", bg: "bg-orange-50" },
  ] : []

  const topServices = data ? Object.entries(data.serviceBreakdown).sort((a, b) => b[1] - a[1]).slice(0, 6) : []
  const maxCount = topServices[0]?.[1] ?? 1

  return (
    <div className="min-h-screen bg-secondary flex">
      <div className="hidden md:flex flex-col w-64 fixed inset-y-0 left-0 z-30"><Sidebar /></div>
      {sidebarOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div className="w-64 flex flex-col"><Sidebar /></div>
          <div className="flex-1 bg-black/50" onClick={() => setSidebarOpen(false)} />
        </div>
      )}

      <div className="flex-1 md:ml-64 flex flex-col">
        <header className="bg-white border-b border-border px-6 py-4 flex items-center gap-4 sticky top-0 z-20">
          <button className="md:hidden p-2 rounded-md hover:bg-secondary" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-black text-primary">Analytics</h1>
            <p className="text-xs text-muted-foreground">Live booking & inquiry statistics</p>
          </div>
          <Button onClick={handleRefresh} variant="outline" size="sm" disabled={refreshing} className="gap-2">
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />Refresh
          </Button>
        </header>

        <main className="flex-1 p-6 space-y-6 max-w-7xl">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {BOOKING_STATS.map(({ label, value, icon: Icon, color, bg }) => (
              <div key={label} className="bg-white rounded-xl border border-border p-5">
                <div className={`w-9 h-9 ${bg} rounded-lg flex items-center justify-center mb-3`}>
                  <Icon className={`w-4 h-4 ${color}`} />
                </div>
                <p className="text-2xl font-black text-primary">{value}</p>
                <p className="text-xs text-muted-foreground font-medium mt-0.5">{label}</p>
              </div>
            ))}
          </div>

          {/* Completion Rate */}
          {data && data.bookings.total > 0 && (
            <div className="bg-white rounded-xl border border-border p-6">
              <h2 className="font-black text-primary mb-4 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-accent" />Booking Status Breakdown
              </h2>
              <div className="space-y-3">
                {[
                  { label: "Completed", value: data.bookings.completed, color: "bg-green-500" },
                  { label: "In Progress", value: data.bookings.inProgress, color: "bg-purple-500" },
                  { label: "Confirmed", value: data.bookings.confirmed, color: "bg-blue-500" },
                  { label: "Pending", value: data.bookings.pending, color: "bg-yellow-500" },
                  { label: "Cancelled", value: data.bookings.cancelled, color: "bg-red-500" },
                ].map(({ label, value, color }) => {
                  const pct = data.bookings.total ? Math.round((value / data.bookings.total) * 100) : 0
                  return (
                    <div key={label} className="flex items-center gap-3">
                      <span className="text-xs font-semibold text-muted-foreground w-24 flex-shrink-0">{label}</span>
                      <div className="flex-1 bg-secondary rounded-full h-2.5 overflow-hidden">
                        <div className={`h-full ${color} rounded-full transition-all`} style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-xs font-bold text-primary w-12 text-right">{value} ({pct}%)</span>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Service Breakdown */}
          {topServices.length > 0 && (
            <div className="bg-white rounded-xl border border-border p-6">
              <h2 className="font-black text-primary mb-4 flex items-center gap-2">
                <Wrench className="w-5 h-5 text-accent" />Most Requested Services
              </h2>
              <div className="space-y-3">
                {topServices.map(([service, count]) => {
                  const pct = Math.round((count / maxCount) * 100)
                  return (
                    <div key={service} className="flex items-center gap-3">
                      <span className="text-xs font-semibold text-muted-foreground w-40 flex-shrink-0 truncate">{service}</span>
                      <div className="flex-1 bg-secondary rounded-full h-2.5 overflow-hidden">
                        <div className="h-full bg-accent rounded-full transition-all" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-xs font-bold text-primary w-8 text-right">{count}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Contact Stats */}
          {data && (
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { label: "Total Inquiries", value: data.contacts.total, sub: "All time" },
                { label: "Unread Inquiries", value: data.contacts.unread, sub: "Require response" },
                { label: "This Month", value: data.contacts.thisMonth, sub: "New inquiries" },
              ].map(({ label, value, sub }) => (
                <div key={label} className="bg-white rounded-xl border border-border p-5">
                  <p className="text-2xl font-black text-primary">{value}</p>
                  <p className="text-sm font-semibold text-primary mt-1">{label}</p>
                  <p className="text-xs text-muted-foreground">{sub}</p>
                </div>
              ))}
            </div>
          )}

          {!data && (
            <div className="bg-white rounded-xl border border-border p-12 text-center">
              <BarChart3 className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">No data available. Make sure your Supabase database is configured.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
