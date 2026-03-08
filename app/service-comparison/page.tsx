"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { CheckCircle2, XCircle } from "lucide-react"

export default function ServiceComparisonPage() {
  const [selectedServices, setSelectedServices] = useState<string[]>(["Hybrid Battery Replacement", "AC Servicing"])

  const services = [
    {
      name: "Hybrid Battery Replacement",
      cost: "₦3,500-5,000",
      duration: "2-4 hours",
      brand: "All Hybrids",
      complexity: "High",
      warranty: "12 months",
      includes: ["Diagnosis", "Battery removal", "New battery install", "Testing"],
    },
    {
      name: "AC Servicing",
      cost: "₦800-1,200",
      duration: "1-2 hours",
      brand: "All Vehicles",
      complexity: "Low",
      warranty: "6 months",
      includes: ["Refrigerant recharge", "System check", "Leak detection"],
    },
    {
      name: "ECM Programming",
      cost: "₦2,500-3,500",
      duration: "2-3 hours",
      brand: "All Vehicles",
      complexity: "High",
      warranty: "12 months",
      includes: ["Diagnostics", "Programming", "Testing", "Verification"],
    },
    {
      name: "Full System Diagnostics",
      cost: "₦2,000",
      duration: "1-2 hours",
      brand: "All Vehicles",
      complexity: "Medium",
      warranty: "N/A",
      includes: ["Engine scan", "Error codes", "System review", "Report"],
    },
  ]

  const allFeatures = [
    "Same-day service",
    "Expert diagnostics",
    "Warranty included",
    "Mobile pickup available",
    "Free inspection",
    "Transparent pricing",
    "24/7 emergency support",
    "Quality parts used",
  ]

  const serviceFeatures: Record<string, boolean[]> = {
    "Hybrid Battery Replacement": [true, true, true, true, true, true, true, true],
    "AC Servicing": [true, true, true, false, true, true, true, true],
    "ECM Programming": [true, true, true, true, true, true, true, true],
    "Full System Diagnostics": [true, true, false, true, true, true, true, false],
  }

  const selectedServiceData = services.filter((s) => selectedServices.includes(s.name))

  return (
    <div className="min-h-screen bg-background">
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

          <Button asChild variant="outline">
            <Link href="/">Back Home</Link>
          </Button>
        </div>
      </header>

      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Service Comparison</h1>
          <p className="text-xl text-white/90">Compare our services side by side to find the perfect fit</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-primary mb-6">Select Services to Compare</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {services.map((service) => (
                <label key={service.name} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedServices.includes(service.name)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedServices([...selectedServices, service.name])
                      } else {
                        setSelectedServices(selectedServices.filter((s) => s !== service.name))
                      }
                    }}
                    className="w-4 h-4 accent-accent"
                  />
                  <span className="font-medium text-primary">{service.name}</span>
                </label>
              ))}
            </div>
          </div>

          {selectedServiceData.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-border">
                    <th className="text-left py-4 px-6 font-bold text-primary">Feature</th>
                    {selectedServiceData.map((service) => (
                      <th key={service.name} className="text-left py-4 px-6 font-bold text-primary">
                        {service.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border bg-secondary">
                    <td className="py-4 px-6 font-semibold text-primary">Cost</td>
                    {selectedServiceData.map((service) => (
                      <td key={service.name} className="py-4 px-6 text-accent font-bold">
                        {service.cost}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-border">
                    <td className="py-4 px-6 font-semibold text-primary">Duration</td>
                    {selectedServiceData.map((service) => (
                      <td key={service.name} className="py-4 px-6">
                        {service.duration}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-border bg-secondary">
                    <td className="py-4 px-6 font-semibold text-primary">Vehicle Type</td>
                    {selectedServiceData.map((service) => (
                      <td key={service.name} className="py-4 px-6">
                        {service.brand}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-border">
                    <td className="py-4 px-6 font-semibold text-primary">Complexity</td>
                    {selectedServiceData.map((service) => (
                      <td key={service.name} className="py-4 px-6">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            service.complexity === "High"
                              ? "bg-red-100 text-red-800"
                              : service.complexity === "Medium"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-green-100 text-green-800"
                          }`}
                        >
                          {service.complexity}
                        </span>
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-border bg-secondary">
                    <td className="py-4 px-6 font-semibold text-primary">Warranty</td>
                    {selectedServiceData.map((service) => (
                      <td key={service.name} className="py-4 px-6">
                        {service.warranty}
                      </td>
                    ))}
                  </tr>

                  {/* Features */}
                  {allFeatures.map((feature) => (
                    <tr key={feature} className="border-b border-border">
                      <td className="py-4 px-6 font-medium text-primary">{feature}</td>
                      {selectedServiceData.map((service) => {
                        const featureIndex = allFeatures.indexOf(feature)
                        const hasFeature = serviceFeatures[service.name]?.[featureIndex] || false
                        return (
                          <td key={service.name} className="py-4 px-6">
                            {hasFeature ? (
                              <CheckCircle2 className="w-6 h-6 text-green-600" />
                            ) : (
                              <XCircle className="w-6 h-6 text-gray-300" />
                            )}
                          </td>
                        )
                      })}
                    </tr>
                  ))}

                  {/* CTA Row */}
                  <tr className="border-t-2 border-border bg-secondary">
                    <td className="py-6 px-6"></td>
                    {selectedServiceData.map((service) => (
                      <td key={service.name} className="py-6 px-6">
                        <Button
                          asChild
                          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
                        >
                          <Link href={`/booking?service=${encodeURIComponent(service.name)}`}>Book Now</Link>
                        </Button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          ) : (
            <Card className="p-12 bg-white border-border text-center">
              <p className="text-lg text-muted-foreground mb-6">
                Select services above to compare features and pricing
              </p>
              <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                <Link href="/services">Browse All Services</Link>
              </Button>
            </Card>
          )}
        </div>
      </section>

      <footer className="bg-primary text-primary-foreground py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-white/80">
          <p>&copy; 2026 Lil Shurface Automobile Servicing. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
