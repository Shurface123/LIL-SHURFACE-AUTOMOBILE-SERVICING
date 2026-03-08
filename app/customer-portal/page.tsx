"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SharedNav } from "@/components/shared-nav"
import { SharedFooter } from "@/components/shared-footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Award, BookOpen, Clock, AlertCircle, User, CheckCircle as CheckIcon } from "lucide-react"

export default function CustomerPortalPage() {
  const [customer] = useState({
    name: "John Doe",
    phone: "0257669095",
    email: "john@example.com",
    loyaltyPoints: 850,
    memberSince: "2023",
    totalServices: 8,
  })

  const serviceHistory = [
    {
      id: 1,
      date: "2024-01-15",
      service: "Hybrid Battery Replacement",
      vehicle: "2019 Hyundai Elantra",
      status: "Completed",
      cost: "$85",
      nextDue: "2025-01-15",
    },
    {
      id: 2,
      date: "2024-03-22",
      service: "AC Servicing",
      vehicle: "2019 Hyundai Elantra",
      status: "Completed",
      cost: "$55",
      nextDue: "2024-09-22",
    },
    {
      id: 3,
      date: "2024-11-10",
      service: "Full Diagnostics",
      vehicle: "2019 Hyundai Elantra",
      status: "Completed",
      cost: "$45",
      nextDue: "2025-11-10",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <SharedNav />

      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Your Service Portal</h1>
          <p className="text-xl text-white/90">Track your vehicle history and loyalty rewards</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Customer Info & Loyalty */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 bg-white">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                  <User className="w-8 h-8 text-white" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Member Since</p>
                  <p className="text-2xl font-bold text-primary">{customer.memberSince}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-white">
              <div className="flex items-start gap-4">
                <Award className="w-12 h-12 text-accent flex-shrink-0" />
                <div>
                  <p className="text-sm text-muted-foreground">Loyalty Points</p>
                  <p className="text-2xl font-bold text-primary">{customer.loyaltyPoints}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-white">
              <div className="flex items-start gap-4">
                <Clock className="w-12 h-12 text-accent flex-shrink-0" />
                <div>
                  <p className="text-sm text-muted-foreground">Total Services</p>
                  <p className="text-2xl font-bold text-primary">{customer.totalServices}</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Service History */}
          <Card className="p-8 bg-white border-border">
            <h2 className="text-2xl font-bold text-primary mb-6 flex items-center gap-2">
              <BookOpen className="w-6 h-6" />
              Service History
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-semibold text-primary">Date</th>
                    <th className="text-left py-3 px-4 font-semibold text-primary">Service</th>
                    <th className="text-left py-3 px-4 font-semibold text-primary">Vehicle</th>
                    <th className="text-left py-3 px-4 font-semibold text-primary">Status</th>
                    <th className="text-left py-3 px-4 font-semibold text-primary">Cost</th>
                    <th className="text-left py-3 px-4 font-semibold text-primary">Next Due</th>
                  </tr>
                </thead>
                <tbody>
                  {serviceHistory.map((record) => (
                    <tr key={record.id} className="border-b border-border hover:bg-secondary transition">
                      <td className="py-3 px-4">{record.date}</td>
                      <td className="py-3 px-4 font-medium text-primary">{record.service}</td>
                      <td className="py-3 px-4">{record.vehicle}</td>
                      <td className="py-3 px-4">
                        <span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                          {record.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">{record.cost}</td>
                      <td className="py-3 px-4 text-accent font-medium">{record.nextDue}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-blue-900">Service Reminders</p>
                <p className="text-sm text-blue-800">AC servicing due on 2024-09-22 for your 2019 Hyundai Elantra</p>
              </div>
            </div>
          </Card>

          {/* Loyalty Program */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-primary mb-6">Loyalty Program Benefits</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { points: 100, benefit: "5% Discount on Next Service" },
                { points: 250, benefit: "Free AC Recharge" },
                { points: 500, benefit: "Free Oil Change Service" },
                { points: 1000, benefit: "Free Full System Diagnostic" },
                { points: 1500, benefit: "Free Major Repair (up to $350)" },
                { points: 2000, benefit: "Free Hybrid Battery Diagnostics" },
              ].map((tier, idx) => (
                <Card
                  key={idx}
                  className={`p-6 ${customer.loyaltyPoints >= tier.points ? "bg-accent/10 border-accent" : "bg-white"}`}
                >
                  <p className="text-sm text-muted-foreground mb-2">{tier.points} Points</p>
                  <p className="font-bold text-primary">{tier.benefit}</p>
                  {customer.loyaltyPoints >= tier.points && (
                    <p className="text-xs text-accent font-semibold mt-2 flex items-center gap-1"><CheckIcon className="w-3.5 h-3.5" />Unlocked</p>
                  )}
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SharedFooter />
      <WhatsAppButton />
    </div>
  )
}
