import type { Metadata } from "next"

import { CtaBand } from "@/components/site/cta-band"
import { HowItWorks } from "@/components/site/how-it-works"
import { PageHero } from "@/components/site/page-hero"
import { PageShell } from "@/components/site/page-shell"
import { ServiceCards } from "@/components/site/service-cards"
import { TrustBar } from "@/components/site/trust-bar"
import { VolumetricSection } from "@/components/site/volumetric-section"

export const metadata: Metadata = {
  title: "Concrete Services: Volumetric, Pumping & Screed | Stonemix",
  description:
    "Volumetric concrete mixed on site, concrete pumping, dry and liquid screed, and commercial and domestic supply across Surrey and south-west London.",
  alternates: { canonical: "/services" },
}

export default function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Stonemix services"
        title="Concrete services"
        intro="Concrete mixed fresh on site by volume, pumped where you need it, and screed for level floors. Tell us about the job and we'll recommend the right service."
        points={["Mixed fresh on site", "Pay for what you use", "Pumping available", "Free, no-obligation quotes"]}
        form={{ source: "Services page" }}
      />
      <TrustBar />
      <ServiceCards />
      <VolumetricSection />
      <HowItWorks />
      <CtaBand />
    </PageShell>
  )
}
