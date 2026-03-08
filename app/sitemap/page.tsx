import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { MapPin } from "lucide-react"

export default function SitemapPage() {
  const siteMap = {
    "Main Pages": [
      { name: "Home", href: "/" },
      { name: "About Us", href: "/about" },
      { name: "Services", href: "/services" },
      { name: "Contact", href: "/contact" },
    ],
    "Tools & Resources": [
      { name: "Vehicle Showcase", href: "/vehicles" },
      { name: "Maintenance Scheduler", href: "/maintenance-scheduler" },
      { name: "Service Comparison", href: "/service-comparison" },
      { name: "Knowledge Base", href: "/knowledge-base" },
      { name: "Pricing", href: "/pricing" },
      { name: "Gallery", href: "/gallery" },
    ],
    "Booking & Appointments": [
      { name: "Book Service", href: "/booking" },
      { name: "Appointment Status", href: "/customer-portal" },
    ],
    "Customer Area": [
      { name: "Service History", href: "/customer-portal" },
      { name: "Loyalty Rewards", href: "/customer-portal" },
      { name: "Notification Settings", href: "/settings/notifications" },
    ],
    "Admin Dashboard": [
      { name: "Admin Login", href: "/admin/login" },
      { name: "Dashboard", href: "/admin/dashboard" },
      { name: "Analytics", href: "/admin/dashboard/analytics" },
      { name: "Fleet Management", href: "/admin/fleet-management" },
    ],
  }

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
          <div className="flex items-center gap-3 mb-4">
            <MapPin className="w-8 h-8" />
            <h1 className="text-4xl font-bold">Sitemap</h1>
          </div>
          <p className="text-xl text-white/90">Browse all pages and features of Lil Shurface</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(siteMap).map(([category, links]) => (
              <Card key={category} className="p-6 bg-white border-border">
                <h2 className="text-lg font-bold text-primary mb-6 pb-4 border-b border-border">{category}</h2>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-accent hover:text-accent/80 transition flex items-center gap-2"
                      >
                        <span className="text-primary">→</span>
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>

          {/* Additional Info */}
          <Card className="mt-12 p-8 bg-secondary border-border">
            <h3 className="text-2xl font-bold text-primary mb-6">About Lil Shurface</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-bold text-primary mb-3">Locations</h4>
                <ul className="space-y-2 text-foreground">
                  <li>• Tema Community 9 (Original Location)</li>
                  <li>• East Legon Hills (New Location)</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-primary mb-3">Contact Information</h4>
                <ul className="space-y-2 text-foreground">
                  <li>
                    <a href="tel:0257669095" className="text-accent hover:text-accent/80 transition">
                      0257669095
                    </a>
                  </li>
                  <li>
                    <a href="tel:0502371207" className="text-accent hover:text-accent/80 transition">
                      0502371207
                    </a>
                  </li>
                  <li>
                    <a
                      href="mailto:lovelacejohnbaidoo@gmail.com"
                      className="text-accent hover:text-accent/80 transition"
                    >
                      lovelacejohnbaidoo@gmail.com
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-primary mb-3">Hours of Operation</h4>
                <p className="text-foreground">24/7 Service</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Available round-the-clock for emergency services and regular maintenance
                </p>
              </div>
              <div>
                <h4 className="font-bold text-primary mb-3">Owner</h4>
                <p className="text-foreground">Baidoo Lovelace John Kwaku</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Expert in hybrid vehicles, diesel electronics, ECM repairs, and general auto servicing
                </p>
              </div>
            </div>
          </Card>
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
