"use client"

import { useState, useEffect, useCallback } from "react"
import { createClient } from "@/lib/supabase/client"
import Link from "next/link"
import {
  LayoutDashboard, TrendingUp, Wrench, Search, Filter,
  ChevronDown, CheckCircle, Clock, Loader2, AlertCircle,
  Trash2, Calendar, User, Car, MapPin, Phone, Mail, RefreshCw,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Booking, BookingStatus } from "@/lib/supabase/types"

const STATUS_OPTIONS: { value: BookingStatus | "all"; label: string; color: string }[] = [
  { value: "all",         label: "All Bookings", color: "bg-gray-100 text-gray-700" },
  { value: "pending",     label: "Pending",      color: "bg-yellow-100 text-yellow-700" },
  { value: "confirmed",   label: "Confirmed",    color: "bg-blue-100 text-blue-700" },
  { value: "in_progress", label: "In Progress",  color: "bg-purple-100 text-purple-700" },
  { value: "completed",   label: "Completed",    color: "bg-green-100 text-green-700" },
  { value: "cancelled",   label: "Cancelled",    color: "bg-red-100 text-red-700" },
]

const NAV_ITEMS = [
  { href: "/admin/dashboard",           label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/dashboard/analytics", label: "Analytics", icon: TrendingUp },
  { href: "/admin/dashboard/bookings",  label: "Bookings",  icon: Calendar },
  { href: "/admin/dashboard/contacts",  label: "Contacts",  icon: Mail },
  { href: "/admin/dashboard/services",  label: "Services",  icon: Wrench },
]

export default function AdminBookingsPage() {
  const [bookings, setBookings]       = useState<Booking[]>([])
  const [loading, setLoading]         = useState(true)
  const [filter, setFilter]           = useState<BookingStatus | "all">("all")
  const [search, setSearch]           = useState("")
  const [updating, setUpdating]       = useState<string | null>(null)
  const [expanded, setExpanded]       = useState<string | null>(null)
  const [deleting, setDeleting]       = useState<string | null>(null)

  const fetchBookings = useCallback(async () => {
    setLoading(true)
    const supabase = createClient()
    let query = supabase.from("bookings").select("*").order("created_at", { ascending: false })
    if (filter !== "all") query = query.eq("status", filter)
    const { data } = await query
    setBookings((data as Booking[]) ?? [])
    setLoading(false)
  }, [filter])

  useEffect(() => { fetchBookings() }, [fetchBookings])

  const updateStatus = async (id: string, status: BookingStatus) => {
    setUpdating(id)
    const res = await fetch(`/api/bookings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    })
    if (res.ok) {
      setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b))
    }
    setUpdating(null)
  }

  const deleteBooking = async (id: string) => {
    if (!confirm("Delete this booking permanently?")) return
    setDeleting(id)
    await fetch(`/api/bookings/${id}`, { method: "DELETE" })
    setBookings(prev => prev.filter(b => b.id !== id))
    setDeleting(null)
  }

  const filtered = bookings.filter(b => {
    if (!search) return true
    const q = search.toLowerCase()
    return (
      b.full_name?.toLowerCase().includes(q) ||
      b.email?.toLowerCase().includes(q) ||
      b.service_type?.toLowerCase().includes(q) ||
      b.vehicle_make?.toLowerCase().includes(q)
    )
  })

  const statusInfo = (s: string) =>
    STATUS_OPTIONS.find(o => o.value === s) ?? STATUS_OPTIONS[0]

  return (
    <div className="min-h-screen bg-[#f8fafc] flex">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-primary text-white min-h-screen py-8 px-4 fixed left-0 top-0 z-40">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="w-9 h-9 bg-accent rounded-xl flex items-center justify-center">
            <Wrench className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-black text-sm leading-tight">Lil Shurface</p>
            <p className="text-white/50 text-xs">Admin Panel</p>
          </div>
        </div>
        <nav className="flex-1 space-y-1">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active = href === "/admin/dashboard/bookings"
            return (
              <Link key={href} href={href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${active ? "bg-accent text-white" : "text-white/70 hover:bg-white/10 hover:text-white"}`}>
                <Icon className="w-4 h-4" />{label}
              </Link>
            )
          })}
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 md:ml-64 p-6 lg:p-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-black text-primary">Bookings Management</h1>
            <p className="text-muted-foreground text-sm mt-1">{filtered.length} booking{filtered.length !== 1 ? "s" : ""} shown</p>
          </div>
          <Button onClick={fetchBookings} variant="outline" size="sm" className="gap-2 self-start">
            <RefreshCw className="w-4 h-4" /> Refresh
          </Button>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl border border-border p-4 mb-6 flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border text-sm focus:outline-none focus:ring-2 focus:ring-accent bg-background"
              placeholder="Search by name, email, service, vehicle…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          {/* Status filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <select
              className="pl-10 pr-8 py-2.5 rounded-xl border border-border text-sm focus:outline-none focus:ring-2 focus:ring-accent bg-background appearance-none cursor-pointer"
              value={filter}
              onChange={e => setFilter(e.target.value as BookingStatus | "all")}
            >
              {STATUS_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
          </div>
        </div>

        {/* Bookings List */}
        {loading ? (
          <div className="flex items-center justify-center py-24">
            <Loader2 className="w-8 h-8 animate-spin text-accent" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24 text-muted-foreground">
            <Calendar className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p className="font-semibold">No bookings found</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map(b => (
              <div key={b.id} className="bg-white rounded-2xl border border-border overflow-hidden hover:shadow-sm transition-shadow">
                {/* Row */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-5">
                  {/* Customer */}
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <User className="w-5 h-5 text-accent" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-primary truncate">{b.full_name}</p>
                      <p className="text-xs text-muted-foreground truncate">{b.email}</p>
                    </div>
                  </div>
                  {/* Service */}
                  <div className="hidden md:block flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">{b.service_type}</p>
                    <p className="text-xs text-muted-foreground">{b.vehicle_make} {b.vehicle_model} ({b.vehicle_year})</p>
                  </div>
                  {/* Date */}
                  <div className="hidden lg:flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Calendar className="w-3.5 h-3.5" />
                    {b.preferred_date}
                  </div>
                  {/* Status badge */}
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${statusInfo(b.status).color}`}>
                    {b.status === "completed" && <CheckCircle className="w-3 h-3" />}
                    {b.status === "pending"   && <Clock className="w-3 h-3" />}
                    {b.status === "in_progress" && <Loader2 className="w-3 h-3 animate-spin" />}
                    {statusInfo(b.status).label}
                  </span>
                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    {/* Status changer */}
                    <div className="relative">
                      <select
                        disabled={updating === b.id}
                        value={b.status}
                        onChange={e => updateStatus(b.id, e.target.value as BookingStatus)}
                        className="text-xs border border-border rounded-lg px-2 py-1.5 bg-background cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent disabled:opacity-50 pr-6"
                      >
                        {STATUS_OPTIONS.filter(o => o.value !== "all").map(o => (
                          <option key={o.value} value={o.value}>{o.label}</option>
                        ))}
                      </select>
                      {updating === b.id && (
                        <Loader2 className="absolute right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 animate-spin text-accent" />
                      )}
                    </div>
                    {/* Expand */}
                    <button
                      onClick={() => setExpanded(expanded === b.id ? null : b.id)}
                      className="p-1.5 rounded-lg hover:bg-secondary transition-colors"
                      title="View details"
                    >
                      <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${expanded === b.id ? "rotate-180" : ""}`} />
                    </button>
                    {/* Delete */}
                    <button
                      onClick={() => deleteBooking(b.id)}
                      disabled={deleting === b.id}
                      className="p-1.5 rounded-lg hover:bg-red-50 hover:text-red-600 transition-colors text-muted-foreground disabled:opacity-50"
                      title="Delete booking"
                    >
                      {deleting === b.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Expanded details */}
                {expanded === b.id && (
                  <div className="border-t border-border bg-secondary/50 px-5 py-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    <div className="flex items-start gap-2">
                      <Car className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground">Vehicle</p>
                        <p className="text-sm text-primary">{b.vehicle_make} {b.vehicle_model} ({b.vehicle_year})</p>
                        {b.vehicle_mileage && <p className="text-xs text-muted-foreground">{b.vehicle_mileage.toLocaleString()} km</p>}
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground">Location</p>
                        <p className="text-sm text-primary">{b.location}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <Phone className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground">Phone</p>
                        <a href={`tel:${b.phone}`} className="text-sm text-accent hover:underline">{b.phone}</a>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <Clock className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground">Schedule</p>
                        <p className="text-sm text-primary">{b.preferred_date} · {b.preferred_time}</p>
                      </div>
                    </div>
                    {b.issue_description && (
                      <div className="col-span-2 md:col-span-3 lg:col-span-4 flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-xs font-semibold text-muted-foreground">Issue Description</p>
                          <p className="text-sm text-primary">{b.issue_description}</p>
                        </div>
                      </div>
                    )}
                    {b.notes && (
                      <div className="col-span-2 md:col-span-3 lg:col-span-4 flex items-start gap-2">
                        <p className="text-xs text-muted-foreground"><strong>Notes:</strong> {b.notes}</p>
                      </div>
                    )}
                    <div className="col-span-2 md:col-span-3 lg:col-span-4">
                      <p className="text-xs font-mono text-muted-foreground">ID: {b.id}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
