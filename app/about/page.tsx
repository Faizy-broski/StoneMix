import type { Metadata } from "next"
import Image from "next/image"

import { Reveal } from "@/components/motion/reveal"
import { AreasSection } from "@/components/site/areas-section"
import { CtaBand } from "@/components/site/cta-band"
import { PageHero } from "@/components/site/page-hero"
import { PageShell } from "@/components/site/page-shell"
import { ReviewsSection } from "@/components/site/reviews-section"
import { StatsSection } from "@/components/site/stats-section"
import { TrustBar } from "@/components/site/trust-bar"
import { ASSETS } from "@/lib/site"

export const metadata: Metadata = {
  title: "About Stonemix | Volumetric Concrete Since 2011",
  description:
    "Stonemix has supplied concrete since 2011. We mix fresh concrete on site by volume for homes, builders and developers across Surrey and south-west London.",
  alternates: { canonical: "/about" },
}

const VALUES = [
  { title: "Fresh, every time", body: "We mix at the pour, so the concrete you place is the concrete you ordered." },
  { title: "Honest pricing", body: "Clear quotes, and you pay for the volume actually used." },
  { title: "Straight answers", body: "Practical advice on mixes, quantities and access, from people who pour concrete every day." },
  { title: "Respect for your site", body: "We arrive when we say we will and leave the site tidy." },
]

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About Stonemix"
        title={
          <>
            Built from <span className="text-stone">the ground up.</span>
          </>
        }
        intro="Since 2011 Stonemix has supplied concrete to homeowners, builders and developers. Today our volumetric trucks mix fresh concrete on site across Surrey, Middlesex and south-west London."
        points={["Est. 2011", "Volumetric mixers", "Concrete pumping", "Based in Shepperton"]}
        form={{ source: "About page" }}
      />
      <TrustBar />

      <section aria-labelledby="story-title" className="bg-white text-graphite">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-8 lg:grid-cols-2 lg:py-24">
          <div>
            <Reveal as="p" from="left" className="text-[13px] tracking-[0.092em] uppercase">
              Our story
            </Reveal>
            <Reveal
              as="h2"
              from="left"
              delay={0.1}
              id="story-title"
              className="mt-4 text-4xl leading-none font-semibold tracking-[-0.04em] uppercase sm:text-5xl"
            >
              Concrete, done <span className="text-stone">properly.</span>
            </Reveal>
            <div className="mt-6 flex flex-col gap-4 text-base leading-[1.7] text-graphite/80 sm:text-lg">
              <Reveal as="p" from="left" delay={0.15}>
                Stonemix started with a simple idea: customers should get exactly the concrete they need,
                when they need it, without paying for waste. That is why we run volumetric mixers, which
                carry the raw materials and make fresh concrete at the pour.
              </Reveal>
              <Reveal as="p" from="left" delay={0.2}>
                From a single shed base to phased pours on a building site, we bring the same care to every
                job: the right mix, accurate quantities and a team that turns up on time.
              </Reveal>
            </div>
          </div>
          <Reveal from="right" zoom duration={1.1} className="overflow-hidden rounded-3xl">
            <Image
              src={ASSETS.yard}
              alt="The Stonemix fleet lined up at the yard"
              width={1448}
              height={1086}
              unoptimized
              className="aspect-4/3 h-auto w-full object-cover"
            />
          </Reveal>
        </div>
      </section>

      <StatsSection />

      <section aria-labelledby="values-title" className="bg-[#f6f5f2] text-graphite">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-8">
          <h2 id="values-title" className="text-4xl leading-none font-semibold tracking-[-0.04em] uppercase sm:text-5xl">
            What we <span className="text-stone">stand for.</span>
          </h2>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value, i) => (
              <Reveal as="li" key={value.title} from="up" delay={i * 0.08} className="rounded-2xl bg-white p-6">
                <span className="text-sm font-semibold text-accent-red">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-semibold text-navy">{value.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-graphite/75">{value.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <ReviewsSection />
      <AreasSection />
      <CtaBand />
    </PageShell>
  )
}
