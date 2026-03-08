export default function Loading() {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav skeleton */}
      <div className="h-16 border-b border-border bg-white animate-pulse" />

      {/* Hero skeleton */}
      <div className="bg-gradient-to-br from-primary/5 to-accent/5 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="h-5 w-24 bg-muted rounded-full mx-auto" />
          <div className="h-10 w-3/4 bg-muted rounded-2xl mx-auto" />
          <div className="h-5 w-1/2 bg-muted rounded-xl mx-auto" />
          <div className="flex gap-3 justify-center mt-8">
            <div className="h-12 w-36 bg-muted rounded-xl" />
            <div className="h-12 w-36 bg-muted rounded-xl" />
          </div>
        </div>
      </div>

      {/* Content cards skeleton */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border border-border p-6 animate-pulse">
              <div className="w-12 h-12 bg-muted rounded-xl mb-4" />
              <div className="h-5 w-3/4 bg-muted rounded-lg mb-2" />
              <div className="h-4 w-full bg-muted rounded-lg mb-1" />
              <div className="h-4 w-2/3 bg-muted rounded-lg" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
