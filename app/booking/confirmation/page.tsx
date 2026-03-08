"use client"

import { Suspense } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { CheckCircle, Calendar, Clock, Wrench, ArrowRight, Phone, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SharedNav } from "@/components/shared-nav"
import { SharedFooter } from "@/components/shared-footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

function ConfirmationContent() {
  const params = useSearchParams()
  const bookingId  = params?.get("id")   ?? ""
  const service    = params?.get("service") ?? "Your Service"
  const name       = params?.get("name")    ?? "Valued Customer"
  const date       = params?.get("date")    ?? ""
  const time       = params?.get("time")    ?? ""

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SharedNav />

      <main className="flex-1 flex items-center justify-center py-16 px-4">
        <div className="max-w-lg w-full text-center">
          {/* Success Icon */}
          <div className="flex items-center justify-center mb-6">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center animate-scale-in">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
          </div>

          <h1 className="text-3xl font-black text-primary mb-2 animate-fade-in-up">
            Booking Confirmed!
          </h1>
          <p className="text-muted-foreground mb-8 animate-fade-in-up delay-100">
            Thank you, <strong className="text-primary">{name}</strong>. Your booking has been received and our team will contact you shortly to confirm your appointment.
          </p>

          {/* Booking Details Card */}
          <div className="bg-white border border-border rounded-2xl p-6 mb-8 text-left space-y-4 shadow-sm animate-fade-in-up delay-200">
            {bookingId && (
              <div className="pb-4 border-b border-border">
                <p className="text-xs text-muted-foreground uppercase tracking-wide font-semibold">Booking Reference</p>
                <p className="font-mono text-sm font-bold text-accent mt-1">{bookingId.slice(0, 8).toUpperCase()}</p>
              </div>
            )}

            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Wrench className="w-4 h-4 text-accent" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Service Requested</p>
                <p className="font-semibold text-primary text-sm">{decodeURIComponent(service)}</p>
              </div>
            </div>

            {date && (
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Preferred Date</p>
                  <p className="font-semibold text-primary text-sm">{new Date(date).toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</p>
                </div>
              </div>
            )}

            {time && (
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-purple-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4 text-purple-600" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Preferred Time</p>
                  <p className="font-semibold text-primary text-sm">{time}</p>
                </div>
              </div>
            )}
          </div>

          {/* What Happens Next */}
          <div className="bg-secondary rounded-2xl p-6 mb-8 text-left animate-fade-in-up delay-300">
            <h2 className="font-black text-primary text-sm mb-4">What happens next?</h2>
            <div className="space-y-3">
              {[
                { step: "1", text: "Our team reviews your booking within 1 hour" },
                { step: "2", text: "You receive a confirmation call/WhatsApp message" },
                { step: "3", text: "We confirm your technician and exact arrival time" },
                { step: "4", text: "Your vehicle gets the care it deserves" },
              ].map(({ step, text }) => (
                <div key={step} className="flex items-center gap-3">
                  <span className="w-6 h-6 bg-accent text-white rounded-full text-xs font-black flex items-center justify-center flex-shrink-0">
                    {step}
                  </span>
                  <p className="text-sm text-muted-foreground">{text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 animate-fade-in-up delay-400">
            <Button asChild className="flex-1 bg-accent hover:bg-accent/90 text-white font-bold gap-2">
              <a href="https://wa.me/233257669095" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-4 h-4" />WhatsApp Us
              </a>
            </Button>
            <Button asChild variant="outline" className="flex-1 gap-2">
              <a href="tel:0257669095">
                <Phone className="w-4 h-4" />Call Us
              </a>
            </Button>
            <Button asChild variant="ghost" className="flex-1 gap-2">
              <Link href="/">
                Back to Home <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </main>

      <SharedFooter />
      <WhatsAppButton />
    </div>
  )
}

export default function BookingConfirmationPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <ConfirmationContent />
    </Suspense>
  )
}
