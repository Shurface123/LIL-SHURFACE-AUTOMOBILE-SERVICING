"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Bell, Mail, MessageSquare, Phone } from "lucide-react"
import type React from "react"

export default function NotificationPreferences() {
  const [preferences, setPreferences] = useState({
    bookingConfirmation: true,
    serviceReminder: true,
    serviceCompletion: true,
    promotions: false,
    newsletter: true,
    sms: true,
    email: true,
    whatsapp: true,
  })

  type PreferenceKey = keyof typeof preferences

  const handleToggle = (key: PreferenceKey) => {
    setPreferences((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  const serviceNotifications: { key: PreferenceKey; label: string; description: string }[] = [
    {
      key: "bookingConfirmation",
      label: "Booking Confirmation",
      description: "Receive confirmation when your booking is scheduled",
    },
    {
      key: "serviceReminder",
      label: "Service Reminders",
      description: "Get reminders before your scheduled service appointment",
    },
    {
      key: "serviceCompletion",
      label: "Service Completion",
      description: "Notification when your service is complete",
    },
  ]

  const marketingCommunications: { key: PreferenceKey; label: string; description: string }[] = [
    {
      key: "promotions",
      label: "Special Offers & Promotions",
      description: "Receive exclusive deals and promotional offers",
    },
    {
      key: "newsletter",
      label: "Newsletter",
      description: "Get our monthly maintenance tips and updates",
    },
  ]

  type CommunicationChannel = {
    key: PreferenceKey
    label: string
    icon: React.ReactNode
    description: string
  }

  const communicationChannels: CommunicationChannel[] = [
    {
      key: "email",
      label: "Email",
      icon: <Mail className="w-5 h-5" />,
      description: "lovelacejohnbaidoo@gmail.com",
    },
    {
      key: "sms",
      label: "SMS",
      icon: <Phone className="w-5 h-5" />,
      description: "0257669095",
    },
    {
      key: "whatsapp",
      label: "WhatsApp",
      icon: <MessageSquare className="w-5 h-5" />,
      description: "0257669095",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-primary">Notification Preferences</h1>
          <Button asChild variant="outline">
            <Link href="/customer-portal">Back to Portal</Link>
          </Button>
        </div>
      </header>

      <section className="py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="p-8 bg-white border-border">
            <h2 className="text-2xl font-bold text-primary mb-8">Manage Your Notifications</h2>

            {/* Notification Types */}
            <div className="space-y-8 mb-8 pb-8 border-b border-border">
              <div>
                <h3 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
                  <Bell className="w-5 h-5" />
                  Service Notifications
                </h3>
                <div className="space-y-4 ml-8">
                  {serviceNotifications.map((item) => (
                    <div key={item.key} className="flex items-center justify-between p-4 bg-secondary rounded-lg">
                      <div>
                        <p className="font-medium text-primary">{item.label}</p>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                      <label htmlFor={item.key} className="flex items-center cursor-pointer">
                        <input
                          id={item.key}
                          type="checkbox"
                          checked={preferences[item.key]}
                          onChange={() => handleToggle(item.key)}
                          aria-label={`${item.label} - ${item.description}`}
                          className="w-5 h-5 accent-accent"
                        />
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
                  <Mail className="w-5 h-5" />
                  Marketing Communications
                </h3>
                <div className="space-y-4 ml-8">
                  {marketingCommunications.map((item) => (
                    <div key={item.key} className="flex items-center justify-between p-4 bg-secondary rounded-lg">
                      <div>
                        <p className="font-medium text-primary">{item.label}</p>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                      <label htmlFor={item.key} className="flex items-center cursor-pointer">
                        <input
                          id={item.key}
                          type="checkbox"
                          checked={preferences[item.key]}
                          onChange={() => handleToggle(item.key)}
                          aria-label={`${item.label} - ${item.description}`}
                          className="w-5 h-5 accent-accent"
                        />
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Communication Channels */}
            <div>
              <h3 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                Preferred Communication Channels
              </h3>
              <div className="space-y-4 ml-8">
                {communicationChannels.map((channel) => (
                  <div key={channel.key} className="flex items-center justify-between p-4 bg-secondary rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="text-accent">{channel.icon}</div>
                      <div>
                        <p className="font-medium text-primary">{channel.label}</p>
                        <p className="text-sm text-muted-foreground">{channel.description}</p>
                      </div>
                    </div>
                    <label htmlFor={channel.key} className="flex items-center cursor-pointer">
                      <input
                        id={channel.key}
                        type="checkbox"
                        checked={preferences[channel.key]}
                        onChange={() => handleToggle(channel.key)}
                        aria-label={`Enable notifications via ${channel.label}`}
                        className="w-5 h-5 accent-accent"
                      />
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Save Button */}
            <div className="mt-12 flex gap-4">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                Save Preferences
              </Button>
              <Button variant="outline" size="lg" className="bg-transparent">
                Reset to Default
              </Button>
            </div>
          </Card>
        </div>
      </section>

      <footer className="bg-primary text-primary-foreground py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-white/80">
          <p>&copy; 2026 Lil Shurface Automobile Servicing. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
