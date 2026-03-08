"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SharedNav } from "@/components/shared-nav"
import { SharedFooter } from "@/components/shared-footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { useToast } from "@/components/toast-provider"
import {
    Zap, Settings, Cpu, Wind, Activity, Car,
    User, Phone, Mail, Calendar, Clock, MapPin,
    FileText, AlertCircle, CheckCircle, ChevronRight, ChevronLeft,
    Wrench,
} from "lucide-react"

const SERVICES = [
    { id: "hybrid", label: "Hybrid Vehicle Services", icon: Zap, priceFrom: 80 },
    { id: "diesel", label: "Diesel Electronic Vehicles", icon: Settings, priceFrom: 90 },
    { id: "ecm", label: "ECM & Control Board Repair", icon: Cpu, priceFrom: 70 },
    { id: "ac", label: "AC Installation & Services", icon: Wind, priceFrom: 55 },
    { id: "diagnostics", label: "Car Programming & Diagnostics", icon: Activity, priceFrom: 45 },
    { id: "abs", label: "ABS Testing & Calibration", icon: Car, priceFrom: 60 },
    { id: "general", label: "General Servicing", icon: Wrench, priceFrom: 40 },
]

const TIME_SLOTS = [
    "08:00 – 10:00", "09:00 – 11:00", "10:00 – 12:00", "11:00 – 13:00",
    "12:00 – 14:00", "13:00 – 15:00", "14:00 – 16:00", "15:00 – 17:00",
    "16:00 – 18:00",
]

const LOCATIONS = ["Tema Community 9", "East Legon Hills"]

const VEHICLE_MAKES = ["Hyundai", "Kia", "Toyota", "Nissan", "Mitsubishi", "BMW", "Mercedes-Benz", "Honda", "Ford", "Subaru", "Other"]

type Step = 1 | 2 | 3 | 4

interface FormData {
    service: string
    vehicleMake: string
    vehicleModel: string
    vehicleYear: string
    issueDescription: string
    location: string
    preferredDate: string
    preferredTime: string
    fullName: string
    phone: string
    email: string
    notes: string
}

const initialForm: FormData = {
    service: "", vehicleMake: "", vehicleModel: "", vehicleYear: "",
    issueDescription: "", location: "", preferredDate: "", preferredTime: "",
    fullName: "", phone: "", email: "", notes: "",
}

export default function BookingPage() {
    const router = useRouter()
    const { error: toastError } = useToast()
    const [step, setStep] = useState<Step>(1)
    const [form, setForm] = useState<FormData>(initialForm)
    const [loading, setLoading] = useState(false)
    const [formError, setFormError] = useState("")

    const update = (field: keyof FormData, value: string) =>
        setForm((prev) => ({ ...prev, [field]: value }))

    const canProceed = () => {
        if (step === 1) return !!form.service
        if (step === 2) return !!form.vehicleMake && !!form.vehicleModel && !!form.vehicleYear && !!form.issueDescription
        if (step === 3) return !!form.location && !!form.preferredDate && !!form.preferredTime
        return !!form.fullName && !!form.phone && !!form.email
    }

    const selectedService = SERVICES.find((s) => s.id === form.service)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!canProceed()) return
        setLoading(true)
        setFormError("")
        try {
            const res = await fetch("/api/bookings", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            })
            const data = await res.json()
            if (!res.ok) throw new Error(data.error || "Failed to submit booking")
            // Redirect to confirmation page with details
            const params = new URLSearchParams({
                id:      data.data?.id ?? "",
                service: encodeURIComponent(selectedService?.label ?? form.service),
                name:    form.fullName,
                date:    form.preferredDate,
                time:    form.preferredTime,
            })
            router.push(`/booking/confirmation?${params.toString()}`)
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Something went wrong. Please try again."
            setFormError(msg)
            toastError("Booking Failed", msg)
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
                    <h1 className="text-4xl md:text-5xl font-black mb-3">Book a Service</h1>
                    <p className="text-white/80 text-lg">Schedule your appointment in 4 simple steps</p>
                </div>
            </section>

            {/* Progress Bar */}
            <div className="bg-secondary border-b border-border">
                <div className="max-w-3xl mx-auto px-4 py-6">
                    <div className="flex items-center gap-2">
                        {(["Service", "Vehicle", "Schedule", "Contact"] as const).map((label, i) => {
                            const stepNum = (i + 1) as Step
                            const done = step > stepNum
                            const active = step === stepNum
                            return (
                                <div key={label} className="flex items-center flex-1">
                                    <div className="flex flex-col items-center min-w-0">
                                        <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all ${done ? "bg-green-500 text-white" : active ? "bg-accent text-white" : "bg-border text-muted-foreground"
                                            }`}>
                                            {done ? <CheckCircle className="w-5 h-5" /> : stepNum}
                                        </div>
                                        <span className={`text-xs mt-1 font-medium hidden sm:block ${active ? "text-accent" : "text-muted-foreground"}`}>
                                            {label}
                                        </span>
                                    </div>
                                    {i < 3 && <div className={`flex-1 h-0.5 mx-2 mb-4 sm:mb-0 ${done ? "bg-green-500" : "bg-border"}`} />}
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
                    {/* Step 1: Service Selection */}
                    {step === 1 && (
                        <Card className="p-8 border-border">
                            <h2 className="text-2xl font-black text-primary mb-2">Select a Service</h2>
                            <p className="text-muted-foreground text-sm mb-6">Choose the service that best matches your vehicle's needs</p>
                            <div className="grid gap-3">
                                {SERVICES.map((svc) => (
                                    <button
                                        key={svc.id}
                                        type="button"
                                        onClick={() => update("service", svc.id)}
                                        className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all ${form.service === svc.id
                                                ? "border-accent bg-accent/5"
                                                : "border-border hover:border-accent/50 hover:bg-secondary"
                                            }`}
                                    >
                                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${form.service === svc.id ? "bg-accent text-white" : "bg-secondary text-muted-foreground"}`}>
                                            <svc.icon className="w-5 h-5" />
                                        </div>
                                        <div className="flex-1">
                                            <p className={`font-semibold ${form.service === svc.id ? "text-accent" : "text-foreground"}`}>{svc.label}</p>
                                            <p className="text-xs text-muted-foreground">Starting from ${svc.priceFrom}</p>
                                        </div>
                                        {form.service === svc.id && <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />}
                                    </button>
                                ))}
                            </div>
                        </Card>
                    )}

                    {/* Step 2: Vehicle Info */}
                    {step === 2 && (
                        <Card className="p-8 border-border">
                            <h2 className="text-2xl font-black text-primary mb-2">Vehicle Information</h2>
                            <p className="text-muted-foreground text-sm mb-6">Tell us about the vehicle that needs servicing</p>
                            <div className="space-y-5">
                                <div>
                                    <label className="block text-sm font-semibold text-primary mb-2">Vehicle Make *</label>
                                    <select
                                        value={form.vehicleMake}
                                        onChange={(e) => update("vehicleMake", e.target.value)}
                                        className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent bg-background"
                                        required
                                    >
                                        <option value="">Select make...</option>
                                        {VEHICLE_MAKES.map((m) => <option key={m} value={m}>{m}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-primary mb-2">Vehicle Model *</label>
                                    <input
                                        type="text"
                                        value={form.vehicleModel}
                                        onChange={(e) => update("vehicleModel", e.target.value)}
                                        placeholder="e.g., Elantra, Optima, Hilux"
                                        className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent bg-background"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-primary mb-2">Vehicle Year *</label>
                                    <input
                                        type="number"
                                        value={form.vehicleYear}
                                        onChange={(e) => update("vehicleYear", e.target.value)}
                                        placeholder="e.g., 2020"
                                        min="1990"
                                        max={new Date().getFullYear() + 1}
                                        className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent bg-background"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-primary mb-2">Describe the Issue *</label>
                                    <textarea
                                        value={form.issueDescription}
                                        onChange={(e) => update("issueDescription", e.target.value)}
                                        placeholder="Describe the problem or service needed..."
                                        rows={4}
                                        className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent bg-background resize-none"
                                        required
                                    />
                                </div>
                            </div>
                        </Card>
                    )}

                    {/* Step 3: Schedule */}
                    {step === 3 && (
                        <Card className="p-8 border-border">
                            <h2 className="text-2xl font-black text-primary mb-2">Schedule & Location</h2>
                            <p className="text-muted-foreground text-sm mb-6">Choose when and where you'd like to be serviced</p>
                            <div className="space-y-5">
                                <div>
                                    <label className="block text-sm font-semibold text-primary mb-2">
                                        <MapPin className="w-4 h-4 inline mr-1 text-accent" />Location *
                                    </label>
                                    <div className="grid grid-cols-2 gap-3">
                                        {LOCATIONS.map((loc) => (
                                            <button
                                                key={loc}
                                                type="button"
                                                onClick={() => update("location", loc)}
                                                className={`p-4 rounded-xl border-2 text-sm font-semibold text-left transition-all ${form.location === loc ? "border-accent bg-accent/5 text-accent" : "border-border hover:border-accent/50"
                                                    }`}
                                            >
                                                {loc}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-primary mb-2">
                                        <Calendar className="w-4 h-4 inline mr-1 text-accent" />Preferred Date *
                                    </label>
                                    <input
                                        type="date"
                                        value={form.preferredDate}
                                        onChange={(e) => update("preferredDate", e.target.value)}
                                        min={new Date().toISOString().split("T")[0]}
                                        className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent bg-background"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-primary mb-2">
                                        <Clock className="w-4 h-4 inline mr-1 text-accent" />Preferred Time *
                                    </label>
                                    <div className="grid grid-cols-3 gap-2">
                                        {TIME_SLOTS.map((slot) => (
                                            <button
                                                key={slot}
                                                type="button"
                                                onClick={() => update("preferredTime", slot)}
                                                className={`p-2.5 rounded-lg border text-xs font-medium transition-all ${form.preferredTime === slot ? "border-accent bg-accent text-white" : "border-border hover:border-accent/50"
                                                    }`}
                                            >
                                                {slot}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </Card>
                    )}

                    {/* Step 4: Contact */}
                    {step === 4 && (
                        <Card className="p-8 border-border">
                            <h2 className="text-2xl font-black text-primary mb-2">Your Contact Details</h2>
                            <p className="text-muted-foreground text-sm mb-6">We'll use these to confirm your appointment</p>

                            {/* Booking Summary */}
                            <div className="bg-secondary rounded-xl p-4 mb-6 border border-border">
                                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">Booking Summary</p>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Service</span>
                                        <span className="font-semibold text-primary">{selectedService?.label}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Vehicle</span>
                                        <span className="font-semibold text-primary">{form.vehicleMake} {form.vehicleModel} ({form.vehicleYear})</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Date & Time</span>
                                        <span className="font-semibold text-primary">{form.preferredDate} · {form.preferredTime}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Location</span>
                                        <span className="font-semibold text-primary">{form.location}</span>
                                    </div>
                                    <div className="flex justify-between border-t border-border pt-2 mt-2">
                                        <span className="text-muted-foreground">Starting From</span>
                                        <span className="font-bold text-accent text-base">${selectedService?.priceFrom}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-5">
                                <div>
                                    <label className="block text-sm font-semibold text-primary mb-2">
                                        <User className="w-4 h-4 inline mr-1 text-accent" />Full Name *
                                    </label>
                                    <input
                                        type="text"
                                        value={form.fullName}
                                        onChange={(e) => update("fullName", e.target.value)}
                                        placeholder="Your full name"
                                        className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent bg-background"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-primary mb-2">
                                        <Phone className="w-4 h-4 inline mr-1 text-accent" />Phone Number *
                                    </label>
                                    <input
                                        type="tel"
                                        value={form.phone}
                                        onChange={(e) => update("phone", e.target.value)}
                                        placeholder="+233 XXX XXX XXX"
                                        className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent bg-background"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-primary mb-2">
                                        <Mail className="w-4 h-4 inline mr-1 text-accent" />Email Address *
                                    </label>
                                    <input
                                        type="email"
                                        value={form.email}
                                        onChange={(e) => update("email", e.target.value)}
                                        placeholder="you@example.com"
                                        className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent bg-background"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-primary mb-2">
                                        <FileText className="w-4 h-4 inline mr-1 text-accent" />Additional Notes (Optional)
                                    </label>
                                    <textarea
                                        value={form.notes}
                                        onChange={(e) => update("notes", e.target.value)}
                                        placeholder="Any other details you'd like us to know..."
                                        rows={3}
                                        className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent bg-background resize-none"
                                    />
                                </div>
                            </div>

                            {formError && (
                                <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
                                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                                    <p className="text-red-700 text-sm">{formError}</p>
                                </div>
                            )}
                        </Card>
                    )}

                    {/* Navigation Buttons */}
                    <div className="flex justify-between gap-4 mt-6">
                        {step > 1 ? (
                            <Button type="button" variant="outline" size="lg" onClick={() => setStep((s) => (s - 1) as Step)} className="flex items-center gap-2 bg-transparent">
                                <ChevronLeft className="w-4 h-4" />
                                Back
                            </Button>
                        ) : <div />}

                        {step < 4 ? (
                            <Button
                                type="button"
                                size="lg"
                                onClick={() => canProceed() && setStep((s) => (s + 1) as Step)}
                                disabled={!canProceed()}
                                className="bg-accent hover:bg-accent/90 text-white font-bold flex items-center gap-2 ml-auto"
                            >
                                Next Step
                                <ChevronRight className="w-4 h-4" />
                            </Button>
                        ) : (
                            <Button
                                type="submit"
                                size="lg"
                                disabled={!canProceed() || loading}
                                className="bg-accent hover:bg-accent/90 text-white font-bold flex items-center gap-2 ml-auto"
                            >
                                {loading ? (
                                    <>
                                        <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                                        Submitting...
                                    </>
                                ) : (
                                    <>
                                        <CheckCircle className="w-4 h-4" />
                                        Confirm Booking
                                    </>
                                )}
                            </Button>
                        )}
                    </div>
                </div>
            </form>

            <SharedFooter />
            <WhatsAppButton />
        </div>
    )
}
