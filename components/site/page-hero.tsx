import Image from "next/image"
import { Phone } from "lucide-react"

import { Reveal } from "@/components/motion/reveal"
import { Typewriter } from "@/components/motion/text-effects"
import { ASSETS, CONTACT } from "@/lib/site"
import { BookingForm, type BookingFormProps } from "./booking-form"
import { WhatsAppIcon } from "./social-icons"

type PageHeroProps = {
  eyebrow: string
  title: React.ReactNode
  intro: React.ReactNode
  /** Short checklist under the intro. */
  points?: readonly string[]
  form?: BookingFormProps
}

/*
 * Hero for the inner pages: copy and contact buttons on the left, the quote
 * form on the right (stacked on small screens), over the Stonemix truck photo.
 */
export function PageHero({ eyebrow, title, intro, points, form }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-[#1d2227] text-white">
      <Image
        src={ASSETS.pourPhoto}
        alt=""
        fill
        priority
        unoptimized
        sizes="100vw"
        className="-z-20 object-cover object-[40%_50%]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(10_20_30/0.88),rgb(10_20_30/0.6)_55%,rgb(10_20_30/0.35))]"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pt-36 pb-14 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:gap-16 lg:pt-48 lg:pb-20">
        <div>
          <Typewriter
            as="p"
            text={eyebrow}
            speed={45}
            className="text-xs font-semibold tracking-[0.12em] text-white/80 uppercase"
          />
          <Reveal
            as="h1"
            from="left"
            delay={0.1}
            className="mt-4 text-4xl leading-[1.02] font-extrabold tracking-[-0.02em] uppercase sm:text-5xl xl:text-6xl"
          >
            {title}
          </Reveal>
          <Reveal as="p" from="left" delay={0.2} className="mt-6 max-w-xl text-base leading-[1.6] text-white/90 sm:text-lg">
            {intro}
          </Reveal>

          {points && (
            <Reveal as="ul" from="left" delay={0.3} className="mt-6 grid gap-2.5 text-[15px] sm:grid-cols-2">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span aria-hidden className="mt-1.5 size-2 shrink-0 rounded-full bg-accent-red" />
                  {point}
                </li>
              ))}
            </Reveal>
          )}

          <Reveal from="left" delay={0.4} className="mt-8 flex flex-wrap gap-3">
            <a
              href={CONTACT.phoneHref}
              className="inline-flex h-12 items-center gap-3 rounded-sm bg-accent-red px-5 text-sm font-semibold text-white transition-colors hover:bg-[#c9301f]"
            >
              <Phone aria-hidden className="size-4 fill-current stroke-none" />
              Call {CONTACT.phone}
            </a>
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-3 rounded-sm border border-white/40 bg-white/10 px-5 text-sm font-semibold backdrop-blur-sm transition-colors hover:border-white hover:bg-white/15"
            >
              <WhatsAppIcon className="size-5 text-[#25D366]" />
              WhatsApp us
            </a>
          </Reveal>
        </div>

        {/* The form is sized in design px, like on the home page. */}
        <Reveal from="right" delay={0.2} className="lg:[--spacing:var(--u)]">
          <BookingForm {...form} />
        </Reveal>
      </div>
    </section>
  )
}
