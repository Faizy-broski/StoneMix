import Link from "next/link"
import { MapPin } from "lucide-react"

import { Reveal } from "@/components/motion/reveal"
import { ScrambleText } from "@/components/motion/text-effects"
import { AREA_TIERS, AREAS } from "@/lib/site"

// OpenStreetMap's keyless embed, framed on Shepperton and the 15-mile radius.
const MAP_SRC =
  "https://www.openstreetmap.org/export/embed.html?bbox=-0.62%2C51.33%2C-0.20%2C51.47&layer=mapnik&marker=51.3905%2C-0.4482"

const TIERS = ([1, 2, 3] as const).map((tier) => ({
  tier,
  label: AREA_TIERS[tier],
  areas: AREAS.filter((area) => area.tier === tier),
}))

/** Map plus every area we cover, grouped by distance, each linking to its page. */
export function AreasSection({ title = "Areas we cover" }: { title?: string }) {
  return (
    <section id="areas" aria-labelledby="areas-title" className="bg-white text-graphite">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:items-center lg:py-24">
        <Reveal from="left" zoom duration={1.1} className="relative isolate aspect-[4/5] overflow-hidden rounded-3xl bg-[#aad3df] shadow-[0_24px_60px_-30px_rgb(15_48_80/0.6)] sm:aspect-[4/3] lg:aspect-[4/5]">
          <iframe
            src={MAP_SRC}
            title="Map of the area Stonemix covers around Shepperton"
            aria-hidden
            tabIndex={-1}
            loading="lazy"
            className="pointer-events-none absolute inset-0 -z-10 size-full saturate-[0.8]"
          />
          <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-2xl bg-navy/95 p-4 text-white shadow-lg">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent-red">
              <MapPin aria-hidden className="size-5" />
            </span>
            <p className="text-sm leading-snug">
              <strong className="block text-base">Based in Shepperton, TW17</strong>
              Covering Surrey, Middlesex and south-west London.
            </p>
          </div>
        </Reveal>

        <div>
          <ScrambleText
            id="areas-title"
            className="text-4xl leading-none font-extrabold tracking-[-0.02em] text-navy uppercase sm:text-5xl"
          >
            {title}
          </ScrambleText>
          <Reveal as="p" from="right" delay={0.1} className="mt-4 max-w-xl text-[15px] leading-[1.6] text-graphite/75">
            Volumetric concrete and pumping within around 15 miles of our Shepperton base.
            Don&rsquo;t see your town? Call us. If we can reach you, we will.
          </Reveal>

          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {TIERS.map(({ tier, label, areas }, col) => (
              <Reveal key={tier} from="up" delay={0.15 + col * 0.1}>
                <h3 className="text-xs font-semibold tracking-[0.1em] text-graphite/60 uppercase">{label}</h3>
                <ul className="mt-4 flex flex-col gap-3">
                  {areas.map((area) => (
                    <li key={area.slug}>
                      <Link
                        href={`/areas/${area.slug}`}
                        className="group inline-flex items-center gap-2.5 text-[15px] font-medium text-accent-red transition-colors hover:text-navy"
                      >
                        <MapPin aria-hidden className="size-5 shrink-0 fill-navy stroke-white" strokeWidth={2} />
                        <span className="group-hover:underline group-hover:underline-offset-4">{area.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
