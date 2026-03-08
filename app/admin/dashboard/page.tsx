"use client"

import { useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import Link from "next/link"
import {
  LayoutDashboard, Calendar, Wrench, MessageSquare, LogOut,
  TrendingUp, Users, Clock, CheckCircle, AlertCircle, Loader2, Menu, X, Mail,
} from "lucide-react"

interface Booking {
  id: string
  full_name: string
  service_type: string
  preferred_date: string
  status: string
  vehicle_make?: string
  vehicle_model?: string
  vehicle_year?: string
}

interface Contact {
  id: string
  name: string
  email: string
  message: string
  created_at: string
}

interface StatsState {
  totalBookings: number
  pendingBookings: number
  completedBookings: number
  totalContacts: number
}

const NAV_ITEMS = [
  { href: "/admin/dashboard",           label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/dashboard/analytics", label: "Analytics", icon: TrendingUp },
  { href: "/admin/dashboard/bookings",  label: "Bookings",  icon: Calendar },
  { href: "/admin/dashboard/contacts",  label: "Contacts",  icon: Mail },
  { href: "/admin/dashboard/services",  label: "Services",  icon: Wrench },
]

export default function AdminDashboardPage() {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [contacts, setContacts] = useState<Contact[]>([])
  const [stats, setStats] = useState<StatsState>({ totalBookings: 0, pendingBookings: 0, completedBookings: 0, totalContacts: 0 })
  const [loading, setLoading] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [updating, setUpdating] = useState<string | null>(null)
  const [userEmail, setUserEmail] = useState("")
  const router = useRouter()

  const fetchData = useCallback(async () => {
    const supabase = createClient()
    const [bookingsRes, contactsRes] = await Promise.all([
      supabase.from("bookings").select("*").order("created_at", { ascending: false }).limit(10),
      supabase.from("contact_inquiries").select("*").order("created_at", { ascending: false }).limit(5),
    ])

    const bData = bookingsRes.data ?? []
    const cData = contactsRes.data ?? []
    setBookings(bData)
    setContacts(cData)
    setStats({
      totalBookings: bData.length,
      pendingBookings: bData.filter((b: Booking) => b.status === "pending").length,
      completedBookings: bData.filter((b: Booking) => b.status === "completed").length,
      totalContacts: cData.length,
    })
  }, [])

  useEffect(() => {
    const init = async () => {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push("/admin/login")
        return
      }
      setUserEmail(user.email ?? "")
      await fetchData()
      setLoading(false)
    }
    init()
  }, [router, fetchData])

  const handleSignOut = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/admin/login")
  }

  const updateBookingStatus = async (id: string, status: string) => {
    setUpdating(id)
    try {
      await fetch(`/api/bookings/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) })
      await fetchData()
    } finally {
      setUpdating(null)
    }
  }

  const STATUS_COLORS: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
    confirmed: "bg-blue-100 text-blue-800 border-blue-200",
    in_progress: "bg-purple-100 text-purple-800 border-purple-200",
    completed: "bg-green-100 text-green-800 border-green-200",
    cancelled: "bg-red-100 text-red-800 border-red-200",
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-secondary flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-accent" />
      </div>
    )
  }

  const Sidebar = () => (
    <div className="w-64 bg-primary text-white flex flex-col h-full">
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-accent rounded-lg flex items-center justify-center">
            <Wrench className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-bold text-sm leading-tight">Admin Panel</p>
            <p className="text-white/60 text-xs truncate max-w-[120px]">{userEmail}</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-white/80 hover:bg-white/10 hover:text-white transition-colors">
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

  return (
    <div className="min-h-screen bg-secondary flex">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex flex-col w-64 fixed inset-y-0 left-0 z-30">
        <Sidebar />
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div className="w-64 flex flex-col"><Sidebar /></div>
          <div className="flex-1 bg-black/50" onClick={() => setSidebarOpen(false)} />
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 md:ml-64 flex flex-col">
        {/* Top Bar */}
        <header className="bg-white border-b border-border px-6 py-4 flex items-center gap-4 sticky top-0 z-20">
          <button className="md:hidden p-2 rounded-md hover:bg-secondary" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <div>
            <h1 className="text-xl font-black text-primary">Dashboard</h1>
            <p className="text-xs text-muted-foreground">Welcome back — here's your latest activity</p>
          </div>
        </header>

        <main className="flex-1 p-6 space-y-6 max-w-7xl">
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Calendar, label: "Total Bookings", value: stats.totalBookings, color: "text-blue-600", bg: "bg-blue-50" },
              { icon: Clock, label: "Pending", value: stats.pendingBookings, color: "text-yellow-600", bg: "bg-yellow-50" },
              { icon: CheckCircle, label: "Completed", value: stats.completedBookings, color: "text-green-600", bg: "bg-green-50" },
              { icon: MessageSquare, label: "Inquiries", value: stats.totalContacts, color: "text-purple-600", bg: "bg-purple-50" },
            ].map(({ icon: Icon, label, value, color, bg }) => (
              <div key={label} className="bg-white rounded-xl border border-border p-5">
                <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-3`}>
                  <Icon className={`w-5 h-5 ${color}`} />
                </div>
                <p className="text-2xl font-black text-primary">{value}</p>
                <p className="text-xs text-muted-foreground font-medium mt-0.5">{label}</p>
              </div>
            ))}
          </div>

          {/* Recent Bookings */}
          <div className="bg-white rounded-xl border border-border overflow-hidden">
            <div className="p-5 border-b border-border flex items-center justify-between">
              <h2 className="font-black text-primary flex items-center gap-2">
                <Calendar className="w-5 h-5 text-accent" />Recent Bookings
              </h2>
              <Link href="/booking" className="text-xs text-accent hover:underline font-semibold">View booking page →</Link>
            </div>
            {bookings.length === 0 ? (
              <div className="p-8 text-center">
                <AlertCircle className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground text-sm">No bookings yet. Make sure your Supabase database is configured.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-secondary text-muted-foreground text-xs uppercase">
                    <tr>
                      {["Customer", "Service", "Vehicle", "Date", "Status", "Action"].map((h) => (
                        <th key={h} className="px-4 py-3 text-left font-semibold">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {bookings.map((booking) => (
                      <tr key={booking.id} className="hover:bg-secondary/50 transition-colors">
                        <td className="px-4 py-3 font-medium text-primary">{booking.full_name}</td>
                        <td className="px-4 py-3 text-muted-foreground">{booking.service_type}</td>
                        <td className="px-4 py-3 text-muted-foreground text-xs">
                          {booking.vehicle_make && `${booking.vehicle_make} ${booking.vehicle_model} (${booking.vehicle_year})`}
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">{booking.preferred_date}</td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${STATUS_COLORS[booking.status] ?? "bg-gray-100 text-gray-700 border-gray-200"}`}>
                            {booking.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <select
                            value={booking.status}
                            onChange={(e) => updateBookingStatus(booking.id, e.target.value)}
                            disabled={updating === booking.id}
                            className="text-xs border border-border rounded-lg px-2 py-1.5 bg-background focus:outline-none focus:ring-1 focus:ring-accent"
                          >
                            {["pending", "confirmed", "in_progress", "completed", "cancelled"].map((s) => (
                              <option key={s} value={s}>{s.replace("_", " ")}</option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Recent Contacts */}
          <div className="bg-white rounded-xl border border-border overflow-hidden">
            <div className="p-5 border-b border-border flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-accent" />
              <h2 className="font-black text-primary">Recent Contact Inquiries</h2>
            </div>
            {contacts.length === 0 ? (
              <div className="p-8 text-center">
                <AlertCircle className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground text-sm">No inquiries yet. Make sure your Supabase database is configured.</p>
              </div>
            ) : (
              <div className="divide-y divide-border">
                {contacts.map((contact) => (
                  <div key={contact.id} className="p-4 hover:bg-secondary/50 transition-colors">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                          <Users className="w-4 h-4 text-accent" />
                        </div>
                        <div>
                          <p className="font-semibold text-primary text-sm">{contact.name}</p>
                          <p className="text-xs text-muted-foreground">{contact.email}</p>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground flex-shrink-0">
                        {new Date(contact.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2 ml-11 line-clamp-2">{contact.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { href: "/", label: "View Website", icon: ImageIcon },
              { href: "/booking", label: "Booking Page", icon: Calendar },
              { href: "/gallery", label: "Gallery", icon: ImageIcon },
              { href: "/contact", label: "Contact Page", icon: MessageSquare },
            ].map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href} target="_blank" className="bg-white rounded-xl border border-border p-4 flex items-center gap-3 hover:border-accent hover:shadow-md transition-all group text-sm font-semibold text-primary">
                <Icon className="w-4 h-4 text-accent" />{label}
              </Link>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}
