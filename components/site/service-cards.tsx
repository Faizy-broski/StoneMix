import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { Reveal } from "@/components/motion/reveal"
import { SERVICES } from "@/lib/site"

/** Grid of service cards, each linking to its page. */
export function ServiceCards({ exclude, title = "Our services" }: { exclude?: string; title?: string }) {
  const services = SERVICES.filter((s) => s.slug !== exclude)

  return (
    <section aria-labelledby="service-cards-title" className="bg-white text-graphite">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-8 lg:py-24">
        <Reveal
          as="h2"
          from="left"
          id="service-cards-title"
          className="text-4xl leading-none font-semibold tracking-[-0.04em] uppercase sm:text-5xl"
        >
          {title}
        </Reveal>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal as="li" key={service.slug} from="up" delay={(i % 3) * 0.1}>
              <Link
                href={`/services/${service.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-black/8 bg-[#f6f5f2] transition-shadow hover:shadow-[0_16px_40px_-20px_rgb(15_48_80/0.5)]"
              >
                <span className="relative block aspect-[16/9] overflow-hidden bg-[#0d2840]">
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    unoptimized
                    sizes="(min-width: 1024px) 400px, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </span>
                <span className="flex flex-1 flex-col p-6">
                  <span className="flex items-start justify-between gap-4">
                    <span className="text-xl font-semibold text-navy">{service.title}</span>
                    <ArrowUpRight
                      aria-hidden
                      className="size-5 shrink-0 text-navy transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                  <span className="mt-2 text-[15px] leading-[1.6] text-graphite/75">{service.short}</span>
                  <span className="mt-4 text-xs tracking-[0.08em] text-graphite/50 uppercase">
                    {service.tags.join(" / ")}
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
