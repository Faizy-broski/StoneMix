import type { Metadata } from "next"

import { AreasSection } from "@/components/site/areas-section"
import { CtaBand } from "@/components/site/cta-band"
import { HowItWorks } from "@/components/site/how-it-works"
import { PageHero } from "@/components/site/page-hero"
import { PageShell } from "@/components/site/page-shell"
import { TrustBar } from "@/components/site/trust-bar"

export const metadata: Metadata = {
  title: "Areas We Cover: Surrey, Middlesex & South-West London | Stonemix",
  description:
    "Volumetric concrete and pumping within 15 miles of Shepperton: Staines, Chertsey, Weybridge, Walton, Kingston, Richmond, Wimbledon and more.",
  alternates: { canonical: "/areas" },
}

export default function AreasPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Areas we cover"
        title="Concrete across Surrey & south-west London"
        intro="From our Shepperton base we mix fresh concrete on site for homes, builders and developers within around 15 miles. Find your town below, or send us your postcode."
        points={["Core area: 0–5 miles", "Nearby: 5–10 miles", "Wider area: 10–15 miles", "Pumping available"]}
        form={{ source: "Areas page" }}
      />
      <TrustBar />
      <AreasSection />
      <HowItWorks />
      <CtaBand />
    </PageShell>
  )
}
