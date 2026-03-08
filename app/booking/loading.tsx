export default function BookingLoading() {
  return (
    <div className="min-h-screen bg-background">
      <div className="h-16 border-b border-border bg-white animate-pulse" />
      <div className="max-w-4xl mx-auto px-4 py-12 space-y-6">
        {/* Step indicators */}
        <div className="flex justify-center gap-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className={`h-2.5 rounded-full animate-pulse ${i === 0 ? "w-8 bg-accent" : "w-8 bg-muted"}`} />
          ))}
        </div>
        {/* Card skeleton */}
        <div className="bg-white rounded-2xl border border-border p-8 animate-pulse space-y-5">
          <div className="h-7 w-48 bg-muted rounded-xl" />
          <div className="grid grid-cols-2 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <div className="h-3.5 w-20 bg-muted rounded" />
                <div className="h-11 bg-muted rounded-xl" />
              </div>
            ))}
          </div>
          <div className="flex justify-between pt-4">
            <div className="h-11 w-28 bg-muted rounded-xl" />
            <div className="h-11 w-36 bg-accent/20 rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  )
}
