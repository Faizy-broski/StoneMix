import type { MetadataRoute } from "next"

import { AREAS, SERVICES, SITE_URL } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "", priority: 1 },
    { path: "/services", priority: 0.9 },
    { path: "/areas", priority: 0.9 },
    { path: "/about", priority: 0.6 },
    { path: "/contact", priority: 0.7 },
    ...SERVICES.map((s) => ({ path: `/services/${s.slug}`, priority: 0.8 })),
    ...AREAS.map((a) => ({ path: `/areas/${a.slug}`, priority: a.tier === 1 ? 0.8 : 0.7 })),
  ]
  return pages.map(({ path, priority }) => ({ url: `${SITE_URL}${path}`, changeFrequency: "monthly", priority }))
}
