import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Book Appointment | Lil Shurface Auto Services",
  description:
    "Quick and easy appointment booking at Lil Shurface. Select your service, vehicle details, and preferred time. 24/7 auto service in Ghana.",
  keywords: ["book auto service", "appointment booking", "car maintenance Ghana", "auto repair appointment"],
}

export default function BookingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
