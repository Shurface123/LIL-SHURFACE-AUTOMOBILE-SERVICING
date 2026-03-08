"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"
import Image from "next/image"

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [selectedCategory, setSelectedCategory] = useState("All")

  const galleryImages = [
    {
      id: 1,
      title: "Hybrid Vehicle Service",
      category: "Hybrid Services",
      description: "Professional hybrid battery diagnostics and replacement",
      image: "/hybrid-car-battery-service.jpg",
    },
    {
      id: 2,
      title: "AC Installation Complete",
      category: "AC Services",
      description: "Expert air conditioning system installation",
      image: "/car-ac-installation.jpg",
    },
    {
      id: 3,
      title: "ECM Programming Workstation",
      category: "Electronics",
      description: "Advanced ECM and ECU programming equipment",
      image: "/ecm-programming-diagnostics.jpg",
    },
    {
      id: 4,
      title: "Diesel Engine Diagnostics",
      category: "Diesel Services",
      description: "Comprehensive diesel electronic vehicle diagnostics",
      image: "/diesel-engine-workshop.jpg",
    },
    {
      id: 5,
      title: "Workshop Exterior",
      category: "Workshop",
      description: "Lil Shurface professional service center",
      image: "/automotive-service-workshop.jpg",
    },
    {
      id: 6,
      title: "Diagnostic Scanner",
      category: "Equipment",
      description: "State-of-the-art vehicle diagnostic equipment",
      image: "/vehicle-diagnostic-scanner.jpg",
    },
    {
      id: 7,
      title: "Hyundai Service Completed",
      category: "Brand Services",
      description: "Complete Hyundai vehicle servicing",
      image: "/hyundai-car-service.jpg",
    },
    {
      id: 8,
      title: "Kia Repairs",
      category: "Brand Services",
      description: "Professional Kia vehicle repairs",
      image: "/kia-vehicle-repair.jpg",
    },
    {
      id: 9,
      title: "Toyota Hilux Service",
      category: "Brand Services",
      description: "Specialized Toyota Hilux truck servicing",
      image: "/toyota-hilux-truck-service.jpg",
    },
    {
      id: 10,
      title: "SUV Maintenance",
      category: "Brand Services",
      description: "Complete SUV maintenance and repairs",
      image: "/suv-vehicle-maintenance.jpg",
    },
    {
      id: 11,
      title: "Brake System Inspection",
      category: "ABS & Brakes",
      description: "Professional ABS and brake system testing",
      image: "/brake-system-inspection.jpg",
    },
    {
      id: 12,
      title: "Team at Work",
      category: "Team",
      description: "Expert technicians providing quality service",
      image: "/mechanic-team-workshop.jpg",
    },
  ]

  const categories = [
    "All",
    "Hybrid Services",
    "AC Services",
    "Electronics",
    "Diesel Services",
    "Workshop",
    "Equipment",
    "Brand Services",
    "ABS & Brakes",
    "Team",
  ]

  const filteredImages =
    selectedCategory === "All" ? galleryImages : galleryImages.filter((img) => img.category === selectedCategory)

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
            <Link href="/services" className="text-sm font-medium text-foreground hover:text-accent transition">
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

      {/* Hero Section */}
      <section className="bg-primary text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Work Gallery</h1>
          <p className="text-xl text-white/90 max-w-2xl">
            See our professional automotive services, equipment, and completed projects
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="mb-12 flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                aria-label={`Filter gallery by ${category}`}
                className={
                  selectedCategory === category
                    ? "bg-accent hover:bg-accent/90 text-accent-foreground"
                    : "border-border hover:bg-secondary transition bg-white"
                }
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredImages.map((image, idx) => (
                            <button
                key={image.id}
                onClick={() => setSelectedImage(idx)}
                aria-label={`View ${image.title} - ${image.description}`}
                title={`View ${image.title}`}
                className="cursor-pointer group relative overflow-hidden rounded-lg h-64 bg-secondary border border-border hover:shadow-lg transition text-left"
              >
                <Image
                  src={image.image || "/placeholder.svg"}
                  alt={image.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-end p-6">
                  <div className="text-white">
                    <h3 className="font-bold text-lg mb-1">{image.title}</h3>
                    <p className="text-sm text-white/90">{image.description}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-2xl w-full" onClick={(e) => e.stopPropagation()}>
                        <button
              onClick={() => setSelectedImage(null)}
              aria-label="Close image viewer"
              className="absolute -top-10 right-0 text-white hover:text-gray-300"
            >
              <X className="w-8 h-8" />
            </button>

            <div className="bg-white rounded-lg p-8">
              <div className="relative bg-secondary rounded-lg h-96 mb-6 border border-border overflow-hidden">
                <Image
                  src={filteredImages[selectedImage].image || "/placeholder.svg"}
                  alt={filteredImages[selectedImage].title}
                  fill
                  className="object-cover"
                />
              </div>

              <div>
                <h2 className="text-2xl font-bold text-primary mb-2">{filteredImages[selectedImage].title}</h2>
                <p className="text-muted-foreground mb-4">{filteredImages[selectedImage].description}</p>
                <span className="inline-block px-3 py-1 bg-secondary text-primary text-sm font-semibold rounded-full">
                  {filteredImages[selectedImage].category}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CTA */}
      <section className="py-16 md:py-24 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Experience Our Quality Service</h2>
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
            <Link href="/booking">Book Your Service Today</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold mb-4">Lil Shurface</h3>
              <p className="text-sm text-white/80">Professional automotive servicing for all major brands.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li>
                  <Link href="/about" className="hover:text-accent transition">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-accent transition">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="hover:text-accent transition">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-accent transition">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li>
                  <a href="tel:0257669095" className="hover:text-accent transition">
                    0257669095
                  </a>
                </li>
                <li>
                  <a href="tel:0502371207" className="hover:text-accent transition">
                    0502371207
                  </a>
                </li>
                <li>
                  <a href="mailto:lovelacejohnbaidoo@gmail.com" className="hover:text-accent transition">
                    Email
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Hours</h4>
              <p className="text-sm text-white/80">Open 24/7 for emergency services</p>
            </div>
          </div>
          <div className="border-t border-white/20 pt-8 text-center text-sm text-white/60">
            <p>&copy; 2026 Lil Shurface Automobile Servicing. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
