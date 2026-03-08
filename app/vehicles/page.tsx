"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SharedNav } from "@/components/shared-nav"
import { SharedFooter } from "@/components/shared-footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Search, Filter, Star } from "lucide-react"
import Image from "next/image"

export default function VehicleShowcasePage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedBrand, setSelectedBrand] = useState("All")
  const [sortBy, setSortBy] = useState("popularity")

  const vehicles = [
    {
      id: 1,
      brand: "Hyundai",
      model: "Elantra",
      year: 2023,
      image: "/hyundai-car.jpg",
      commonIssues: ["Hybrid battery", "AC servicing", "Diagnostics"],
      repairRating: 4.8,
      estimatedCost: "GH₵1,200 – GH₵3,000",
    },
    {
      id: 2,
      brand: "Kia",
      model: "Optima",
      year: 2023,
      image: "/kia-vehicle.jpg",
      commonIssues: ["Engine diagnostics", "Fuel injection", "Control board"],
      repairRating: 4.7,
      estimatedCost: "GH₵1,050 – GH₵2,700",
    },
    {
      id: 3,
      brand: "Toyota Hilux",
      model: "Double Cab",
      year: 2023,
      image: "/toyota-hilux-truck.jpg",
      commonIssues: ["Diesel servicing", "AC repair", "ABS calibration"],
      repairRating: 4.9,
      estimatedCost: "GH₵1,350 – GH₵4,500",
    },
    {
      id: 4,
      brand: "Nissan",
      model: "Altima",
      year: 2023,
      image: "/nissan-automobile.jpg",
      commonIssues: ["ECM repair", "Diagnostic scanning", "Sensor calibration"],
      repairRating: 4.6,
      estimatedCost: "GH₵1,050 – GH₵3,000",
    },
    {
      id: 5,
      brand: "Mitsubishi",
      model: "Outlander",
      year: 2023,
      image: "/mitsubishi-car.jpg",
      commonIssues: ["Hybrid battery", "Control system", "Programming"],
      repairRating: 4.7,
      estimatedCost: "GH₵1,275 – GH₵3,750",
    },
    {
      id: 6,
      brand: "Hyundai",
      model: "Santa Fe",
      year: 2023,
      image: "/suv-vehicle.jpg",
      commonIssues: ["AC servicing", "Brake system", "Full diagnostics"],
      repairRating: 4.8,
      estimatedCost: "GH₵1,200 – GH₵2,850",
    },
  ]

  const brands = ["All", "Hyundai", "Kia", "Toyota Hilux", "Nissan", "Mitsubishi"]

  const filteredVehicles = vehicles.filter((v) => {
    const matchBrand = selectedBrand === "All" || v.brand === selectedBrand
    const matchSearch =
      v.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.model.toLowerCase().includes(searchTerm.toLowerCase())
    return matchBrand && matchSearch
  })

  const sortedVehicles = filteredVehicles.sort((a, b) => {
    if (sortBy === "popularity") {
      // Sort by number of common issues (more issues = more commonly serviced)
      return b.commonIssues.length - a.commonIssues.length
    } else if (sortBy === "rating") {
      return b.repairRating - a.repairRating
    } else if (sortBy === "cost") {
      // Strip GH₵, commas, spaces and dashes to get first numeric value
      const costA = Number.parseInt(a.estimatedCost.replace(/GH₵|,|\s|–|-/g, ""))
      const costB = Number.parseInt(b.estimatedCost.replace(/GH₵|,|\s|–|-/g, ""))
      return costA - costB
    }
    return 0
  })

  return (
    <div className="min-h-screen bg-background">
      <SharedNav />

      {/* Hero */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Vehicle Showcase</h1>
          <p className="text-xl text-white/90">Find your vehicle and learn about service options</p>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="py-8 bg-secondary border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search vehicle..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                aria-label="Search vehicles"
              />
            </div>

            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-muted-foreground" />
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                aria-label="Filter vehicles by brand"
                className="flex-1 px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
              >
                {brands.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort vehicles"
              className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <option value="popularity">Sort by Popularity</option>
              <option value="rating">Sort by Rating</option>
              <option value="cost">Sort by Cost</option>
            </select>
          </div>
          <p className="text-sm text-muted-foreground">{sortedVehicles.length} vehicles found</p>
        </div>
      </section>

      {/* Vehicle Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedVehicles.map((vehicle) => (
              <Card key={vehicle.id} className="p-0 border-border overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48 bg-gray-200 overflow-hidden">
                  <Image
                    src={vehicle.image || "/placeholder.svg"}
                    alt={`${vehicle.brand} ${vehicle.model}`}
                    fill
                    className="object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-primary mb-1">
                    {vehicle.brand} {vehicle.model}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">{vehicle.year} Model</p>

                  <div className="mb-6 pb-6 border-b border-border">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${i < Math.floor(vehicle.repairRating) ? "fill-accent text-accent" : "text-muted-foreground"
                              }`}
                          />
                        ))}
                      </div>
                      <span className="font-bold text-primary">{vehicle.repairRating}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Avg. Repair Rating</p>
                  </div>

                  <div className="mb-6">
                    <p className="text-xs font-semibold text-primary mb-3">Common Issues:</p>
                    <div className="space-y-2">
                      {vehicle.commonIssues.map((issue, idx) => (
                        <span
                          key={idx}
                          className="inline-block px-3 py-1 bg-secondary text-primary text-xs rounded-full"
                        >
                          {issue}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-6 p-4 bg-secondary rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Est. Service Cost</p>
                    <p className="font-bold text-primary">{vehicle.estimatedCost}</p>
                  </div>

                  <Button asChild className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                    <Link href="/booking">Book Service</Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <SharedFooter />
      <WhatsAppButton />
    </div>
  )
}
