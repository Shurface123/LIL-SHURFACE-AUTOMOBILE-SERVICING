import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { BookOpen, Calendar, User, ArrowRight } from "lucide-react"
import Image from "next/image"

export default function KnowledgeBasePage() {
  const articles = [
    {
      id: 1,
      title: "Guide to Hybrid Vehicle Maintenance",
      excerpt: "Learn essential tips for maintaining your hybrid vehicle's battery and electronic systems.",
      category: "Hybrid Vehicles",
      author: "Tech Team",
      date: "2025-01-15",
      readTime: "8 min",
      image: "/hybrid-car-charging-station.jpg",
    },
    {
      id: 2,
      title: "Diesel Engine Care: Best Practices",
      excerpt: "Complete guide on maintaining diesel engines for optimal performance and longevity.",
      category: "Diesel Vehicles",
      author: "Service Expert",
      date: "2025-01-10",
      readTime: "6 min",
      image: "/diesel-engine-diagnostics.jpg",
    },
    {
      id: 3,
      title: "Understanding Your Vehicle's ECM",
      excerpt: "What is ECM and why regular diagnostics are crucial for your car's health.",
      category: "Diagnostics",
      author: "Tech Team",
      date: "2025-01-05",
      readTime: "7 min",
      image: "/electronic-control-module.jpg",
    },
    {
      id: 4,
      title: "AC System Maintenance and Troubleshooting",
      excerpt: "Keep your vehicle's cooling system running smoothly with our comprehensive guide.",
      category: "AC Systems",
      author: "Service Expert",
      date: "2024-12-28",
      readTime: "5 min",
      image: "/car-air-conditioning.jpg",
    },
    {
      id: 5,
      title: "Brake System Health: Signs You Need Service",
      excerpt: "Learn to identify warning signs that your brake system needs professional attention.",
      category: "Safety",
      author: "Safety Officer",
      date: "2024-12-20",
      readTime: "6 min",
      image: "/brake-system-inspection.jpg",
    },
    {
      id: 6,
      title: "Vehicle Diagnostic Tools Explained",
      excerpt: "Understanding modern diagnostic scanners and what they reveal about your vehicle.",
      category: "Technology",
      author: "Tech Team",
      date: "2024-12-15",
      readTime: "9 min",
      image: "/vehicle-diagnostic-scanner.jpg",
    },
  ]

  const categories = [
    "All",
    "Hybrid Vehicles",
    "Diesel Vehicles",
    "Diagnostics",
    "AC Systems",
    "Safety",
    "Technology",
    "Maintenance",
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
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
            <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="/booking">Book Service</Link>
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-primary text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-6">
            <BookOpen className="w-8 h-8" />
            <h1 className="text-4xl md:text-5xl font-bold">Knowledge Base</h1>
          </div>
          <p className="text-xl text-white/90 max-w-2xl">
            Expert articles and guides to help you understand your vehicle better
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-secondary border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <Button key={cat} variant="outline" className="border-border hover:bg-primary/10 bg-white transition">
                {cat}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-12 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="relative h-64 rounded-lg overflow-hidden bg-gray-200">
              <Image
                src={articles[0].image || "/placeholder.svg"}
                alt={articles[0].title}
                fill
                className="object-cover"
              />
              <div className="absolute top-4 left-4 px-3 py-1 bg-accent text-white rounded-full text-xs font-semibold">
                Featured
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-accent uppercase mb-2">{articles[0].category}</p>
              <h2 className="text-3xl font-bold text-primary mb-4">{articles[0].title}</h2>
              <p className="text-foreground mb-6 leading-relaxed">{articles[0].excerpt}</p>

              <div className="flex flex-wrap gap-4 mb-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <User className="w-4 h-4" />
                  {articles[0].author}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {articles[0].date}
                </div>
                <span>{articles[0].readTime} read</span>
              </div>

              <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                <Link href={`/knowledge-base/${articles[0].id}`}>
                  Read Full Article <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Article Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-primary mb-12">More Articles</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.slice(1).map((article) => (
              <Card key={article.id} className="p-0 border-border overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-40 bg-gray-200">
                  <Image src={article.image || "/placeholder.svg"} alt={article.title} fill className="object-cover" />
                </div>

                <div className="p-6">
                  <p className="text-xs font-semibold text-accent uppercase mb-2">{article.category}</p>
                  <h3 className="text-lg font-bold text-primary mb-3 line-clamp-2">{article.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{article.excerpt}</p>

                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                    <span>{article.readTime} read</span>
                    <span>{article.date}</span>
                  </div>

                  <Button asChild variant="outline" className="w-full bg-transparent hover:bg-secondary transition">
                    <Link href={`/knowledge-base/${article.id}`}>Read More</Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Still Have Questions?</h2>
          <p className="text-lg text-white/90 mb-8">Get in touch with our expert team for personalized advice</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
              <Link href="/contact">Contact Us</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="bg-white/10 hover:bg-white/20 text-white border-white/30 font-semibold"
            >
              <Link href="/booking">Book Consultation</Link>
            </Button>
          </div>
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
              <h4 className="font-bold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li>
                  <Link href="/knowledge-base" className="hover:text-accent transition">
                    Knowledge Base
                  </Link>
                </li>
                <li>
                  <Link href="/vehicles" className="hover:text-accent transition">
                    Vehicle Showcase
                  </Link>
                </li>
                <li>
                  <Link href="/maintenance-scheduler" className="hover:text-accent transition">
                    Maintenance Schedule
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li>
                  <Link href="/services" className="hover:text-accent transition">
                    All Services
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="hover:text-accent transition">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/booking" className="hover:text-accent transition">
                    Book Service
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
              </ul>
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
