"use client"

import Link from "next/link"
import { SharedNav } from "@/components/shared-nav"
import { SharedFooter } from "@/components/shared-footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Button } from "@/components/ui/button"
import { Home, ArrowLeft, Search, Wrench } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SharedNav />

      <main className="flex-1 flex items-center justify-center py-20 px-4">
        <div className="max-w-md w-full text-center">
          {/* Animated 404 */}
          <div className="relative mb-8">
            <div className="text-[8rem] font-black text-border leading-none select-none">
              404
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center animate-pulse-soft">
                <Wrench className="w-10 h-10 text-accent" />
              </div>
            </div>
          </div>

          <h1 className="text-2xl font-black text-primary mb-3 animate-fade-in-up">
            Page Not Found
          </h1>
          <p className="text-muted-foreground mb-8 leading-relaxed animate-fade-in-up delay-100">
            The page you&apos;re looking for doesn&apos;t exist or may have been moved.
            Let&apos;s get you back on the road.
          </p>

          {/* Quick Links */}
          <div className="grid grid-cols-2 gap-3 mb-8 animate-fade-in-up delay-200">
            {[
              { href: "/",                label: "Home",       icon: Home },
              { href: "/services",        label: "Services",   icon: Wrench },
              { href: "/booking",         label: "Book Now",   icon: ArrowLeft },
              { href: "/contact",         label: "Contact Us", icon: Search },
            ].map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="flex items-center gap-2 p-3 rounded-xl border border-border text-sm font-semibold text-primary hover:border-accent hover:bg-accent/5 transition-all"
              >
                <Icon className="w-4 h-4 text-accent" />
                {label}
              </Link>
            ))}
          </div>

          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-white font-bold w-full animate-fade-in-up delay-300">
            <Link href="/">
              <Home className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </Button>
        </div>
      </main>

      <SharedFooter />
      <WhatsAppButton />
    </div>
  )
}
