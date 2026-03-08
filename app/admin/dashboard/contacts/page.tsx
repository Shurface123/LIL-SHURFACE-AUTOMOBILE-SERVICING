"use client"

import { useState, useEffect, useCallback } from "react"
import { createClient } from "@/lib/supabase/client"
import Link from "next/link"
import {
  LayoutDashboard, TrendingUp, Calendar, Mail, Wrench,
  Search, Filter, ChevronDown, MessageSquare, Loader2,
  CheckCircle, RefreshCw, Trash2, Phone, Car,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import type { ContactInquiry } from "@/lib/supabase/types"

type ContactStatus = ContactInquiry["status"]

const STATUS_OPTIONS: { value: ContactStatus | "all"; label: string; color: string }[] = [
  { value: "all",      label: "All",      color: "bg-gray-100 text-gray-700" },
  { value: "unread",   label: "Unread",   color: "bg-red-100 text-red-700" },
  { value: "read",     label: "Read",     color: "bg-blue-100 text-blue-700" },
  { value: "replied",  label: "Replied",  color: "bg-green-100 text-green-700" },
  { value: "archived", label: "Archived", color: "bg-gray-100 text-gray-600" },
]

const NAV_ITEMS = [
  { href: "/admin/dashboard",           label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/dashboard/analytics", label: "Analytics", icon: TrendingUp },
  { href: "/admin/dashboard/bookings",  label: "Bookings",  icon: Calendar },
  { href: "/admin/dashboard/contacts",  label: "Contacts",  icon: Mail },
  { href: "/admin/dashboard/services",  label: "Services",  icon: Wrench },
]

export default function AdminContactsPage() {
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([])
  const [loading, setLoading]     = useState(true)
  const [filter, setFilter]       = useState<ContactStatus | "all">("all")
  const [search, setSearch]       = useState("")
  const [updating, setUpdating]   = useState<string | null>(null)
  const [expanded, setExpanded]   = useState<string | null>(null)
  const [adminNote, setAdminNote] = useState<Record<string, string>>({})

  const fetchInquiries = useCallback(async () => {
    setLoading(true)
    const supabase = createClient()
    let query = supabase
      .from("contact_inquiries")
      .select("*")
      .order("created_at", { ascending: false })
    if (filter !== "all") query = query.eq("status", filter)
    const { data } = await query
    setInquiries((data as ContactInquiry[]) ?? [])
    setLoading(false)
  }, [filter])

  useEffect(() => { fetchInquiries() }, [fetchInquiries])

  const updateStatus = async (id: string, status: ContactStatus, note?: string) => {
    setUpdating(id)
    const body: Record<string, string> = { id, status }
    if (note) body.admin_notes = note
    await fetch("/api/contact", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
    setInquiries(prev => prev.map(i => i.id === id ? { ...i, status, admin_notes: note ?? i.admin_notes } : i))
    setUpdating(null)
  }

  const markRead = async (id: string) => {
    const inquiry = inquiries.find(i => i.id === id)
    if (inquiry?.status === "unread") await updateStatus(id, "read")
  }

  const filtered = inquiries.filter(i => {
    if (!search) return true
    const q = search.toLowerCase()
    return (
      i.name?.toLowerCase().includes(q) ||
      i.email?.toLowerCase().includes(q) ||
      i.message?.toLowerCase().includes(q) ||
      i.vehicle_brand?.toLowerCase().includes(q)
    )
  })

  const statusInfo = (s: string) => STATUS_OPTIONS.find(o => o.value === s) ?? STATUS_OPTIONS[0]
  const unreadCount = inquiries.filter(i => i.status === "unread").length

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
            const active = href === "/admin/dashboard/contacts"
            return (
              <Link key={href} href={href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${active ? "bg-accent text-white" : "text-white/70 hover:bg-white/10 hover:text-white"}`}>
                <Icon className="w-4 h-4" />
                {label}
                {label === "Contacts" && unreadCount > 0 && (
                  <span className="ml-auto bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {unreadCount > 9 ? "9+" : unreadCount}
                  </span>
                )}
              </Link>
            )
          })}
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 md:ml-64 p-6 lg:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-black text-primary">Contact Inquiries</h1>
            <p className="text-muted-foreground text-sm mt-1">
              {filtered.length} message{filtered.length !== 1 ? "s" : ""}
              {unreadCount > 0 && <span className="ml-2 text-red-500 font-semibold">· {unreadCount} unread</span>}
            </p>
          </div>
          <Button onClick={fetchInquiries} variant="outline" size="sm" className="gap-2 self-start">
            <RefreshCw className="w-4 h-4" /> Refresh
          </Button>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl border border-border p-4 mb-6 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border text-sm focus:outline-none focus:ring-2 focus:ring-accent bg-background"
              placeholder="Search by name, email, message…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <select
              className="pl-10 pr-8 py-2.5 rounded-xl border border-border text-sm focus:outline-none focus:ring-2 focus:ring-accent bg-background appearance-none cursor-pointer"
              value={filter}
              onChange={e => setFilter(e.target.value as ContactStatus | "all")}
            >
              {STATUS_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
          </div>
        </div>

        {/* Inquiries List */}
        {loading ? (
          <div className="flex items-center justify-center py-24">
            <Loader2 className="w-8 h-8 animate-spin text-accent" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24 text-muted-foreground">
            <MessageSquare className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p className="font-semibold">No inquiries found</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map(i => (
              <div key={i.id}
                className={`bg-white rounded-2xl border overflow-hidden hover:shadow-sm transition-shadow ${i.status === "unread" ? "border-red-200 bg-red-50/30" : "border-border"}`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-5">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${i.status === "unread" ? "bg-red-100" : "bg-accent/10"}`}>
                      <Mail className={`w-5 h-5 ${i.status === "unread" ? "text-red-600" : "text-accent"}`} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-primary truncate">{i.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{i.email}</p>
                    </div>
                  </div>
                  <p className="hidden md:block flex-1 text-sm text-muted-foreground truncate">{i.message}</p>
                  <p className="hidden lg:block text-xs text-muted-foreground">
                    {new Date(i.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </p>
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${statusInfo(i.status).color}`}>
                    {i.status === "replied" && <CheckCircle className="w-3 h-3" />}
                    {statusInfo(i.status).label}
                  </span>
                  <div className="flex items-center gap-2">
                    <select
                      disabled={updating === i.id}
                      value={i.status}
                      onChange={e => updateStatus(i.id, e.target.value as ContactStatus)}
                      className="text-xs border border-border rounded-lg px-2 py-1.5 bg-background cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent disabled:opacity-50"
                    >
                      {STATUS_OPTIONS.filter(o => o.value !== "all").map(o => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                      ))}
                    </select>
                    <button
                      onClick={() => { setExpanded(expanded === i.id ? null : i.id); markRead(i.id) }}
                      className="p-1.5 rounded-lg hover:bg-secondary transition-colors"
                    >
                      <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${expanded === i.id ? "rotate-180" : ""}`} />
                    </button>
                  </div>
                </div>

                {expanded === i.id && (
                  <div className="border-t border-border bg-secondary/50 px-5 py-4 space-y-4">
                    <div className="flex flex-wrap gap-4">
                      {i.phone && (
                        <div className="flex items-center gap-2 text-sm">
                          <Phone className="w-4 h-4 text-accent" />
                          <a href={`tel:${i.phone}`} className="text-accent hover:underline">{i.phone}</a>
                        </div>
                      )}
                      {i.vehicle_brand && (
                        <div className="flex items-center gap-2 text-sm">
                          <Car className="w-4 h-4 text-accent" />
                          <span className="text-foreground">{i.vehicle_brand}</span>
                        </div>
                      )}
                      {i.subject && (
                        <div className="text-sm font-semibold text-primary">Subject: {i.subject}</div>
                      )}
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-border">
                      <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">{i.message}</p>
                    </div>
                    {/* Admin note */}
                    <div>
                      <label className="text-xs font-semibold text-muted-foreground block mb-1">Admin Notes</label>
                      <div className="flex gap-2">
                        <input
                          className="flex-1 px-3 py-2 rounded-xl border border-border text-sm focus:outline-none focus:ring-2 focus:ring-accent bg-background"
                          placeholder="Add internal note…"
                          value={adminNote[i.id] ?? i.admin_notes ?? ""}
                          onChange={e => setAdminNote(prev => ({ ...prev, [i.id]: e.target.value }))}
                        />
                        <Button
                          size="sm"
                          onClick={() => updateStatus(i.id, "replied", adminNote[i.id])}
                          disabled={updating === i.id}
                          className="bg-accent hover:bg-accent/90 text-white gap-2"
                        >
                          {updating === i.id ? <Loader2 className="w-3 h-3 animate-spin" /> : <CheckCircle className="w-3 h-3" />}
                          Mark Replied
                        </Button>
                      </div>
                    </div>
                    <p className="text-xs font-mono text-muted-foreground">ID: {i.id}</p>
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
