import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SharedNav } from "@/components/shared-nav"
import { SharedFooter } from "@/components/shared-footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import {
    CheckCircle, X, Zap, Settings, Cpu, Wind, Activity, Car, Phone, Star,
} from "lucide-react"

const pricingTiers = [
    {
        name: "Basic",
        tagline: "Essential diagnostics & maintenance",
        price: 45,
        color: "border-border",
        headerBg: "bg-secondary",
        headerText: "text-primary",
        popular: false,
        services: [
            { label: "Full OBD-II System Scan", included: true },
            { label: "Error Code Reading & Report", included: true },
            { label: "Visual Engine Inspection", included: true },
            { label: "Fluid Level Check", included: true },
            { label: "Battery Voltage Test", included: true },
            { label: "Repair Recommendations", included: true },
            { label: "Module Reprogramming", included: false },
            { label: "Priority Scheduling", included: false },
            { label: "Post-Repair Follow-Up", included: false },
            { label: "Extended Warranty on Parts", included: false },
        ],
    },
    {
        name: "Standard",
        tagline: "Comprehensive service & repair",
        price: 120,
        color: "border-accent",
        headerBg: "bg-accent",
        headerText: "text-white",
        popular: true,
        services: [
            { label: "Full OBD-II System Scan", included: true },
            { label: "Error Code Reading & Report", included: true },
            { label: "Visual Engine Inspection", included: true },
            { label: "Fluid Level Check & Top-Up", included: true },
            { label: "Battery Voltage Test", included: true },
            { label: "Repair Recommendations", included: true },
            { label: "Module Reprogramming", included: true },
            { label: "Priority Scheduling", included: true },
            { label: "Post-Repair Follow-Up", included: false },
            { label: "Extended Warranty on Parts", included: false },
        ],
    },
    {
        name: "Premium",
        tagline: "Complete peace-of-mind package",
        price: 220,
        color: "border-primary",
        headerBg: "bg-primary",
        headerText: "text-white",
        popular: false,
        services: [
            { label: "Full OBD-II System Scan", included: true },
            { label: "Error Code Reading & Report", included: true },
            { label: "Visual Engine Inspection", included: true },
            { label: "Fluid Level Check & Top-Up", included: true },
            { label: "Battery Voltage Test", included: true },
            { label: "Repair Recommendations", included: true },
            { label: "Module Reprogramming", included: true },
            { label: "Priority Scheduling", included: true },
            { label: "Post-Repair Follow-Up (30 days)", included: true },
            { label: "Extended Warranty on Parts (90 days)", included: true },
        ],
    },
]

const serviceRates = [
    { icon: Activity, service: "Full Diagnostics & Scan", from: 45, to: 80, duration: "1–2 hrs" },
    { icon: Zap, service: "Hybrid Vehicle Services", from: 80, to: 350, duration: "1–4 hrs" },
    { icon: Settings, service: "Diesel Electronic Services", from: 90, to: 400, duration: "2–6 hrs" },
    { icon: Cpu, service: "ECM & Control Board Repair", from: 70, to: 280, duration: "1–3 hrs" },
    { icon: Wind, service: "AC Installation & Services", from: 55, to: 200, duration: "1–3 hrs" },
    { icon: Car, service: "ABS Testing & Calibration", from: 60, to: 180, duration: "2–3 hrs" },
]

const faqs = [
    { q: "Do you offer free diagnostics?", a: "We offer a complimentary visual inspection with any booked service. A full OBD-II diagnostic scan starts at $45 when booked standalone." },
    { q: "Are there hidden fees?", a: "Never. We provide a detailed quote before any work begins. You only pay what was agreed." },
    { q: "Do parts come with a warranty?", a: "Yes. All OEM and quality aftermarket parts installed by our team carry a minimum 30-day warranty (90 days on Premium packages)." },
    { q: "Can I get a quote before booking?", a: "Absolutely. Call us or use the Contact page and we'll provide a free estimate based on your vehicle and issue description." },
    { q: "Do you accept card payments?", a: "Yes, we accept all major debit/credit cards, mobile money (MTN, Vodafone Cash), and cash." },
]

export default function PricingPage() {
    return (
        <div className="min-h-screen bg-background">
            <SharedNav />

            {/* Hero */}
            <section className="bg-primary text-white py-20 md:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Transparent Pricing</p>
                    <h1 className="text-5xl md:text-6xl font-black mb-5">No Surprises. Just Quality.</h1>
                    <p className="text-xl text-white/80 max-w-2xl mx-auto">
                        Clear, honest pricing in USD. Get a personalized quote before any work begins — always.
                    </p>
                </div>
            </section>

            {/* Service Packages */}
            <section className="py-16 md:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-14">
                        <h2 className="text-4xl font-black text-primary mb-3">Service Packages</h2>
                        <p className="text-muted-foreground text-lg">Choose the package that fits your needs best</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 items-start">
                        {pricingTiers.map((tier) => (
                            <Card key={tier.name} className={`border-2 overflow-hidden transition-shadow hover:shadow-xl ${tier.color} ${tier.popular ? "ring-2 ring-accent ring-offset-2" : ""}`}>
                                {tier.popular && (
                                    <div className="bg-accent text-white text-center text-xs font-bold py-1.5 tracking-widest uppercase flex items-center justify-center gap-1">
                                        <Star className="w-3 h-3 fill-white" />Most Popular
                                    </div>
                                )}
                                <div className={`${tier.headerBg} p-6 text-center`}>
                                    <h3 className={`text-2xl font-black mb-1 ${tier.headerText}`}>{tier.name}</h3>
                                    <p className={`text-sm mb-4 ${tier.popular ? "text-white/80" : "text-muted-foreground"}`}>{tier.tagline}</p>
                                    <div className={`${tier.headerText}`}>
                                        <span className="text-sm font-semibold">Starting at</span>
                                        <div className="text-5xl font-black leading-tight">${tier.price}</div>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <ul className="space-y-3 mb-6">
                                        {tier.services.map(({ label, included }) => (
                                            <li key={label} className="flex items-center gap-3 text-sm">
                                                {included ? (
                                                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                                                ) : (
                                                    <X className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                                                )}
                                                <span className={included ? "text-foreground" : "text-muted-foreground line-through"}>{label}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <Button asChild className={`w-full font-bold ${tier.popular ? "bg-accent hover:bg-accent/90 text-white" : "bg-primary hover:bg-primary/90 text-white"}`}>
                                        <Link href="/booking">Book This Package</Link>
                                    </Button>
                                </div>
                            </Card>
                        ))}
                    </div>

                    <p className="text-center text-sm text-muted-foreground mt-8">
                        * Final price depends on vehicle model, parts required, and service complexity. Free quote provided before work begins.
                    </p>
                </div>
            </section>

            {/* Individual Service Rates */}
            <section className="py-16 bg-secondary">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-black text-primary mb-3">Individual Service Rates</h2>
                        <p className="text-muted-foreground">Estimated price ranges — exact quotes given after vehicle assessment</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {serviceRates.map(({ icon: Icon, service, from, to, duration }) => (
                            <Card key={service} className="p-5 bg-white border-border hover:shadow-md transition-shadow">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <Icon className="w-5 h-5 text-accent" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="font-bold text-primary text-sm leading-tight">{service}</p>
                                        <div className="flex items-center justify-between mt-1">
                                            <span className="text-xs text-muted-foreground">{duration}</span>
                                            <span className="font-bold text-accent text-sm">${from} – ${to}</span>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Value Propositions */}
            <section className="py-16 bg-primary text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-black mb-3">Why Our Pricing Is Fair</h2>
                        <p className="text-white/70 text-lg">We believe in earning your trust, not just your money</p>
                    </div>
                    <div className="grid md:grid-cols-4 gap-6">
                        {[
                            { icon: CheckCircle, title: "Free Pre-Work Quote", desc: "Exact cost agreed before any repair starts" },
                            { icon: CheckCircle, title: "No Hidden Markup", desc: "Parts priced at cost + transparent labor rates" },
                            { icon: CheckCircle, title: "Genuine Parts", desc: "OEM and quality aftermarket with receipts" },
                            { icon: CheckCircle, title: "Satisfaction Guarantee", desc: "We fix it right or we fix it free" },
                        ].map(({ icon: Icon, title, desc }) => (
                            <div key={title} className="bg-white/5 border border-white/10 rounded-xl p-6 text-center">
                                <Icon className="w-8 h-8 text-accent mx-auto mb-3" />
                                <p className="font-bold text-white mb-2">{title}</p>
                                <p className="text-white/60 text-sm">{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing FAQs */}
            <section className="py-16">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-black text-primary mb-10 text-center">Pricing Questions</h2>
                    <div className="space-y-4">
                        {faqs.map(({ q, a }) => (
                            <Card key={q} className="p-6 border-border">
                                <h3 className="font-bold text-primary mb-2">{q}</h3>
                                <p className="text-muted-foreground text-sm leading-relaxed">{a}</p>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 bg-accent text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-black mb-5">Get Your Free Quote Today</h2>
                    <p className="text-white/80 mb-8 text-lg">Call us or book online — we'll provide an accurate estimate before any work begins.</p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Button asChild size="lg" className="bg-white text-accent hover:bg-white/90 font-bold px-8">
                            <Link href="/booking">Book a Service</Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10 bg-transparent font-semibold px-8">
                            <a href="tel:+233257669095">
                                <Phone className="w-4 h-4 mr-2" />Call for Quote
                            </a>
                        </Button>
                    </div>
                </div>
            </section>

            <SharedFooter />
            <WhatsAppButton />
        </div>
    )
}
