"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { createClient } from "@/lib/supabase/client"
import { Wrench, Mail, Lock, AlertCircle, Eye, EyeOff, Shield } from "lucide-react"

export default function AdminLoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const supabase = createClient()
      const { data, error: authError } = await supabase.auth.signInWithPassword({ email, password })

      if (authError) {
        setError("Invalid email or password. Please try again.")
        return
      }

      if (!data.user) {
        setError("Authentication failed. Please try again.")
        return
      }

      // Redirect to admin dashboard on success
      router.push("/admin/dashboard")
      router.refresh()
    } catch {
      setError("An unexpected error occurred. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-primary flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Wrench className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-black text-white">Lil Shurface Admin</h1>
          <p className="text-white/60 text-sm mt-1">Sign in to manage your workshop</p>
        </div>

        <Card className="p-8 border-0 shadow-2xl">
          <div className="flex items-center gap-2 mb-6 p-3 bg-blue-50 border border-blue-200 rounded-xl">
            <Shield className="w-4 h-4 text-blue-600 flex-shrink-0" />
            <p className="text-blue-700 text-xs">Secured with Supabase Authentication</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-primary mb-2">
                <Mail className="w-4 h-4 inline mr-1 text-accent" />Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@lilshurface.com"
                required
                autoComplete="email"
                className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent bg-background"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-primary mb-2">
                <Lock className="w-4 h-4 inline mr-1 text-accent" />Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                  className="w-full px-4 py-3 pr-12 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent bg-background"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-accent transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            )}

            <Button
              type="submit"
              size="lg"
              disabled={loading || !email || !password}
              className="w-full bg-accent hover:bg-accent/90 text-white font-bold"
            >
              {loading ? (
                <><span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />Signing in...</>
              ) : (
                "Sign In to Admin"
              )}
            </Button>
          </form>

          <p className="text-center text-xs text-muted-foreground mt-6">
            Admin access only. Unauthorized access is prohibited and logged.
          </p>
        </Card>
      </div>
    </div>
  )
}
