"use client"

import { useState, useEffect, useCallback } from "react"
import { createClient } from "@/lib/supabase/client"
import Link from "next/link"
import {
  LayoutDashboard, TrendingUp, Calendar, Mail, Wrench,
  Plus, Pencil, Trash2, Eye, EyeOff, Loader2, Star, RefreshCw,
  CheckCircle, AlertCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Service } from "@/lib/supabase/types"

const NAV_ITEMS = [
  { href: "/admin/dashboard",           label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/dashboard/analytics", label: "Analytics", icon: TrendingUp },
  { href: "/admin/dashboard/bookings",  label: "Bookings",  icon: Calendar },
  { href: "/admin/dashboard/contacts",  label: "Contacts",  icon: Mail },
  { href: "/admin/dashboard/services",  label: "Services",  icon: Wrench },
]

const emptyForm = {
  name: "", slug: "", description: "", long_description: "",
  price_range_min_usd: "", price_range_max_usd: "", duration_hours: "",
  category: "", icon: "", is_active: true, is_featured: false, sort_order: "99",
}

export default function AdminServicesPage() {
  const [services, setServices]     = useState<Service[]>([])
  const [loading, setLoading]       = useState(true)
  const [saving, setSaving]         = useState(false)
  const [toggling, setToggling]     = useState<string | null>(null)
  const [deleting, setDeleting]     = useState<string | null>(null)
  const [showModal, setShowModal]   = useState(false)
  const [editId, setEditId]         = useState<string | null>(null)
  const [form, setForm]             = useState(emptyForm)
  const [toast, setToast]           = useState<{ type: "success" | "error"; msg: string } | null>(null)

  const fetchServices = useCallback(async () => {
    setLoading(true)
    const supabase = createClient()
    const { data } = await supabase.from("services").select("*").order("sort_order", { ascending: true })
    setServices((data as Service[]) ?? [])
    setLoading(false)
  }, [])

  useEffect(() => { fetchServices() }, [fetchServices])

  const showToast = (type: "success" | "error", msg: string) => {
    setToast({ type, msg })
    setTimeout(() => setToast(null), 3500)
  }

  const openCreate = () => {
    setEditId(null)
    setForm(emptyForm)
    setShowModal(true)
  }

  const openEdit = (s: Service) => {
    setEditId(s.id)
    setForm({
      name: s.name, slug: s.slug, description: s.description,
      long_description: s.long_description ?? "",
      price_range_min_usd: String(s.price_range_min_usd ?? ""),
      price_range_max_usd: String(s.price_range_max_usd ?? ""),
      duration_hours: String(s.duration_hours ?? ""),
      category: s.category, icon: s.icon ?? "",
      is_active: s.is_active, is_featured: s.is_featured,
      sort_order: String(s.sort_order),
    })
    setShowModal(true)
  }

  const handleSave = async () => {
    if (!form.name || !form.slug || !form.description || !form.category) {
      showToast("error", "Name, slug, description, and category are required.")
      return
    }
    setSaving(true)
    const payload = {
      ...form,
      price_range_min_usd: form.price_range_min_usd ? Number(form.price_range_min_usd) : null,
      price_range_max_usd: form.price_range_max_usd ? Number(form.price_range_max_usd) : null,
      duration_hours:      form.duration_hours      ? Number(form.duration_hours)      : null,
      sort_order:          Number(form.sort_order),
    }

    const method = editId ? "PATCH" : "POST"
    const body   = editId ? { id: editId, ...payload } : payload
    const res    = await fetch("/api/services", { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
    const data   = await res.json()

    setSaving(false)
    if (!res.ok) {
      showToast("error", data.error ?? "Failed to save service.")
      return
    }
    showToast("success", editId ? "Service updated!" : "Service created!")
    setShowModal(false)
    fetchServices()
  }

  const toggleActive = async (s: Service) => {
    setToggling(s.id)
    await fetch("/api/services", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: s.id, is_active: !s.is_active }),
    })
    setServices(prev => prev.map(x => x.id === s.id ? { ...x, is_active: !x.is_active } : x))
    setToggling(null)
  }

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return
    setDeleting(id)
    await fetch(`/api/services?id=${id}`, { method: "DELETE" })
    setServices(prev => prev.filter(s => s.id !== id))
    setDeleting(null)
    showToast("success", "Service deleted.")
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] flex">
      {/* Toast */}
      {toast && (
        <div className={`fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-xl shadow-lg border text-sm font-semibold animate-scale-in ${toast.type === "success" ? "bg-green-50 border-green-200 text-green-800" : "bg-red-50 border-red-200 text-red-800"}`}>
          {toast.type === "success" ? <CheckCircle className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
          {toast.msg}
        </div>
      )}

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
            const active = href === "/admin/dashboard/services"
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
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-black text-primary">Services Management</h1>
            <p className="text-muted-foreground text-sm mt-1">{services.length} service{services.length !== 1 ? "s" : ""} total</p>
          </div>
          <div className="flex gap-2">
            <Button onClick={fetchServices} variant="outline" size="sm" className="gap-2">
              <RefreshCw className="w-4 h-4" />
            </Button>
            <Button onClick={openCreate} className="bg-accent hover:bg-accent/90 text-white gap-2">
              <Plus className="w-4 h-4" />Add Service
            </Button>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-24">
            <Loader2 className="w-8 h-8 animate-spin text-accent" />
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-border overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-secondary border-b border-border">
                <tr>
                  <th className="px-5 py-3.5 text-left font-bold text-muted-foreground text-xs uppercase tracking-wide">Service</th>
                  <th className="px-4 py-3.5 text-left font-bold text-muted-foreground text-xs uppercase tracking-wide hidden md:table-cell">Category</th>
                  <th className="px-4 py-3.5 text-left font-bold text-muted-foreground text-xs uppercase tracking-wide hidden lg:table-cell">Price Range</th>
                  <th className="px-4 py-3.5 text-left font-bold text-muted-foreground text-xs uppercase tracking-wide hidden sm:table-cell">Status</th>
                  <th className="px-4 py-3.5 text-right font-bold text-muted-foreground text-xs uppercase tracking-wide">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {services.map(s => (
                  <tr key={s.id} className="hover:bg-secondary/30 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                          <Wrench className="w-4 h-4 text-accent" />
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <p className="font-bold text-primary">{s.name}</p>
                            {s.is_featured && <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />}
                          </div>
                          <p className="text-xs text-muted-foreground">{s.description.slice(0, 60)}…</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 hidden md:table-cell">
                      <span className="px-2.5 py-1 bg-secondary rounded-lg text-xs font-semibold capitalize">{s.category}</span>
                    </td>
                    <td className="px-4 py-4 hidden lg:table-cell text-sm font-semibold text-accent">
                      {s.price_range_min_usd && s.price_range_max_usd
                        ? `$${s.price_range_min_usd}–$${s.price_range_max_usd}`
                        : s.price_usd ? `$${s.price_usd}` : "—"}
                    </td>
                    <td className="px-4 py-4 hidden sm:table-cell">
                      <button
                        onClick={() => toggleActive(s)}
                        disabled={toggling === s.id}
                        className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-colors ${s.is_active ? "bg-green-100 text-green-700 hover:bg-green-200" : "bg-gray-100 text-gray-500 hover:bg-gray-200"}`}
                      >
                        {toggling === s.id ? <Loader2 className="w-3 h-3 animate-spin" /> : s.is_active ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                        {s.is_active ? "Active" : "Hidden"}
                      </button>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <button onClick={() => openEdit(s)} className="p-1.5 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-primary" title="Edit">
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(s.id, s.name)}
                          disabled={deleting === s.id}
                          className="p-1.5 rounded-lg hover:bg-red-50 hover:text-red-600 transition-colors text-muted-foreground disabled:opacity-50"
                          title="Delete"
                        >
                          {deleting === s.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={e => { if (e.target === e.currentTarget) setShowModal(false) }}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6">
            <h2 className="text-xl font-black text-primary mb-6">{editId ? "Edit Service" : "New Service"}</h2>
            <div className="space-y-4">
              {[
                { label: "Service Name *", field: "name",        placeholder: "e.g., Hybrid Vehicle Services" },
                { label: "URL Slug *",     field: "slug",        placeholder: "e.g., hybrid" },
                { label: "Category *",     field: "category",    placeholder: "e.g., electrical" },
                { label: "Icon (Lucide)",  field: "icon",        placeholder: "e.g., Zap" },
              ].map(({ label, field, placeholder }) => (
                <div key={field}>
                  <label className="block text-xs font-bold text-muted-foreground mb-1.5">{label}</label>
                  <input
                    className="w-full px-3 py-2.5 rounded-xl border border-border text-sm focus:outline-none focus:ring-2 focus:ring-accent bg-background"
                    placeholder={placeholder}
                    value={form[field as keyof typeof form] as string}
                    onChange={e => setForm(p => ({ ...p, [field]: e.target.value }))}
                  />
                </div>
              ))}
              <div>
                <label className="block text-xs font-bold text-muted-foreground mb-1.5">Description *</label>
                <textarea
                  className="w-full px-3 py-2.5 rounded-xl border border-border text-sm focus:outline-none focus:ring-2 focus:ring-accent bg-background resize-none"
                  rows={2} placeholder="Short description (used in cards)"
                  value={form.description}
                  onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-muted-foreground mb-1.5">Min Price (USD)</label>
                  <input type="number" min="0"
                    className="w-full px-3 py-2.5 rounded-xl border border-border text-sm focus:outline-none focus:ring-2 focus:ring-accent bg-background"
                    placeholder="e.g., 80"
                    value={form.price_range_min_usd}
                    onChange={e => setForm(p => ({ ...p, price_range_min_usd: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-muted-foreground mb-1.5">Max Price (USD)</label>
                  <input type="number" min="0"
                    className="w-full px-3 py-2.5 rounded-xl border border-border text-sm focus:outline-none focus:ring-2 focus:ring-accent bg-background"
                    placeholder="e.g., 500"
                    value={form.price_range_max_usd}
                    onChange={e => setForm(p => ({ ...p, price_range_max_usd: e.target.value }))}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-muted-foreground mb-1.5">Duration (hrs)</label>
                  <input type="number" min="0" step="0.5"
                    className="w-full px-3 py-2.5 rounded-xl border border-border text-sm focus:outline-none focus:ring-2 focus:ring-accent bg-background"
                    placeholder="e.g., 2.5"
                    value={form.duration_hours}
                    onChange={e => setForm(p => ({ ...p, duration_hours: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-muted-foreground mb-1.5">Sort Order</label>
                  <input type="number" min="0"
                    className="w-full px-3 py-2.5 rounded-xl border border-border text-sm focus:outline-none focus:ring-2 focus:ring-accent bg-background"
                    value={form.sort_order}
                    onChange={e => setForm(p => ({ ...p, sort_order: e.target.value }))}
                  />
                </div>
              </div>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={form.is_active}
                    onChange={e => setForm(p => ({ ...p, is_active: e.target.checked }))}
                    className="w-4 h-4 rounded accent-accent" />
                  <span className="text-sm font-semibold">Active (visible)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={form.is_featured}
                    onChange={e => setForm(p => ({ ...p, is_featured: e.target.checked }))}
                    className="w-4 h-4 rounded accent-accent" />
                  <span className="text-sm font-semibold">Featured</span>
                </label>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <Button variant="outline" className="flex-1" onClick={() => setShowModal(false)}>Cancel</Button>
              <Button className="flex-1 bg-accent hover:bg-accent/90 text-white gap-2" onClick={handleSave} disabled={saving}>
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />}
                {editId ? "Update Service" : "Create Service"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
