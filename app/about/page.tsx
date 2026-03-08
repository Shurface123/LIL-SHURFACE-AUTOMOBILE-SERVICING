import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SharedNav } from "@/components/shared-nav"
import { SharedFooter } from "@/components/shared-footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import {
    CheckCircle, Users, Award, Clock, Wrench,
    MapPin, Phone, Target, Eye, Heart,
} from "lucide-react"

const team = [
    { name: "Samuel Lil Shurface", role: "Founder & Master Technician", specialty: "Hybrid & EV Systems", years: "10+ years" },
    { name: "Emmanuel Asante", role: "Senior Diesel Technician", specialty: "Diesel Electronic Systems", years: "8+ years" },
    { name: "Abena Mensah", role: "ECM Specialist", specialty: "ECM Programming & Repair", years: "6+ years" },
    { name: "Kweku Boateng", role: "AC & Refrigeration Expert", specialty: "Automotive HVAC Systems", years: "7+ years" },
]

const milestones = [
    { year: "2014", event: "Founded in Tema Community 9 with a team of 2 technicians" },
    { year: "2016", event: "Expanded services to include hybrid vehicle diagnostics" },
    { year: "2018", event: "Opened second location at East Legon Hills" },
    { year: "2020", event: "Acquired advanced OBD-II diagnostic equipment" },
    { year: "2022", event: "Serviced 4,000th vehicle milestone reached" },
    { year: "2024", event: "Launched 24/7 emergency service program" },
]

const values = [
    { icon: Target, title: "Precision", desc: "Every diagnosis is thorough. Every repair is done right the first time." },
    { icon: Heart, title: "Integrity", desc: "Transparent pricing, honest assessments, no unnecessary repairs." },
    { icon: Users, title: "Customer First", desc: "Your satisfaction and safety are our highest priority always." },
    { icon: Wrench, title: "Excellence", desc: "We use only quality parts and industry-best practices." },
]

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-background">
            <SharedNav />

            {/* Hero */}
            <section className="bg-primary text-white py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-4">Our Story</p>
                        <h1 className="text-5xl md:text-6xl font-black mb-6 leading-tight">
                            Ghana's Most Trusted
                            <span className="block text-accent">Auto Service Team</span>
                        </h1>
                        <p className="text-xl text-white/80 leading-relaxed">
                            Since 2014, Lil Shurface Automobile Servicing has been the go-to workshop for hybrid, diesel electronic,
                            ECM, and advanced automotive services across Tema and East Legon, Ghana.
                        </p>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="py-14 bg-accent text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { icon: Clock, value: "10+", label: "Years of Experience" },
                            { icon: Users, value: "5,000+", label: "Vehicles Serviced" },
                            { icon: Award, value: "4.9/5", label: "Customer Rating" },
                            { icon: MapPin, value: "2", label: "Service Locations" },
                        ].map(({ icon: Icon, value, label }) => (
                            <div key={label}>
                                <Icon className="w-7 h-7 mx-auto mb-2 text-white/70" />
                                <p className="text-3xl font-black">{value}</p>
                                <p className="text-sm text-white/80">{label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div>
                            <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">How We Started</p>
                            <h2 className="text-4xl font-black text-primary mb-6">From a Small Workshop to Ghana's Premier Auto Center</h2>
                            <div className="space-y-4 text-muted-foreground leading-relaxed">
                                <p>
                                    Lil Shurface Automobile Servicing was founded in 2014 in Tema Community 9, Ghana, born from a passion for automotive excellence and a gap in the market for truly specialized hybrid and diesel electronic vehicle services.
                                </p>
                                <p>
                                    Our founder, a master technician with over a decade of experience, recognized that modern vehicles — particularly hybrids, PHEVs, and advanced diesel electronics — required a different level of expertise that most local workshops couldn't provide.
                                </p>
                                <p>
                                    Today, we operate from two strategic locations across Greater Accra, with a dedicated team of certified technicians, state-of-the-art diagnostic equipment, and a commitment to 24/7 availability that keeps our clients on the road.
                                </p>
                            </div>
                        </div>

                        {/* Values */}
                        <div className="grid grid-cols-2 gap-4">
                            {values.map(({ icon: Icon, title, desc }) => (
                                <Card key={title} className="p-5 border-border hover:shadow-md transition-shadow group">
                                    <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center mb-3 group-hover:bg-accent transition-colors">
                                        <Icon className="w-5 h-5 text-accent group-hover:text-white transition-colors" />
                                    </div>
                                    <h3 className="font-bold text-primary mb-2">{title}</h3>
                                    <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
                                </Card>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-20 bg-secondary">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-8">
                        <Card className="p-8 border-border bg-white">
                            <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mb-5">
                                <Target className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-2xl font-black text-primary mb-4">Our Mission</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                To deliver world-class automotive repair and maintenance services that exceed client expectations through
                                precision diagnostics, transparent communication, and certified workmanship — keeping vehicles safe,
                                efficient, and on the road.
                            </p>
                        </Card>
                        <Card className="p-8 border-border bg-primary text-white">
                            <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mb-5">
                                <Eye className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-2xl font-black mb-4">Our Vision</h3>
                            <p className="text-white/80 leading-relaxed">
                                To become West Africa's leading center of excellence for advanced automotive services — particularly in
                                hybrid, EV, and diesel electronic systems — setting the benchmark for quality, reliability, and
                                innovation in Ghana's automotive industry.
                            </p>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="py-20 md:py-28">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-14">
                        <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Our Journey</p>
                        <h2 className="text-4xl font-black text-primary mb-4">Company Milestones</h2>
                    </div>
                    <div className="relative">
                        <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-border" />
                        <div className="space-y-8 pl-14">
                            {milestones.map(({ year, event }) => (
                                <div key={year} className="relative">
                                    <div className="absolute -left-9 w-8 h-8 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                                        <CheckCircle className="w-4 h-4 text-white" />
                                    </div>
                                    <div className="inline-block bg-accent text-white text-xs font-bold px-3 py-1 rounded-full mb-2">{year}</div>
                                    <p className="text-foreground font-medium">{event}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="py-20 bg-secondary">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-14">
                        <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Meet the Experts</p>
                        <h2 className="text-4xl font-black text-primary mb-4">Our Leadership Team</h2>
                        <p className="text-muted-foreground max-w-xl mx-auto">Certified technicians with a combined experience of 30+ years</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {team.map((member) => (
                            <Card key={member.name} className="p-6 border-border bg-white text-center hover:shadow-lg transition-shadow">
                                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Users className="w-8 h-8 text-white" />
                                </div>
                                <h3 className="font-bold text-primary text-sm mb-1">{member.name}</h3>
                                <p className="text-accent text-xs font-semibold mb-2">{member.role}</p>
                                <p className="text-muted-foreground text-xs mb-3">{member.specialty}</p>
                                <span className="inline-block bg-secondary text-primary text-xs font-semibold px-3 py-1 rounded-full">
                                    {member.years}
                                </span>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* What we service */}
            <section className="py-20 bg-primary text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Brands We Service</p>
                        <h2 className="text-4xl font-black mb-4">Certified for All Major Brands</h2>
                    </div>
                    <div className="flex flex-wrap justify-center gap-3">
                        {["Hyundai", "Kia", "Toyota Hilux", "Nissan", "Mitsubishi", "Land Rover", "BMW", "Mercedes-Benz", "Honda", "Subaru", "Lexus", "Ford"].map((brand) => (
                            <span key={brand} className="px-4 py-2 bg-white/10 border border-white/20 rounded-full text-sm font-semibold hover:bg-accent hover:border-accent transition-colors">
                                {brand}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Certifications */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Our Credentials</p>
                        <h2 className="text-4xl font-black text-primary mb-4">Certifications & Standards</h2>
                    </div>
                    <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {[
                            "ASE Certified Technicians",
                            "Hybrid Vehicle Specialist Certification",
                            "Diesel Electronic Systems Certification",
                            "OBD-II Advanced Diagnostics Certified",
                            "Automotive AC & HVAC Certification",
                            "ECM / ECU Programming Certified",
                            "ABS & Brake Systems Certification",
                            "Manufacturer-Authorized Service Center",
                        ].map((cert) => (
                            <div key={cert} className="flex items-start gap-3 p-4 bg-secondary rounded-xl border border-border">
                                <Award className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                                <p className="text-sm font-medium text-foreground">{cert}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 bg-accent text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-black mb-4">Ready for Expert Service?</h2>
                    <p className="text-white/80 mb-8 text-lg">Join over 5,000 satisfied clients across Ghana</p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Button asChild size="lg" className="bg-white text-accent hover:bg-white/90 font-bold px-8">
                            <Link href="/booking">Book a Service</Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10 bg-transparent font-semibold px-8">
                            <Link href="/contact">
                                <Phone className="w-4 h-4 mr-2" />Contact Us
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>

            <SharedFooter />
            <WhatsAppButton />
        </div>
    )
}
