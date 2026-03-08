import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SharedNav } from "@/components/shared-nav"
import { SharedFooter } from "@/components/shared-footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import {
    Zap, Settings, Cpu, Wind, Activity, Car,
    Clock, ChevronRight, CheckCircle, Phone,
} from "lucide-react"

const services = [
    {
        id: "hybrid",
        icon: Zap,
        color: "text-yellow-500",
        bg: "bg-yellow-50",
        title: "Hybrid Vehicle Services",
        description:
            "Comprehensive diagnostics and servicing for all hybrid and plug-in hybrid electric vehicles. Battery health analysis, electric motor maintenance, regenerative braking system repairs, and charging system diagnostics.",
        priceFrom: "$80",
        duration: "1–4 hrs",
        features: ["Hybrid battery diagnostics", "Electric motor inspection", "Regenerative brake service", "HV system safety check", "PHEV charging diagnostics"],
    },
    {
        id: "diesel",
        icon: Settings,
        color: "text-blue-500",
        bg: "bg-blue-50",
        title: "Diesel Electronic Vehicles",
        description:
            "Expert fuel injection, turbocharging, emissions control, and advanced diesel engine management. Modern diesel vehicles require specialized electronic expertise we proudly deliver.",
        priceFrom: "$90",
        duration: "2–6 hrs",
        features: ["Fuel injection cleaning", "Turbo diagnostics", "DPF regeneration", "EGR system service", "AdBlue/SCR system"],
    },
    {
        id: "ecm",
        icon: Cpu,
        color: "text-purple-500",
        bg: "bg-purple-50",
        title: "ECM & Control Board Repair",
        description:
            "Engine Control Module repair, reprogramming, and replacement. We use advanced diagnostic tools to precisely identify ECU issues and restore optimal performance.",
        priceFrom: "$70",
        duration: "1–3 hrs",
        features: ["ECM / ECU diagnostics", "Module reprogramming", "Key & remote coding", "Control board repair", "Software updates"],
    },
    {
        id: "ac",
        icon: Wind,
        color: "text-cyan-500",
        bg: "bg-cyan-50",
        title: "AC Installation & Services",
        description:
            "Complete air conditioning solutions from installation to maintenance. Refrigerant recharging, compressor repairs, evaporator replacement, and full system inspection.",
        priceFrom: "$55",
        duration: "1–3 hrs",
        features: ["AC system diagnostics", "Refrigerant recharge", "Compressor repair/replace", "Evaporator service", "Aftermarket AC installation"],
    },
    {
        id: "diagnostics",
        icon: Activity,
        color: "text-green-500",
        bg: "bg-green-50",
        title: "Car Programming & Diagnostics",
        description:
            "Full OBD-II system scanning across all vehicle modules. Identify error codes, clear fault memories, reprogram modules, and restore optimal vehicle performance.",
        priceFrom: "$45",
        duration: "1–2 hrs",
        features: ["Full OBD-II scan", "Error code analysis", "Module programming", "ADAS calibration", "Immobilizer/key coding"],
    },
    {
        id: "abs",
        icon: Car,
        color: "text-red-500",
        bg: "bg-red-50",
        title: "ABS Testing & Calibration",
        description:
            "Anti-lock braking system diagnostics and precise calibration. Wheel speed sensor testing, hydraulic system inspection, and full ABS module analysis.",
        priceFrom: "$60",
        duration: "2–3 hrs",
        features: ["ABS module diagnostics", "Wheel speed sensor test", "Brake hydraulic service", "Stability control calibration", "Traction system check"],
    },
]

export default function ServicesPage() {
    return (
        <div className="min-h-screen bg-background">
            <SharedNav />

            {/* Hero */}
            <section className="bg-primary text-white py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-4">Expert Services</p>
                        <h1 className="text-5xl md:text-6xl font-black mb-6 leading-tight">
                            What We Do Best
                        </h1>
                        <p className="text-xl text-white/80 max-w-2xl leading-relaxed">
                            From cutting-edge hybrid diagnostics to precision ECM programming, we offer 6 core automotive services
                            delivered by certified technicians with state-of-the-art equipment.
                        </p>
                    </div>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-16 md:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-8">
                        {services.map((svc) => (
                            <Card key={svc.id} className="p-8 border-border hover:shadow-lg transition-all duration-300 group">
                                <div className="flex items-start gap-5 mb-5">
                                    <div className={`w-14 h-14 ${svc.bg} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                                        <svc.icon className={`w-7 h-7 ${svc.color}`} />
                                    </div>
                                    <div className="flex-1">
                                        <h2 className="text-xl font-black text-primary mb-1 group-hover:text-accent transition-colors">
                                            {svc.title}
                                        </h2>
                                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                            <span className="flex items-center gap-1">
                                                <Clock className="w-3 h-3" />{svc.duration}
                                            </span>
                                            <span className="font-bold text-accent text-sm">From {svc.priceFrom}</span>
                                        </div>
                                    </div>
                                </div>

                                <p className="text-muted-foreground text-sm leading-relaxed mb-5">{svc.description}</p>

                                <ul className="space-y-2 mb-6">
                                    {svc.features.map((f) => (
                                        <li key={f} className="flex items-center gap-2 text-sm text-foreground">
                                            <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                                            {f}
                                        </li>
                                    ))}
                                </ul>

                                <div className="flex items-center gap-3">
                                    <Button asChild className="bg-accent hover:bg-accent/90 text-white font-bold flex-1">
                                        <Link href="/booking">Book This Service</Link>
                                    </Button>
                                    <Button asChild variant="outline" size="icon" className="flex-shrink-0 border-border">
                                        <Link href={`/services/${svc.id}`} aria-label={`Learn more about ${svc.title}`}>
                                            <ChevronRight className="w-4 h-4" />
                                        </Link>
                                    </Button>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* General Servicing Banner */}
            <section className="py-14 bg-secondary border-y border-border">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div>
                            <h3 className="text-2xl font-black text-primary mb-2">Need General Servicing?</h3>
                            <p className="text-muted-foreground">Oil changes, tire rotation, fluid flushes, belt replacements & more — we handle all general maintenance too.</p>
                        </div>
                        <div className="flex gap-3 flex-shrink-0">
                            <Button asChild className="bg-accent hover:bg-accent/90 text-white font-bold whitespace-nowrap">
                                <Link href="/booking">Book Service</Link>
                            </Button>
                            <Button asChild variant="outline" className="border-border font-semibold whitespace-nowrap bg-transparent">
                                <a href="tel:+233257669095">
                                    <Phone className="w-4 h-4 mr-2" />Call Us
                                </a>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Service Comparison Link */}
            <section className="py-14 bg-background">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h3 className="text-2xl font-black text-primary mb-3">Not Sure Which Service You Need?</h3>
                    <p className="text-muted-foreground mb-6">Use our service comparison tool to find the best match for your vehicle's symptoms.</p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Button asChild variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-white font-semibold bg-transparent">
                            <Link href="/service-comparison">Compare Services</Link>
                        </Button>
                        <Button asChild variant="outline" size="lg" className="border-border font-semibold bg-transparent">
                            <Link href="/knowledge-base">Knowledge Base</Link>
                        </Button>
                    </div>
                </div>
            </section>

            <SharedFooter />
            <WhatsAppButton />
        </div>
    )
}
