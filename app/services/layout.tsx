import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Services | Lil Shurface | Hybrid, Diesel & ECM Repairs",
  description:
    "Professional automotive services including hybrid vehicle repair, diesel electronic servicing, ECM programming, AC installation, ABS calibration, and diagnostics in Ghana.",
  keywords: [
    "auto repair services",
    "hybrid vehicle servicing",
    "diesel electronic repair",
    "ECM programming",
    "AC installation",
    "ABS calibration",
    "car diagnostics",
  ],
}

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
