"use client"

import { useState, useRef } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SharedNav } from "@/components/shared-nav"
import { SharedFooter } from "@/components/shared-footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import {
  AlertCircle, Clock, Printer, RotateCcw, Wrench,
  CheckCircle, Calendar, Gauge, ChevronDown,
} from "lucide-react"

interface ScheduleItem {
  service: string
  interval: string
  mileageInterval: number // km
  priority: "high" | "medium" | "low"
}

const MAKES = ["Hyundai", "Kia", "Toyota Hilux", "Nissan", "Mitsubishi"] as const

const maintenanceSchedules: Record<string, ScheduleItem[]> = {
  Hyundai: [
    { service: "Oil Change", interval: "Every 10,000 km", mileageInterval: 10000, priority: "high" },
    { service: "Air Filter", interval: "Every 20,000 km", mileageInterval: 20000, priority: "medium" },
    { service: "Cabin Filter", interval: "Every 15,000 km", mileageInterval: 15000, priority: "medium" },
    { service: "Spark Plugs", interval: "Every 40,000 km", mileageInterval: 40000, priority: "low" },
    { service: "Brake Inspection", interval: "Every 25,000 km", mileageInterval: 25000, priority: "high" },
    { service: "Hybrid Battery Check", interval: "Every 30,000 km", mileageInterval: 30000, priority: "high" },
    { service: "AC Service", interval: "Every 30,000 km", mileageInterval: 30000, priority: "medium" },
    { service: "Transmission Fluid", interval: "Every 60,000 km", mileageInterval: 60000, priority: "low" },
    { service: "Wheel Alignment", interval: "Every 20,000 km", mileageInterval: 20000, priority: "medium" },
  ],
  Kia: [
    { service: "Oil Change", interval: "Every 10,000 km", mileageInterval: 10000, priority: "high" },
    { service: "Air Filter", interval: "Every 20,000 km", mileageInterval: 20000, priority: "medium" },
    { service: "Cabin Filter", interval: "Every 15,000 km", mileageInterval: 15000, priority: "medium" },
    { service: "Diesel Filter", interval: "Every 25,000 km", mileageInterval: 25000, priority: "high" },
    { service: "Fuel Injection Clean", interval: "Every 50,000 km", mileageInterval: 50000, priority: "medium" },
    { service: "Coolant Flush", interval: "Every 60,000 km", mileageInterval: 60000, priority: "low" },
    { service: "Brake Service", interval: "Every 30,000 km", mileageInterval: 30000, priority: "high" },
  ],
  "Toyota Hilux": [
    { service: "Oil Change", interval: "Every 10,000 km", mileageInterval: 10000, priority: "high" },
    { service: "Air Filter", interval: "Every 25,000 km", mileageInterval: 25000, priority: "medium" },
    { service: "Cabin Filter", interval: "Every 15,000 km", mileageInterval: 15000, priority: "medium" },
    { service: "Brake Service", interval: "Every 30,000 km", mileageInterval: 30000, priority: "high" },
    { service: "Suspension Check", interval: "Every 40,000 km", mileageInterval: 40000, priority: "medium" },
    { service: "4WD Service", interval: "Every 50,000 km", mileageInterval: 50000, priority: "high" },
    { service: "Diff Oil", interval: "Every 40,000 km", mileageInterval: 40000, priority: "medium" },
    { service: "Transfer Case Service", interval: "Every 60,000 km", mileageInterval: 60000, priority: "low" },
  ],
  Nissan: [
    { service: "Oil Change", interval: "Every 10,000 km", mileageInterval: 10000, priority: "high" },
    { service: "Air Filter", interval: "Every 20,000 km", mileageInterval: 20000, priority: "medium" },
    { service: "Spark Plugs", interval: "Every 40,000 km", mileageInterval: 40000, priority: "low" },
    { service: "Transmission Service", interval: "Every 60,000 km", mileageInterval: 60000, priority: "medium" },
    { service: "Brake Fluid", interval: "Every 30,000 km", mileageInterval: 30000, priority: "high" },
    { service: "ECM Diagnostic Scan", interval: "Every 20,000 km", mileageInterval: 20000, priority: "medium" },
  ],
  Mitsubishi: [
    { service: "Oil Change", interval: "Every 10,000 km", mileageInterval: 10000, priority: "high" },
    { service: "Air Filter", interval: "Every 20,000 km", mileageInterval: 20000, priority: "medium" },
    { service: "Hybrid Battery Check", interval: "Every 30,000 km", mileageInterval: 30000, priority: "high" },
    { service: "Cabin Filter", interval: "Every 15,000 km", mileageInterval: 15000, priority: "medium" },
    { service: "Control System Check", interval: "Every 20,000 km", mileageInterval: 20000, priority: "medium" },
    { service: "Coolant Flush", interval: "Every 60,000 km", mileageInterval: 60000, priority: "low" },
  ],
}

const PRIORITY_STYLES = {
  high: "bg-red-100 text-red-800 border-red-200",
  medium: "bg-yellow-100 text-yellow-800 border-yellow-200",
  low: "bg-green-100 text-green-800 border-green-200",
}

const PRIORITY_ICON = {
  high: <AlertCircle className="w-4 h-4 text-red-600" />,
  medium: <Clock className="w-4 h-4 text-yellow-600" />,
  low: <CheckCircle className="w-4 h-4 text-green-600" />,
}

export default function MaintenanceSchedulerPage() {
  const [vehicleMake, setVehicleMake] = useState("")
  const [vehicleYear, setVehicleYear] = useState("")
  const [currentMileage, setCurrentMileage] = useState("")
  const [schedule, setSchedule] = useState<(ScheduleItem & { nextDueMileage: number; isDue: boolean })[] | null>(null)
  const printRef = useRef<HTMLDivElement>(null)

  const handleGenerateSchedule = () => {
    if (!vehicleMake || !vehicleYear || !currentMileage) return
    const mileage = parseInt(currentMileage.replace(/,/g, ""))
    const baseSchedule = maintenanceSchedules[vehicleMake] ?? []

    const withDue = baseSchedule.map((item) => {
      const completedCycles = Math.floor(mileage / item.mileageInterval)
      const nextDueMileage = (completedCycles + 1) * item.mileageInterval
      const isDue = mileage >= completedCycles * item.mileageInterval + item.mileageInterval * 0.85
      return { ...item, nextDueMileage, isDue }
    })
    // Sort: due first, then by nextDueMileage
    withDue.sort((a, b) => {
      if (a.isDue !== b.isDue) return a.isDue ? -1 : 1
      return a.nextDueMileage - b.nextDueMileage
    })
    setSchedule(withDue)
  }

  const handlePrint = () => {
    window.print()
  }

  const currentYear = new Date().getFullYear()

  return (
    <div className="min-h-screen bg-background">
      <SharedNav />

      {/* Hero */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <Wrench className="w-8 h-8 text-accent" />
            <h1 className="text-4xl font-black">Maintenance Scheduler</h1>
          </div>
          <p className="text-xl text-white/80 max-w-2xl">
            Enter your vehicle details to get a personalized, mileage-based maintenance schedule with priority alerts.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {!schedule ? (
            <Card className="p-8 bg-white border-border shadow-sm">
              <h2 className="text-2xl font-black text-primary mb-2">Enter Your Vehicle Details</h2>
              <p className="text-muted-foreground text-sm mb-8">
                We&apos;ll calculate upcoming maintenance based on your current mileage.
              </p>

              <div className="space-y-6 mb-8">
                {/* Make */}
                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">
                    Vehicle Make <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      value={vehicleMake}
                      onChange={(e) => setVehicleMake(e.target.value)}
                      className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent appearance-none bg-background"
                    >
                      <option value="">Select vehicle make...</option>
                      {MAKES.map((m) => <option key={m} value={m}>{m}</option>)}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                  </div>
                </div>

                {/* Year */}
                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">
                    Vehicle Year <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    value={vehicleYear}
                    onChange={(e) => setVehicleYear(e.target.value)}
                    placeholder="e.g., 2021"
                    min="2005"
                    max={currentYear}
                    className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent bg-background"
                  />
                </div>

                {/* Mileage */}
                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">
                    <Gauge className="w-4 h-4 inline mr-1 text-accent" />
                    Current Mileage (km) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    value={currentMileage}
                    onChange={(e) => setCurrentMileage(e.target.value)}
                    placeholder="e.g., 45000"
                    min="0"
                    className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent bg-background"
                  />
                  <p className="text-xs text-muted-foreground mt-1.5">
                    Find this on your dashboard odometer.
                  </p>
                </div>
              </div>

              <Button
                onClick={handleGenerateSchedule}
                size="lg"
                disabled={!vehicleMake || !vehicleYear || !currentMileage}
                className="w-full bg-accent hover:bg-accent/90 text-white font-bold"
              >
                <Wrench className="w-4 h-4 mr-2" />Generate My Schedule
              </Button>
            </Card>
          ) : (
            <div ref={printRef}>
              {/* Schedule Header */}
              <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-black text-primary">
                    {vehicleMake} ({vehicleYear})
                  </h2>
                  <p className="text-muted-foreground text-sm mt-1">
                    <Gauge className="w-3.5 h-3.5 inline mr-1" />
                    Current mileage: <strong>{parseInt(currentMileage).toLocaleString()} km</strong>
                  </p>
                </div>
                <div className="flex gap-3 print:hidden">
                  <Button onClick={handlePrint} variant="outline" className="gap-2">
                    <Printer className="w-4 h-4" />Print Schedule
                  </Button>
                  <Button onClick={() => setSchedule(null)} variant="outline" className="gap-2">
                    <RotateCcw className="w-4 h-4" />Change Vehicle
                  </Button>
                </div>
              </div>

              {/* Due Now Banner */}
              {schedule.some((s) => s.isDue) && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-red-800 text-sm">Service(s) Due Soon</p>
                    <p className="text-red-700 text-xs mt-0.5">
                      Items marked HIGH are approaching or past their service interval. Book an appointment today.
                    </p>
                  </div>
                </div>
              )}

              {/* Schedule Items */}
              <div className="space-y-4">
                {schedule.map((item, idx) => (
                  <Card key={idx} className={`p-6 border ${item.isDue ? "border-red-200 bg-red-50/30" : "border-border bg-white"}`}>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-2">
                        {PRIORITY_ICON[item.priority]}
                        <h3 className="text-base font-bold text-primary">{item.service}</h3>
                        {item.isDue && (
                          <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs font-bold rounded-full border border-red-200">
                            DUE SOON
                          </span>
                        )}
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${PRIORITY_STYLES[item.priority]}`}>
                        {item.priority.toUpperCase()}
                      </span>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3 mb-4">
                      <div className="flex items-center gap-2 p-3 bg-secondary rounded-lg">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <div>
                          <p className="text-xs text-muted-foreground">Interval</p>
                          <p className="text-sm font-semibold text-primary">{item.interval}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 p-3 bg-secondary rounded-lg">
                        <Calendar className="w-4 h-4 text-accent" />
                        <div>
                          <p className="text-xs text-muted-foreground">Next Due At</p>
                          <p className="text-sm font-semibold text-primary">
                            {item.nextDueMileage.toLocaleString()} km
                          </p>
                        </div>
                      </div>
                    </div>

                    <Button
                      asChild
                      size="sm"
                      className="print:hidden w-full bg-accent hover:bg-accent/90 text-white font-semibold"
                    >
                      <Link href={`/booking?service=${encodeURIComponent(item.service)}`}>
                        Book This Service
                      </Link>
                    </Button>
                  </Card>
                ))}
              </div>

              {/* Disclaimer */}
              <div className="mt-8 p-5 bg-blue-50 border border-blue-200 rounded-xl flex gap-3">
                <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-blue-900 text-sm mb-1">Important Notice</p>
                  <p className="text-xs text-blue-800 leading-relaxed">
                    This schedule is based on general manufacturer guidelines for your vehicle make. Actual service intervals may vary depending on driving conditions, climate, and vehicle usage. Always refer to your owner&apos;s manual or consult with our technicians for precise recommendations.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <SharedFooter />
      <WhatsAppButton />
    </div>
  )
}
