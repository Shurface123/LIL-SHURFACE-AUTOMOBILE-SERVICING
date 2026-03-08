import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact Lil Shurface | Book Your Auto Service",
  description:
    "Contact Lil Shurface Automobile Servicing. Call 0257669095 or 0502371207. Locations: Tema Community 9 & East Legon Hills. Available 24/7.",
  keywords: ["contact auto repair", "call mechanic Ghana", "book car service", "automotive support"],
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
