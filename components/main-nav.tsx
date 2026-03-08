import Link from "next/link"
import { Button } from "@/components/ui/button"

export function MainNav() {
  return (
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
          <Link href="/services" className="text-sm font-medium text-foreground hover:text-accent transition">
            Services
          </Link>
          <Link href="/pricing" className="text-sm font-medium text-foreground hover:text-accent transition">
            Pricing
          </Link>
          <Link href="/gallery" className="text-sm font-medium text-foreground hover:text-accent transition">
            Gallery
          </Link>
          <Link href="/contact" className="text-sm font-medium text-foreground hover:text-accent transition">
            Contact
          </Link>
          <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href="/booking">Book Service</Link>
          </Button>
        </nav>

        <div className="md:hidden">
          <Button variant="outline" size="sm">
            ☰
          </Button>
        </div>
      </div>
    </header>
  )
}
