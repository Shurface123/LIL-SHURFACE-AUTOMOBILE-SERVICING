import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://lilshurface.com"
  const now = new Date()

  return [
    { url: `${baseUrl}/`,                     lastModified: now, changeFrequency: "weekly",  priority: 1.0 },
    { url: `${baseUrl}/services`,             lastModified: now, changeFrequency: "weekly",  priority: 0.9 },
    { url: `${baseUrl}/booking`,              lastModified: now, changeFrequency: "weekly",  priority: 0.9 },
    { url: `${baseUrl}/pricing`,              lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/services/hybrid`,      lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/services/diesel`,      lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/services/ecm`,         lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/services/ac`,          lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/services/brakes`,      lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/services/general`,     lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/about`,                lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/contact`,              lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/gallery`,              lastModified: now, changeFrequency: "weekly",  priority: 0.6 },
    { url: `${baseUrl}/vehicles`,             lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/maintenance-scheduler`,lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ]
}
