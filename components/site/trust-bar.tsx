import { BadgeCheck, Boxes, ReceiptText, Scale, Truck, Waypoints } from "lucide-react"

import { Reveal } from "@/components/motion/reveal"
import { TRUST_POINTS } from "@/lib/site"

const ICONS = {
  flask: Truck,
  scale: Scale,
  boxes: Boxes,
  pump: Waypoints,
  award: BadgeCheck,
  receipt: ReceiptText,
} as const

/** A row of reasons to trust Stonemix, shown under every hero. */
export function TrustBar() {
  return (
    <section aria-label="Why customers choose Stonemix" className="border-b border-black/8 bg-white text-graphite">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-8 px-4 py-10 sm:px-8 md:grid-cols-3 xl:grid-cols-6 xl:py-12">
        {TRUST_POINTS.map((point, i) => {
          const Icon = ICONS[point.icon]
          return (
            <Reveal as="li" key={point.title} from="up" delay={i * 0.06} className="flex flex-col items-start gap-3">
              <span className="grid size-12 place-items-center rounded-full bg-navy text-white shadow-[0_8px_20px_-8px_rgb(15_48_80/0.6)]">
                <Icon aria-hidden className="size-5.5" strokeWidth={1.8} />
              </span>
              <span className="text-[15px] leading-tight font-semibold text-navy">{point.title}</span>
              <span className="text-[13px] leading-[1.5] text-graphite/70">{point.body}</span>
            </Reveal>
          )
        })}
      </ul>
    </section>
  )
}
