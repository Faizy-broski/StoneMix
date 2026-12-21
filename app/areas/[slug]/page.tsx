import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { MapPin } from "lucide-react"

import { Reveal } from "@/components/motion/reveal"
import { CtaBand } from "@/components/site/cta-band"
import { FaqSection } from "@/components/site/faq-section"
import { HowItWorks } from "@/components/site/how-it-works"
import { PageHero } from "@/components/site/page-hero"
import { PageShell } from "@/components/site/page-shell"
import { ReviewsSection } from "@/components/site/reviews-section"
import { ServiceCards } from "@/components/site/service-cards"
import { TrustBar } from "@/components/site/trust-bar"
import { VolumetricSection } from "@/components/site/volumetric-section"
import { AREA_TIERS, AREAS, areaBySlug, type Area } from "@/lib/site"

// Only the areas in lib/site.ts exist; any other slug is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return AREAS.map((area) => ({ slug: area.slug }))
}

export async function generateMetadata({ params }: PageProps<"/areas/[slug]">): Promise<Metadata> {
  const area = areaBySlug((await params).slug)
  if (!area) return {}
  return {
    title: `Volumetric Concrete in ${area.name} (${area.postcodes}) | Stonemix`,
    description: `Concrete mixed fresh on site in ${area.name}, ${area.postcodes}. Pay only for what you use, with pumping available. Free quotes: call 07865 395111.`,
    alternates: { canonical: `/areas/${area.slug}` },
  }
}

const areaFaqs = (area: Area) => [
  {
    question: `Do you deliver concrete to ${area.name}?`,
    answer: `Yes. ${area.name} (${area.postcodes}) is in our ${AREA_TIERS[area.tier].split(" · ")[0].toLowerCase()}, and our volumetric trucks mix fresh concrete on site there.`,
  },
  {
    question: "What is the minimum order?",
    answer: "Because we mix on site, there is no drum to fill. We can supply small pours such as shed bases and fence posts as well as full site pours. Call us to check your job.",
  },
  {
    question: `Can you pump concrete in ${area.name}?`,
    answer: "Yes. If the truck can't reach the pour, for example in a back garden or a basement, we can bring a pump with the volumetric truck.",
  },
  {
    question: "How do I get a price?",
    answer: "Send the form at the top of this page, call or WhatsApp us on 07865 395111 with the postcode, the job and a rough volume, and we will send a free quote.",
  },
]

export default async function AreaPage({ params }: PageProps<"/areas/[slug]">) {
  const area = areaBySlug((await params).slug)
  if (!area) notFound()

  const nearby = AREAS.filter((a) => a.tier === area.tier && a.slug !== area.slug)

  return (
    <PageShell>
      <PageHero
        eyebrow={`Areas we cover / ${area.name} ${area.postcodes}`}
        title={
          <>
            Concrete supplier in <span className="text-stone">{area.name}</span>
          </>
        }
        intro={area.blurb}
        points={["Mixed fresh on site", "Pay for what you use", "Pumping available", `Serving ${area.postcodes}`]}
        form={{ source: `Area: ${area.name}` }}
      />
      <TrustBar />

      <section aria-labelledby="area-about" className="bg-white text-graphite">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-8 lg:py-24">
          <Reveal
            as="h2"
            from="up"
            id="area-about"
            className="text-4xl leading-none font-semibold tracking-[-0.04em] uppercase sm:text-5xl"
          >
            Volumetric concrete in <span className="text-stone">{area.name}</span>
          </Reveal>
          <Reveal as="p" from="up" delay={0.1} className="mt-6 text-base leading-[1.7] text-graphite/80 sm:text-lg">
            Whether it&rsquo;s a patio base, an extension&rsquo;s foundations or a commercial slab,
            Stonemix brings the materials to your site in {area.name} and mixes fresh concrete as you
            pour. You get exactly the volume you need, at the strength you ordered, and you only pay
            for what is used.
          </Reveal>
        </div>
      </section>

      <ServiceCards title={`Our services in ${area.name}`} />
      <VolumetricSection />
      <HowItWorks />
      <ReviewsSection />
      <FaqSection faqs={areaFaqs(area)} />

      <section aria-labelledby="nearby-title" className="bg-[#f6f5f2] text-graphite">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8">
          <h2 id="nearby-title" className="text-2xl font-semibold tracking-[-0.02em] text-navy uppercase">
            We also cover nearby
          </h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {nearby.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/areas/${a.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-accent-red shadow-[0_2px_10px_rgb(0_0_0/0.06)] transition-colors hover:text-navy"
                >
                  <MapPin aria-hidden className="size-4 fill-navy stroke-white" />
                  {a.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/areas"
                className="inline-flex items-center rounded-full border border-navy/30 px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-white"
              >
                All areas &rarr;
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <CtaBand title={`Need concrete in ${area.name}?`} />
    </PageShell>
  )
}
