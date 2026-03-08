"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SharedNav } from "@/components/shared-nav"
import { SharedFooter } from "@/components/shared-footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { useToast } from "@/components/toast-provider"
import {
    Phone, Mail, MapPin, Clock, Send, CheckCircle,
    AlertCircle, MessageSquare, Car, User,
} from "lucide-react"

interface ContactForm {
    name: string
    email: string
    phone: string
    vehicleBrand: string
    subject: string
    message: string
}

const SUBJECTS = [
    "Service Inquiry",
    "Booking Question",
    "Pricing Information",
    "Vehicle Diagnostics",
    "Emergency Assistance",
    "Feedback & Reviews",
    "Other",
]

export default function ContactPage() {
    const { success: toastSuccess, error: toastError } = useToast()
    const [form, setForm] = useState<ContactForm>({
        name: "", email: "", phone: "", vehicleBrand: "", subject: "", message: "",
    })
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)
    const [error, setError] = useState("")

    const update = (field: keyof ContactForm, value: string) =>
        setForm((prev) => ({ ...prev, [field]: value }))

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError("")
        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name:          form.name,
                    email:         form.email,
                    phone:         form.phone,
                    vehicle_brand: form.vehicleBrand,
                    subject:       form.subject,
                    message:       form.message,
                }),
            })
            const data = await res.json()
            if (!res.ok) throw new Error(data.error || "Failed to send message")
            setSuccess(true)
            toastSuccess("Message Sent!", `We'll get back to you within 30 minutes, ${form.name}.`)
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Something went wrong. Please try again or call us directly."
            setError(msg)
            toastError("Failed to Send", msg)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-background">
            <SharedNav />

            {/* Hero */}
            <section className="bg-primary text-white py-14 md:py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Get In Touch</p>
                    <h1 className="text-4xl md:text-5xl font-black mb-4">Contact Us</h1>
                    <p className="text-white/80 text-lg max-w-xl">
                        Have a question, need a quote, or want to book a service? We typically respond within 30 minutes.
                    </p>
                </div>
            </section>

            <section className="py-16 md:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-3 gap-10">
                        {/* Contact Info Sidebar */}
                        <div className="space-y-6">
                            {/* Quick Contact */}
                            <Card className="p-6 border-border">
                                <h3 className="font-black text-primary text-lg mb-5">Quick Contact</h3>
                                <div className="space-y-4">
                                    <a href="tel:+233257669095" className="flex items-start gap-4 group">
                                        <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-accent transition-colors">
                                            <Phone className="w-5 h-5 text-accent group-hover:text-white transition-colors" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-muted-foreground font-medium">Primary Line</p>
                                            <p className="font-bold text-primary group-hover:text-accent transition-colors">+233 257 669 095</p>
                                        </div>
                                    </a>
                                    <a href="tel:+233502371207" className="flex items-start gap-4 group">
                                        <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-accent transition-colors">
                                            <Phone className="w-5 h-5 text-accent group-hover:text-white transition-colors" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-muted-foreground font-medium">Secondary Line</p>
                                            <p className="font-bold text-primary group-hover:text-accent transition-colors">+233 502 371 207</p>
                                        </div>
                                    </a>
                                    <a href="mailto:lovelacejohnbaidoo@gmail.com" className="flex items-start gap-4 group">
                                        <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-accent transition-colors">
                                            <Mail className="w-5 h-5 text-accent group-hover:text-white transition-colors" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-muted-foreground font-medium">Email</p>
                                            <p className="font-bold text-primary group-hover:text-accent transition-colors text-sm break-all">lovelacejohnbaidoo@gmail.com</p>
                                        </div>
                                    </a>
                                </div>
                            </Card>

                            {/* Locations */}
                            <Card className="p-6 border-border">
                                <h3 className="font-black text-primary text-lg mb-5">Our Locations</h3>
                                <div className="space-y-5">
                                    {[
                                        { name: "Tema Community 9", address: "Tema Community 9, Greater Accra, Ghana", phone: "+233 257 669 095" },
                                        { name: "East Legon Hills", address: "East Legon Hills, Accra, Ghana", phone: "+233 502 371 207" },
                                    ].map((loc) => (
                                        <div key={loc.name} className="flex items-start gap-3">
                                            <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                                            <div>
                                                <p className="font-bold text-primary text-sm">{loc.name}</p>
                                                <p className="text-xs text-muted-foreground mt-0.5">{loc.address}</p>
                                                <a href={`tel:${loc.phone.replace(/\s/g, "")}`} className="text-xs text-accent hover:underline font-medium mt-1 block">{loc.phone}</a>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </Card>

                            {/* Hours */}
                            <Card className="p-6 border-border bg-accent text-white">
                                <div className="flex items-center gap-3 mb-3">
                                    <Clock className="w-5 h-5" />
                                    <h3 className="font-black text-lg">Operating Hours</h3>
                                </div>
                                <p className="text-2xl font-black mb-1">Open 24/7</p>
                                <p className="text-white/80 text-sm">Emergency services available around the clock, every day of the year.</p>
                            </Card>

                            {/* WhatsApp CTA */}
                            <a
                                href="https://wa.me/233257669095?text=Hello%21%20I%27d%20like%20to%20make%20an%20inquiry."
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 p-4 bg-[#25D366] text-white rounded-xl font-semibold text-sm hover:bg-[#20b858] transition-colors w-full"
                            >
                                <MessageSquare className="w-5 h-5 flex-shrink-0" />
                                Chat on WhatsApp Now
                            </a>
                        </div>

                        {/* Contact Form */}
                        <div className="lg:col-span-2">
                            {success ? (
                                <Card className="p-10 border-border text-center">
                                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                                        <CheckCircle className="w-8 h-8 text-green-600" />
                                    </div>
                                    <h2 className="text-2xl font-black text-primary mb-3">Message Sent!</h2>
                                    <p className="text-muted-foreground mb-6">
                                        Thank you, <strong>{form.name}</strong>! We've received your message and will get back to you within 30 minutes.
                                    </p>
                                    <Button onClick={() => { setSuccess(false); setForm({ name: "", email: "", phone: "", vehicleBrand: "", subject: "", message: "" }) }} className="bg-accent hover:bg-accent/90 text-white font-bold">
                                        Send Another Message
                                    </Button>
                                </Card>
                            ) : (
                                <Card className="p-8 border-border">
                                    <h2 className="text-2xl font-black text-primary mb-2">Send Us a Message</h2>
                                    <p className="text-muted-foreground text-sm mb-7">Fill out the form below and we'll respond promptly</p>

                                    <form onSubmit={handleSubmit} className="space-y-5">
                                        <div className="grid md:grid-cols-2 gap-5">
                                            <div>
                                                <label className="block text-sm font-semibold text-primary mb-2">
                                                    <User className="w-4 h-4 inline mr-1 text-accent" />Full Name *
                                                </label>
                                                <input
                                                    type="text" value={form.name} onChange={(e) => update("name", e.target.value)}
                                                    placeholder="Your full name" required
                                                    className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent bg-background"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-semibold text-primary mb-2">
                                                    <Phone className="w-4 h-4 inline mr-1 text-accent" />Phone Number
                                                </label>
                                                <input
                                                    type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)}
                                                    placeholder="+233 XXX XXX XXX"
                                                    className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent bg-background"
                                                />
                                            </div>
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-5">
                                            <div>
                                                <label className="block text-sm font-semibold text-primary mb-2">
                                                    <Mail className="w-4 h-4 inline mr-1 text-accent" />Email Address *
                                                </label>
                                                <input
                                                    type="email" value={form.email} onChange={(e) => update("email", e.target.value)}
                                                    placeholder="you@example.com" required
                                                    className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent bg-background"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-semibold text-primary mb-2">
                                                    <Car className="w-4 h-4 inline mr-1 text-accent" />Vehicle Brand (Optional)
                                                </label>
                                                <input
                                                    type="text" value={form.vehicleBrand} onChange={(e) => update("vehicleBrand", e.target.value)}
                                                    placeholder="e.g., Hyundai, Toyota"
                                                    className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent bg-background"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-semibold text-primary mb-2">Subject *</label>
                                            <select
                                                value={form.subject} onChange={(e) => update("subject", e.target.value)} required
                                                className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent bg-background"
                                            >
                                                <option value="">Select a subject...</option>
                                                {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
                                            </select>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-semibold text-primary mb-2">Message *</label>
                                            <textarea
                                                value={form.message} onChange={(e) => update("message", e.target.value)}
                                                placeholder="Describe your inquiry in detail..."
                                                rows={5} required
                                                className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent bg-background resize-none"
                                            />
                                        </div>

                                        {error && (
                                            <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
                                                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                                                <p className="text-red-700 text-sm">{error}</p>
                                            </div>
                                        )}

                                        <Button type="submit" size="lg" disabled={loading} className="w-full bg-accent hover:bg-accent/90 text-white font-bold">
                                            {loading ? (
                                                <><span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />Sending...</>
                                            ) : (
                                                <><Send className="w-4 h-4 mr-2" />Send Message</>
                                            )}
                                        </Button>
                                    </form>
                                </Card>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            <SharedFooter />
            <WhatsAppButton />
        </div>
    )
}
