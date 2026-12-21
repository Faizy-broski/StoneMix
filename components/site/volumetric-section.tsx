import Image from "next/image"
import { Check, X } from "lucide-react"

import { Reveal } from "@/components/motion/reveal"
import { BlurWords } from "@/components/motion/text-effects"
import { ASSETS } from "@/lib/site"

const STEPS = [
  { title: "Carried separately", body: "Cement, sand, stone and water travel in their own compartments, so nothing starts setting on the road." },
  { title: "Mixed on arrival", body: "The truck is calibrated to your mix and blends the materials through its auger right at the pour." },
  { title: "Poured to the barrow", body: "We mix exactly as much as you need, and can top up or change the mix on the spot." },
  { title: "Pay for what's used", body: "Your bill is for the cubic metres actually mixed. No part-load surcharge, no wasted concrete." },
]

const COMPARE = [
  { label: "Mixed fresh at your pour", volumetric: true, drum: false },
  { label: "Pay only for the volume used", volumetric: true, drum: false },
  { label: "Top up or change the mix on site", volumetric: true, drum: false },
  { label: "No time limit from the plant", volumetric: true, drum: false },
  { label: "Small loads without surcharges", volumetric: true, drum: false },
]

/** "Concrete mixed fresh on site, by volume": how volumetric supply works. */
export function VolumetricSection() {
  return (
    <section
      id="volumetric"
      aria-labelledby="volumetric-title"
      className="relative isolate overflow-hidden bg-[#0d2840] text-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Reveal as="p" from="left" className="text-[13px] tracking-[0.092em] text-white/70 uppercase">
              Volumetric concrete
            </Reveal>
            <BlurWords
              delay={0.1}
              id="volumetric-title"
              className="mt-4 text-4xl leading-[1.02] font-semibold tracking-[-0.04em] uppercase sm:text-5xl xl:text-6xl"
            >
              Concrete mixed fresh on site, <span className="text-[#8694a0]">by volume.</span>
            </BlurWords>
            <Reveal as="p" from="left" delay={0.2} className="mt-6 max-w-xl text-base leading-[1.7] text-white/85 sm:text-lg">
              Our trucks are mobile batching plants. Instead of a drum of concrete
              mixed miles away, we bring the raw materials and make fresh concrete
              at your pour, in the exact amount you need.
            </Reveal>
          </div>

          <Reveal from="right" zoom duration={1.1} className="relative aspect-[2/1] overflow-hidden rounded-3xl ring-1 ring-white/10">
            <Image
              src={ASSETS.pourPhoto}
              alt="Stonemix volumetric truck mixing concrete on site and pouring it into foundation formwork"
              fill
              unoptimized
              sizes="(min-width: 1024px) 600px, 100vw"
              className="object-cover"
            />
          </Reveal>
        </div>

        <ol className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <Reveal as="li" key={step.title} from="up" delay={i * 0.1} className="rounded-2xl border border-white/12 bg-white/4 p-6">
              <span className="text-sm font-semibold text-accent-red">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-[1.6] text-white/75">{step.body}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal from="up" className="mt-16 overflow-hidden rounded-2xl bg-white text-graphite">
          <table className="w-full text-left text-sm sm:text-[15px]">
            <caption className="sr-only">Volumetric concrete compared with drum ready-mix</caption>
            <thead className="bg-[#f6f5f2] text-xs tracking-[0.08em] uppercase">
              <tr>
                <th scope="col" className="px-4 py-4 font-semibold sm:px-6">What you get</th>
                <th scope="col" className="px-4 py-4 text-center font-semibold text-navy sm:px-6">Stonemix volumetric</th>
                <th scope="col" className="px-4 py-4 text-center font-semibold text-graphite/60 sm:px-6">Drum ready-mix</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map((row) => (
                <tr key={row.label} className="border-t border-black/8">
                  <th scope="row" className="px-4 py-4 font-medium sm:px-6">{row.label}</th>
                  {[row.volumetric, row.drum].map((yes, i) => (
                    <td key={i} className="px-4 py-4 text-center sm:px-6">
                      {yes ? (
                        <Check aria-label="Yes" className="mx-auto size-5 text-[#1c8c4e]" strokeWidth={2.5} />
                      ) : (
                        <X aria-label="No" className="mx-auto size-5 text-accent-red" strokeWidth={2.5} />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  )
}
