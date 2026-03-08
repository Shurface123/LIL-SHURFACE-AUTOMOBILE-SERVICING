"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { AlertTriangle, RefreshCw, Home } from "lucide-react"
import { SharedNav } from "@/components/shared-nav"
import { SharedFooter } from "@/components/shared-footer"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SharedNav />
      <main className="flex-1 flex items-center justify-center py-20 px-4">
        <div className="max-w-md w-full text-center">
          <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertTriangle className="w-10 h-10 text-red-500" />
          </div>
          <h1 className="text-2xl font-black text-primary mb-3">Something Went Wrong</h1>
          <p className="text-muted-foreground mb-2 leading-relaxed">
            An unexpected error occurred. We&apos;ve been notified and will fix this shortly.
          </p>
          {error?.digest && (
            <p className="text-xs font-mono text-muted-foreground mb-6 bg-secondary px-3 py-1.5 rounded-lg inline-block">
              Error ID: {error.digest}
            </p>
          )}
          <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6">
            <Button
              onClick={reset}
              className="bg-accent hover:bg-accent/90 text-white font-bold gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Try Again
            </Button>
            <Button asChild variant="outline" className="gap-2">
              <Link href="/">
                <Home className="w-4 h-4" />
                Back to Home
              </Link>
            </Button>
          </div>
        </div>
      </main>
      <SharedFooter />
    </div>
  )
}
