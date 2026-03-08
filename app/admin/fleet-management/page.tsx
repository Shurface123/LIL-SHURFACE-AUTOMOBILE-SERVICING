"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Truck, Plus, Edit2, Trash2 } from "lucide-react"

export default function FleetManagementPage() {
  const [fleets] = useState([
    {
      id: 1,
      company: "Ghana Transport Ltd",
      vehicles: 12,
      status: "Active",
      totalSpent: "₦18,500",
      nextService: "2025-02-15",
      contact: "0257669095",
    },
    {
      id: 2,
      company: "FastFood Delivery Corp",
      vehicles: 8,
      status: "Active",
      totalSpent: "₦12,300",
      nextService: "2025-02-08",
      contact: "0502371207",
    },
    {
      id: 3,
      company: "Express Logistics",
      vehicles: 15,
      status: "Active",
      totalSpent: "₦24,800",
      nextService: "2025-02-22",
      contact: "0257669095",
    },
  ])

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-primary">Fleet Management</h1>
          <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href="#add-fleet">
              <Plus className="w-4 h-4 mr-2" />
              Add Fleet Account
            </Link>
          </Button>
        </div>
      </header>

      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 bg-white">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Fleet Accounts</p>
                  <p className="text-3xl font-bold text-primary">3</p>
                </div>
                <Truck className="w-8 h-8 text-accent" />
              </div>
            </Card>
            <Card className="p-6 bg-white">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Vehicles Managed</p>
                <p className="text-3xl font-bold text-primary">35</p>
              </div>
            </Card>
            <Card className="p-6 bg-white">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Fleet Revenue</p>
                <p className="text-3xl font-bold text-primary">₦55,600</p>
              </div>
            </Card>
          </div>

          {/* Fleet Accounts */}
          <div className="space-y-6">
            {fleets.map((fleet) => (
              <Card key={fleet.id} className="p-6 bg-white border-border">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-primary">{fleet.company}</h3>
                    <p className="text-sm text-muted-foreground">{fleet.vehicles} vehicles under management</p>
                  </div>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                    {fleet.status}
                  </span>
                </div>

                <div className="grid md:grid-cols-4 gap-4 mb-6 pb-6 border-b border-border">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Total Spent</p>
                    <p className="font-bold text-primary">{fleet.totalSpent}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Next Service</p>
                    <p className="font-bold text-primary">{fleet.nextService}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Contact Person</p>
                    <p className="font-bold text-primary">{fleet.contact}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Avg Vehicle Age</p>
                    <p className="font-bold text-primary">4.2 years</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button asChild variant="outline" size="sm">
                    <Link href={`#view-${fleet.id}`}>View Vehicles</Link>
                  </Button>
                  <Button asChild variant="outline" size="sm">
                    <Link href={`#edit-${fleet.id}`}>
                      <Edit2 className="w-4 h-4 mr-2" />
                      Edit Account
                    </Link>
                  </Button>
                  <Button variant="outline" size="sm" className="text-red-600 hover:bg-red-50 bg-transparent">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
