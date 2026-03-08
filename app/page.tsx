import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SharedNav } from "@/components/shared-nav"
import { SharedFooter } from "@/components/shared-footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import {
    Zap,
    Settings,
    Cpu,
    Wind,
    Activity,
    Car,
    CheckCircle,
    Clock,
    MapPin,
    Phone,
    Star,
    Award,
    Users,
    Wrench,
    ChevronRight,
    Shield,
    ThumbsUp,
} from "lucide-react"

const services = [
    {
        id: "hybrid",
        icon: Zap,
        title: "Hybrid Vehicle Services",
        description: "Specialized diagnostics, battery management, and full servicing for all hybrid and PHEV vehicles.",
        priceFrom: "$80",
        duration: "1–4 hrs",
        color: "text-yellow-500",
        bg: "bg-yellow-50",
    },
    {
        id: "diesel",
        icon: Settings,
        title: "Diesel Electronic Vehicles",
        description: "Expert diesel engine, fuel injection, turbo, and advanced emissions control repairs.",
        priceFrom: "$90",
        duration: "2–6 hrs",
        color: "text-blue-500",
        bg: "bg-blue-50",
    },
    {
        id: "ecm",
        icon: Cpu,
        title: "ECM & Control Board",
        description: "Engine Control Module repair, reprogramming, and replacement with precision diagnostics.",
        priceFrom: "$70",
        duration: "1–3 hrs",
        color: "text-purple-500",
        bg: "bg-purple-50",
    },
    {
        id: "ac",
        icon: Wind,
        title: "AC Installation & Services",
        description: "Full AC system diagnostics, refrigerant recharging, compressor repairs, and installations.",
        priceFrom: "$55",
        duration: "1–3 hrs",
        color: "text-cyan-500",
        bg: "bg-cyan-50",
    },
    {
        id: "diagnostics",
        icon: Activity,
        title: "Car Programming & Diagnostics",
        description: "Full-system OBD scanning, error code analysis, module programming, and key coding.",
        priceFrom: "$45",
        duration: "1–2 hrs",
        color: "text-green-500",
        bg: "bg-green-50",
    },
    {
        id: "abs",
        icon: Car,
        title: "ABS Testing & Calibration",
        description: "Anti-lock braking system diagnostics, wheel speed sensor testing, and precise calibration.",
        priceFrom: "$60",
        duration: "2–3 hrs",
        color: "text-red-500",
        bg: "bg-red-50",
    },
]

const stats = [
    { label: "Vehicles Serviced", value: "5,000+", icon: Car },
    { label: "Years Experience", value: "10+", icon: Award },
    { label: "Happy Clients", value: "4,200+", icon: Users },
    { label: "Service Rating", value: "4.9 / 5", icon: Star },
]

const testimonials = [
    {
        name: "Kwame Asante",
        vehicle: "2020 Hyundai Elantra",
        rating: 5,
        text: "Incredible service! My hybrid battery issue was diagnosed and fixed within hours. The team is highly professional and knowledgeable. Highly recommend.",
    },
    {
        name: "Ama Owusu",
        vehicle: "2019 Toyota Hilux",
        rating: 5,
        text: "Had my AC completely overhauled. The pricing was fair, service was fast, and the team walked me through everything they did. Best auto shop in Tema.",
    },
    {
        name: "Kofi Mensah",
        vehicle: "2021 Mitsubishi Outlander",
        rating: 5,
        text: "ECM repair done perfectly. I was worried about the complexity but they handled it with ease. The diagnostic scan was thorough and the repair was spot-on.",
    },
]

const brands = ["Hyundai", "Kia", "Toyota", "Nissan", "Mitsubishi", "Land Rover", "BMW", "Mercedes"]

export default function HomePage() {
    return (
        <div className="min-h-screen bg-background">
            <SharedNav />

            {/* Hero Section */}
            <section className="relative bg-primary text-white overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary/80" />
                <div
                    className="absolute inset-0 opacity-5"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}
                />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 bg-accent/20 border border-accent/30 rounded-full px-4 py-2 text-sm text-accent mb-6">
                            <Clock className="w-4 h-4" />
                            Open 24/7 — Emergency Services Available
                        </div>
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight">
                            Expert Auto Service
                            <span className="block text-accent">You Can Trust</span>
                        </h1>
                        <p className="text-xl text-white/80 mb-8 leading-relaxed max-w-2xl">
                            Ghana's premier automotive workshop specializing in hybrid vehicles, diesel electronics, ECM repair, and
                            general servicing. Serving Tema &amp; East Legon with world-class expertise.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Button
                                asChild
                                size="lg"
                                className="bg-accent hover:bg-accent/90 text-white font-bold px-8 py-4 text-base shadow-xl"
                            >
                                <Link href="/booking">Book a Service</Link>
                            </Button>
                            <Button
                                asChild
                                size="lg"
                                variant="outline"
                                className="border-white/30 text-white hover:bg-white/10 bg-transparent font-semibold px-8 py-4 text-base"
                            >
                                <Link href="/services">Explore Services</Link>
                            </Button>
                        </div>
                        <div className="flex flex-wrap gap-6 mt-10">
                            {[
                                { icon: Shield, text: "Certified Technicians" },
                                { icon: Clock, text: "24/7 Availability" },
                                { icon: ThumbsUp, text: "Satisfaction Guaranteed" },
                            ].map(({ icon: Icon, text }) => (
                                <div key={text} className="flex items-center gap-2 text-white/70 text-sm">
                                    <Icon className="w-4 h-4 text-accent" />
                                    {text}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Strip */}
            <section className="bg-accent text-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map(({ label, value, icon: Icon }) => (
                            <div key={label} className="text-center">
                                <Icon className="w-8 h-8 mx-auto mb-2 text-white/70" />
                                <p className="text-3xl font-black">{value}</p>
                                <p className="text-sm text-white/80 font-medium">{label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-20 md:py-28 bg-background">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-14">
                        <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">What We Do</p>
                        <h2 className="text-4xl md:text-5xl font-black text-primary mb-4">Our Core Services</h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            From hybrid battery diagnostics to ECM reprogramming, we handle it all with precision and care.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {services.map((service) => (
                            <Card
                                key={service.id}
                                className="p-6 border-border hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-pointer"
                            >
                                <div className={`w-12 h-12 ${service.bg} rounded-xl flex items-center justify-center mb-4`}>
                                    <service.icon className={`w-6 h-6 ${service.color}`} />
                                </div>
                                <h3 className="text-lg font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                                    {service.title}
                                </h3>
                                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{service.description}</p>
                                <div className="flex items-center justify-between mb-4">
                                    <div>
                                        <p className="text-xs text-muted-foreground">Starting from</p>
                                        <p className="font-bold text-accent text-lg">{service.priceFrom}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs text-muted-foreground">Duration</p>
                                        <p className="font-semibold text-primary text-sm">{service.duration}</p>
                                    </div>
                                </div>
                                <Link
                                    href={`/services/${service.id}`}
                                    className="flex items-center gap-1 text-accent text-sm font-semibold hover:gap-2 transition-all"
                                >
                                    Learn more <ChevronRight className="w-4 h-4" />
                                </Link>
                            </Card>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Button asChild variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-white font-semibold">
                            <Link href="/services">View All Services</Link>
                        </Button>
                    </div>
                </div>
            </section>

            {/* Brands We Service */}
            <section className="py-14 bg-secondary border-y border-border">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <p className="text-center text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-8">
                        Brands We Service
                    </p>
                    <div className="flex flex-wrap justify-center gap-4 md:gap-6">
                        {brands.map((brand) => (
                            <span
                                key={brand}
                                className="px-5 py-2.5 bg-white border border-border rounded-full text-sm font-semibold text-primary hover:border-accent hover:text-accent transition-colors"
                            >
                                {brand}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-20 md:py-28 bg-primary text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div>
                            <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Why Lil Shurface?</p>
                            <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
                                Where Precision Meets Reliability
                            </h2>
                            <p className="text-white/70 text-lg leading-relaxed mb-8">
                                With over 10 years of automotive expertise, certified technicians, and state-of-the-art diagnostic
                                equipment, we deliver results that keep you on the road safely.
                            </p>
                            <ul className="space-y-4">
                                {[
                                    "Certified hybrid & EV technicians",
                                    "Advanced OBD-II diagnostic equipment",
                                    "Genuine OEM & quality aftermarket parts",
                                    "Transparent pricing — no hidden fees",
                                    "Same-day service for most repairs",
                                    "Free post-service vehicle inspection",
                                ].map((point) => (
                                    <li key={point} className="flex items-center gap-3 text-white/80">
                                        <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                                        {point}
                                    </li>
                                ))}
                            </ul>
                            <div className="flex flex-wrap gap-4 mt-8">
                                <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-white font-bold">
                                    <Link href="/booking">Book Now</Link>
                                </Button>
                                <Button asChild size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 bg-transparent">
                                    <Link href="/about">Our Story</Link>
                                </Button>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { icon: Award, label: "Certified Workshop", sub: "Industry-standard certification" },
                                { icon: Clock, label: "24/7 Service", sub: "Always here when you need us" },
                                { icon: Shield, label: "Parts Warranty", sub: "All parts come with warranty" },
                                { icon: Wrench, label: "Expert Team", sub: "10+ senior technicians" },
                            ].map(({ icon: Icon, label, sub }) => (
                                <div key={label} className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-colors">
                                    <Icon className="w-8 h-8 text-accent mb-3" />
                                    <p className="font-bold text-white">{label}</p>
                                    <p className="text-sm text-white/60 mt-1">{sub}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-20 md:py-28 bg-secondary">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-14">
                        <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Client Reviews</p>
                        <h2 className="text-4xl md:text-5xl font-black text-primary mb-4">What Our Clients Say</h2>
                        <p className="text-muted-foreground text-lg">Trusted by thousands of vehicle owners across Ghana</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {testimonials.map((t) => (
                            <Card key={t.name} className="p-6 bg-white border-border hover:shadow-md transition-shadow">
                                <div className="flex items-center gap-1 mb-4">
                                    {[...Array(t.rating)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                    ))}
                                </div>
                                <p className="text-foreground text-sm leading-relaxed mb-6 italic">&ldquo;{t.text}&rdquo;</p>
                                <div className="border-t border-border pt-4">
                                    <p className="font-bold text-primary">{t.name}</p>
                                    <p className="text-xs text-muted-foreground">{t.vehicle}</p>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Locations */}
            <section className="py-20 md:py-24 bg-background">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-14">
                        <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Find Us</p>
                        <h2 className="text-4xl font-black text-primary mb-4">Our Locations</h2>
                    </div>
                    <div className="grid md:grid-cols-2 gap-8">
                        {[
                            {
                                name: "Tema Community 9",
                                address: "Tema Community 9, Greater Accra, Ghana",
                                hours: "Open 24/7",
                                phone: "+233 257 669 095",
                            },
                            {
                                name: "East Legon Hills",
                                address: "East Legon Hills, Accra, Ghana",
                                hours: "Open 24/7",
                                phone: "+233 502 371 207",
                            },
                        ].map((loc) => (
                            <Card key={loc.name} className="p-8 border-border hover:shadow-lg transition-shadow">
                                <div className="flex items-start gap-4 mb-6">
                                    <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                                        <MapPin className="w-6 h-6 text-accent" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-primary">{loc.name}</h3>
                                        <p className="text-muted-foreground text-sm mt-1">{loc.address}</p>
                                    </div>
                                </div>
                                <div className="space-y-3 text-sm">
                                    <div className="flex items-center gap-3 text-muted-foreground">
                                        <Clock className="w-4 h-4 text-accent" />
                                        <span>{loc.hours}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Phone className="w-4 h-4 text-accent" />
                                        <a href={`tel:${loc.phone.replace(/\s/g, "")}`} className="text-accent hover:underline font-medium">
                                            {loc.phone}
                                        </a>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Banner */}
            <section className="py-20 bg-accent text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl md:text-5xl font-black mb-6">Ready to Get Your Car Fixed?</h2>
                    <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
                        Book your service appointment online or call us now. We're available 24/7.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Button asChild size="lg" className="bg-white text-accent hover:bg-white/90 font-bold px-8">
                            <Link href="/booking">Book a Service</Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10 bg-transparent font-semibold px-8">
                            <a href="tel:+233257669095">
                                <Phone className="w-4 h-4 mr-2" />
                                Call Now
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
