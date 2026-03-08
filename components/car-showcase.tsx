"use client"
import Image from "next/image"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface CarShowcaseProps {
  brand: string
  models: string[]
  description: string
  image: string
}

export function CarShowcase({ brand, models, description, image }: CarShowcaseProps) {
  return (
    <Card className="p-6 bg-white border-border hover:shadow-lg transition-shadow">
      <div className="relative h-48 mb-6 rounded-lg overflow-hidden bg-gray-200">
        <Image
          src={image || "/placeholder.svg"}
          alt={brand}
          fill
          className="object-cover hover:scale-105 transition-transform"
        />
      </div>
      <h3 className="text-2xl font-bold text-primary mb-2">{brand}</h3>
      <p className="text-muted-foreground mb-4">{description}</p>
      <div className="mb-6">
        <p className="text-sm font-semibold text-primary mb-2">Popular Models:</p>
        <ul className="text-sm text-foreground space-y-1">
          {models.map((model, idx) => (
            <li key={idx}>• {model}</li>
          ))}
        </ul>
      </div>
      <Button asChild variant="outline" className="w-full bg-transparent">
        <Link href="/booking">Book Service for {brand}</Link>
      </Button>
    </Card>
  )
}
