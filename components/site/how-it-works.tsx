import { Reveal } from "@/components/motion/reveal"
import { Highlight } from "@/components/motion/text-effects"
import { HOW_IT_WORKS } from "@/lib/site"

export function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="bg-[#f6f5f2] text-graphite">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-8 lg:py-24">
        <Reveal as="p" from="up" className="text-center text-[13px] tracking-[0.092em] uppercase">
          How it works
        </Reveal>
        <Reveal
          as="h2"
          from="up"
          delay={0.1}
          id="how-title"
          className="mt-4 text-center text-4xl leading-none font-semibold tracking-[-0.04em] uppercase sm:text-5xl"
        >
          Booking is <Highlight className="text-graphite" markerClassName="bg-accent-red/35">simple.</Highlight>
        </Reveal>

        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {HOW_IT_WORKS.map((step, i) => (
            <Reveal
              as="li"
              key={step.title}
              from="up"
              delay={i * 0.12}
              className="relative rounded-2xl bg-white p-8 shadow-[0_2px_16px_rgb(0_0_0/0.06)]"
            >
              <span className="grid size-12 place-items-center rounded-full bg-navy text-lg font-bold text-white">
                {i + 1}
              </span>
              <h3 className="mt-5 text-xl font-semibold text-navy">{step.title}</h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-graphite/75">{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
