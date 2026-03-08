import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About Lil Shurface | Expert Auto Service Workshop Ghana",
  description:
    "Learn about Lil Shurface Automobile Servicing, founded by Baidoo Lovelace John Kwaku. We specialize in hybrid vehicles, diesel electronic systems, and ECM repairs across Ghana.",
  keywords: [
    "about auto repair",
    "car service workshop",
    "Ghana mechanics",
    "hybrid vehicle experts",
    "Tema auto service",
  ],
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
