import { Phone } from "lucide-react"

import { Reveal } from "@/components/motion/reveal"
import { CONTACT } from "@/lib/site"
import { WhatsAppIcon } from "./social-icons"

/** Closing call to action: call, WhatsApp, or jump back to the form. */
export function CtaBand({ title = "Ready to pour?", formHref = "#contact" }: { title?: string; formHref?: string }) {
  return (
    <section aria-label="Contact Stonemix" className="bg-accent-red text-white">
      <Reveal
        from="up"
        className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 sm:px-8 lg:flex-row lg:items-center"
      >
        <div>
          <h2 className="text-3xl font-bold tracking-[-0.02em] uppercase sm:text-4xl">{title}</h2>
          <p className="mt-2 text-white/90">Free, no-obligation quotes. Call, WhatsApp or send us your job.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={CONTACT.phoneHref}
            className="inline-flex h-12 items-center gap-3 rounded-sm bg-white px-5 text-sm font-semibold text-navy transition-colors hover:bg-white/90"
          >
            <Phone aria-hidden className="size-4 fill-current stroke-none" />
            {CONTACT.phone}
          </a>
          <a
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-3 rounded-sm bg-[#25D366] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1fb858]"
          >
            <WhatsAppIcon className="size-5" />
            WhatsApp
          </a>
          <a
            href={formHref}
            className="inline-flex h-12 items-center rounded-sm border border-white/60 px-5 text-sm font-semibold uppercase transition-colors hover:bg-white/10"
          >
            Get a quote
          </a>
        </div>
      </Reveal>
    </section>
  )
}
