"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SharedNav } from "@/components/shared-nav"
import { SharedFooter } from "@/components/shared-footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { ChevronDown } from "lucide-react"
import { useParams } from "next/navigation"

export default function ServiceDetailPage() {
  const params = useParams()
  const serviceId = (params?.id as string) ?? ""
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)

  const serviceDetails: Record<
    string,
    {
      title: string
      description: string
      details: string
      duration: string
      faqs: Array<{ q: string; a: string }>
    }
  > = {
    hybrid: {
      title: "Hybrid Vehicle Services",
      description: "Specialized expertise in hybrid vehicle systems and technology",
      details:
        "Our technicians are trained in the latest hybrid technology, including battery diagnostics, electric motor maintenance, and regenerative braking system repairs. We handle both conventional hybrids and plug-in hybrid electric vehicles (PHEVs).",
      duration: "1-4 hours depending on the service",
      faqs: [
        {
          q: "How often should a hybrid battery be serviced?",
          a: "Hybrid batteries typically require servicing every 60,000-100,000 miles or when performance issues arise.",
        },
        {
          q: "What is the cost of hybrid battery replacement?",
          a: "Costs vary by vehicle model. Contact us for a personalized quote based on your specific vehicle.",
        },
        {
          q: "Can you repair hybrid batteries or must they be replaced?",
          a: "We perform diagnostic testing to determine if repair is possible. In many cases, we can resolve issues without full replacement.",
        },
      ],
    },
    diesel: {
      title: "Diesel Electronic Vehicle Services",
      description: "Expert diesel engine and electronic system repairs",
      details:
        "We specialize in diesel electronic systems including fuel injection, emissions control, turbocharging, and advanced engine management. Our technicians diagnose complex electronic issues in modern diesel vehicles.",
      duration: "2-6 hours depending on complexity",
      faqs: [
        {
          q: "What are common issues with diesel electronic systems?",
          a: "Common issues include glow plug failures, fuel injection problems, and turbo issues. We diagnose using advanced tools.",
        },
        {
          q: "Do you offer fuel injection cleaning?",
          a: "Yes, we provide comprehensive fuel injection system cleaning and diagnostic services.",
        },
        {
          q: "Can diesel vehicles be remapped?",
          a: "Yes, we offer ECU remapping services for diesel vehicles to improve performance and efficiency.",
        },
      ],
    },
    ecm: {
      title: "ECM & Control Board Repair Services",
      description: "Engine control module diagnostics and programming",
      details:
        "Engine Control Modules (ECMs) manage critical engine functions. We repair, reprogram, and replace ECMs with precision diagnostics to ensure optimal vehicle performance.",
      duration: "1-3 hours",
      faqs: [
        {
          q: "What does an ECM do?",
          a: "The ECM controls fuel injection, ignition timing, emissions, and engine performance based on sensor inputs.",
        },
        {
          q: "Can ECMs be repaired or must they be replaced?",
          a: "Many ECM issues can be repaired. We diagnose first to determine the best solution.",
        },
        {
          q: "How long does ECM programming take?",
          a: "Programming typically takes 1-2 hours depending on the vehicle and the complexity of the programming required.",
        },
      ],
    },
    ac: {
      title: "AC Installation & Services",
      description: "Complete vehicle air conditioning solutions",
      details:
        "From installation to maintenance, we provide comprehensive AC services including system diagnostics, refrigerant recharging, compressor repairs, and complete system replacements.",
      duration: "1-3 hours",
      faqs: [
        {
          q: "How often should vehicle AC be serviced?",
          a: "AC systems should be serviced annually or when you notice reduced cooling performance.",
        },
        {
          q: "What is an AC recharge?",
          a: "Refrigerant recharge restores the cooling agent in your AC system, which naturally depletes over time.",
        },
        {
          q: "Can you install aftermarket AC units?",
          a: "Yes, we install quality aftermarket AC systems with proper warranties and installation guarantees.",
        },
      ],
    },
    diagnostics: {
      title: "Car Programming & Diagnostics",
      description: "Full-system diagnostics and error code management",
      details:
        "Our advanced diagnostic equipment can scan your vehicle's entire system, identify error codes, clear fault memories, and reprogram modules for optimal performance.",
      duration: "1-2 hours",
      faqs: [
        {
          q: "What is a full system diagnostic?",
          a: "A full diagnostic scans all vehicle modules to identify any error codes or performance issues.",
        },
        {
          q: "Can you clear error codes?",
          a: "Yes, we clear error codes after diagnosis and repairs. Codes that reappear indicate a need for further investigation.",
        },
        {
          q: "Do you reprogram keys and remotes?",
          a: "Yes, we provide key programming services for most vehicle makes and models.",
        },
      ],
    },
    abs: {
      title: "ABS Testing & Calibration",
      description: "Advanced brake system diagnostics and ABS calibration",
      details:
        "Anti-lock Braking Systems (ABS) require precise calibration. We diagnose ABS faults, test wheel speed sensors, and calibrate systems for optimal safety and performance.",
      duration: "2-3 hours",
      faqs: [
        {
          q: "What is ABS calibration?",
          a: "ABS calibration ensures the system responds correctly to wheel lock conditions, maintaining optimal braking control.",
        },
        {
          q: "Why is my ABS warning light on?",
          a: "ABS warning lights indicate sensor issues, control module faults, or hydraulic problems. We diagnose and fix the root cause.",
        },
        {
          q: "Can ABS systems be repaired?",
          a: "Yes, many ABS issues can be resolved through sensor replacement, fluid service, or module repair.",
        },
      ],
    },
  }

  const service = serviceDetails[serviceId] || serviceDetails.hybrid

  return (
    <div className="min-h-screen bg-background">
      {/* Header Navigation */}
      <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground text-xl font-bold">⚙️</span>
            </div>
            <div className="flex flex-col">
              <h1 className="text-lg font-bold text-primary">Lil Shurface</h1>
              <p className="text-xs text-muted-foreground">Auto Services</p>
            </div>
          </Link>

          <nav className="hidden md:flex gap-8 items-center">
            <Link href="/" className="text-sm font-medium text-foreground hover:text-accent transition">
              Home
            </Link>
            <Link href="/about" className="text-sm font-medium text-foreground hover:text-accent transition">
              About
            </Link>
            <Link href="/services" className="text-sm font-medium text-accent font-bold">
              Services
            </Link>
            <Link href="/contact" className="text-sm font-medium text-foreground hover:text-accent transition">
              Contact
            </Link>
            <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="/booking">Book Service</Link>
            </Button>
          </nav>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="bg-secondary border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 text-sm">
            <Link href="/services" className="text-accent hover:underline">
              Services
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground font-medium">{service.title}</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-primary text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{service.title}</h1>
          <p className="text-xl text-white/90 max-w-2xl">{service.description}</p>
        </div>
      </section>

      {/* Service Details */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="md:col-span-2">
              <Card className="p-8 bg-secondary border-border">
                <h2 className="text-2xl font-bold text-primary mb-6">Service Overview</h2>
                <p className="text-lg text-foreground leading-relaxed mb-6">{service.details}</p>

                <div className="bg-white rounded-lg p-6 border border-border">
                  <h3 className="font-bold text-primary mb-2">Estimated Duration</h3>
                  <p className="text-foreground">{service.duration}</p>
                </div>
              </Card>
            </div>

            <div>
              <Card className="p-6 bg-white sticky top-24 border-border">
                <h3 className="text-xl font-bold text-primary mb-6">Ready to Book?</h3>
                <p className="text-muted-foreground text-sm mb-6">
                  Schedule your {service.title} appointment with our expert technicians
                </p>
                <Button
                  asChild
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold mb-4"
                >
                  <Link href="/booking">Book This Service</Link>
                </Button>

                <div className="border-t border-border pt-6 mt-6">
                  <h4 className="font-bold text-primary mb-4">Contact Us</h4>
                  <div className="space-y-3 text-sm">
                    <div>
                      <p className="text-muted-foreground mb-1">Phone</p>
                      <a href="tel:0257669095" className="text-accent hover:underline">
                        0257669095
                      </a>
                    </div>
                    <div>
                      <p className="text-muted-foreground mb-1">Email</p>
                      <a href="mailto:lovelacejohnbaidoo@gmail.com" className="text-accent hover:underline">
                        Email Us
                      </a>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-12 text-center">Frequently Asked Questions</h2>

          <div className="space-y-4">
            {service.faqs.map((faq, idx) => (
              <Card
                key={idx}
                className="border-border overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
              >
                <div className="p-6 flex items-center justify-between bg-white">
                  <h3 className="font-bold text-foreground">{faq.q}</h3>
                  <ChevronDown
                    className={`w-5 h-5 text-accent transition-transform ${expandedFaq === idx ? "rotate-180" : ""}`}
                  />
                </div>
                {expandedFaq === idx && (
                  <div className="px-6 py-4 bg-background border-t border-border">
                    <p className="text-foreground">{faq.a}</p>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">Need This Service?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Our expert technicians are ready to assist. Book your appointment today.
          </p>
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
            <Link href="/booking">Book Appointment</Link>
          </Button>
        </div>
      </section>

      <SharedFooter />
      <WhatsAppButton />
    </div>
  )
}
