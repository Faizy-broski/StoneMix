import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Check } from "lucide-react"

import { Reveal } from "@/components/motion/reveal"
import { AreasSection } from "@/components/site/areas-section"
import { CtaBand } from "@/components/site/cta-band"
import { FaqSection } from "@/components/site/faq-section"
import { HowItWorks } from "@/components/site/how-it-works"
import { PageHero } from "@/components/site/page-hero"
import { PageShell } from "@/components/site/page-shell"
import { ReviewsSection } from "@/components/site/reviews-section"
import { ServiceCards } from "@/components/site/service-cards"
import { TrustBar } from "@/components/site/trust-bar"
import { VolumetricSection } from "@/components/site/volumetric-section"
import { SERVICES, serviceBySlug } from "@/lib/site"

// Only the services in lib/site.ts exist; any other slug is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = serviceBySlug((await params).slug)
  if (!service) return {}
  return {
    title: `${service.title} in Surrey & South-West London | Stonemix`,
    description: `${service.short} Free quotes from Stonemix: call 07865 395111.`,
    alternates: { canonical: `/services/${service.slug}` },
  }
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const service = serviceBySlug((await params).slug)
  if (!service) notFound()

  return (
    <PageShell>
      <PageHero
        eyebrow={`Stonemix services / ${service.title}`}
        title={service.title}
        intro={service.short}
        points={service.tags}
        form={{ defaultService: service.title, source: `Service: ${service.title}` }}
      />
      <TrustBar />

      <section aria-labelledby="service-about" className="bg-white text-graphite">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-8 lg:grid-cols-2 lg:py-24">
          <div>
            <Reveal
              as="h2"
              from="left"
              id="service-about"
              className="text-4xl leading-none font-semibold tracking-[-0.04em] uppercase sm:text-5xl"
            >
              Why choose our <span className="text-stone">{service.title.toLowerCase()}</span>
            </Reveal>
            <Reveal as="p" from="left" delay={0.1} className="mt-6 text-base leading-[1.7] text-graphite/80 sm:text-lg">
              {service.intro}
            </Reveal>

            <Reveal as="h3" from="left" delay={0.2} className="mt-10 text-sm font-semibold tracking-[0.1em] text-navy uppercase">
              How it works
            </Reveal>
            <ol className="mt-4 flex flex-col gap-3">
              {service.process.map((step, i) => (
                <Reveal as="li" key={step} from="left" delay={0.25 + i * 0.05} className="flex gap-4 text-[15px] leading-[1.6]">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-navy text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  {step}
                </Reveal>
              ))}
            </ol>
          </div>

          <ul className="grid content-start gap-4 sm:grid-cols-2">
            {service.benefits.map((benefit, i) => (
              <Reveal as="li" key={benefit.title} from="right" delay={i * 0.08} className="rounded-2xl bg-[#f6f5f2] p-6">
                <span className="grid size-9 place-items-center rounded-full bg-accent-red text-white">
                  <Check aria-hidden className="size-4.5" strokeWidth={2.5} />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-navy">{benefit.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-graphite/75">{benefit.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {service.slug === "volumetric-concrete" ? <VolumetricSection /> : <HowItWorks />}
      <FaqSection faqs={service.faqs} />
      <ReviewsSection />
      <ServiceCards exclude={service.slug} title="Other services" />
      <AreasSection title={`${service.title} near you`} />
      <CtaBand />
    </PageShell>
  )
}
