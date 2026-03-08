import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Gallery | Lil Shurface Workshop Photos & Service Images",
  description:
    "View our professional auto service workshop, diagnostic equipment, hybrid battery repairs, AC installations, and satisfied customer vehicles.",
  keywords: ["workshop photos", "auto repair gallery", "service images", "before after repairs"],
}

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
