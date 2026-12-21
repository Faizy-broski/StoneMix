import type { Metadata } from "next"
import Image from "next/image"
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react"

import { Reveal } from "@/components/motion/reveal"
import { AreasSection } from "@/components/site/areas-section"
import { FaqSection } from "@/components/site/faq-section"
import { HowItWorks } from "@/components/site/how-it-works"
import { PageHero } from "@/components/site/page-hero"
import { PageShell } from "@/components/site/page-shell"
import { WhatsAppIcon } from "@/components/site/social-icons"
import { ASSETS, CONTACT, type Faq } from "@/lib/site"

export const metadata: Metadata = {
  title: "Contact Stonemix | Call or WhatsApp 07865 395111",
  description:
    "Get a free concrete quote from Stonemix. Call or WhatsApp 07865 395111, email us, or send your job details online. Volumetric concrete across Surrey and south-west London.",
  alternates: { canonical: "/contact" },
}

const CHANNELS = [
  {
    label: "Call us",
    value: CONTACT.phone,
    note: "The quickest way to book or get a price.",
    href: CONTACT.phoneHref,
    icon: <Phone aria-hidden className="size-6 fill-current stroke-none" />,
    tone: "bg-accent-red text-white",
  },
  {
    label: "WhatsApp",
    value: CONTACT.phone,
    note: "Send photos of the site and access for a quick quote.",
    href: CONTACT.whatsappHref,
    external: true,
    icon: <WhatsAppIcon className="size-6" />,
    tone: "bg-[#25D366] text-white",
  },
  {
    label: "Email",
    value: CONTACT.email,
    note: "Drawings, specifications and larger enquiries.",
    href: `mailto:${CONTACT.email}`,
    icon: <Mail aria-hidden className="size-6" />,
    tone: "bg-navy text-white",
  },
  {
    label: "Based in",
    value: "Shepperton, TW17",
    note: "Covering Surrey, Middlesex and south-west London.",
    href: "/areas",
    icon: <MapPin aria-hidden className="size-6" />,
    tone: "bg-stone/40 text-graphite",
  },
] as const

const CONTACT_FAQS: readonly Faq[] = [
  {
    question: "What should I include in a quote request?",
    answer:
      "The job (for example a driveway, footings or a slab), a rough size or volume, the postcode, and any access limits. Photos of the site and the route to the pour help us price it accurately.",
  },
  {
    question: "How do I work out how much concrete I need?",
    answer:
      "Multiply length × width × depth in metres to get cubic metres. If you're not sure, send us the measurements and we'll work it out. With volumetric supply you only pay for what is actually mixed.",
  },
  {
    question: "Do you deliver to my area?",
    answer:
      "We're based in Shepperton and cover Surrey, Middlesex and south-west London. See the areas list below, or call us if your postcode isn't on it.",
  },
  {
    question: "Can you advise on which mix I need?",
    answer: "Yes. Tell us what the concrete is for and we'll recommend the right strength and mix for the job.",
  },
]

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Contact Stonemix"
        title={
          <>
            Let&apos;s talk about <span className="text-stone">your pour.</span>
          </>
        }
        intro="Call, WhatsApp or send us the details of your job. Tell us what you're building, roughly how much concrete you need and where, and we'll come back with a clear, no-obligation price."
        points={["Free, no-obligation quotes", "Advice on mix and quantity", "Concrete mixed fresh on site", "Pumping available"]}
        form={{ source: "Contact page" }}
      />

      <section aria-labelledby="channels-title" className="relative bg-white text-graphite">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-8 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end">
            <div>
              <Reveal as="p" from="left" className="flex items-center gap-3 text-[13px] tracking-[0.092em] uppercase">
                <span aria-hidden className="h-px w-8 bg-accent-red" />
                Get in touch
              </Reveal>
              <Reveal
                as="h2"
                from="left"
                delay={0.1}
                id="channels-title"
                className="mt-4 text-4xl leading-none font-semibold tracking-[-0.04em] uppercase sm:text-6xl"
              >
                Pick the easiest <span className="text-stone">way to reach us.</span>
              </Reveal>
            </div>
            <Reveal as="p" from="right" delay={0.2} className="text-base leading-[1.6] text-graphite/70">
              Whether it&apos;s a shed base or a phased site pour, you&apos;ll speak to people who mix and pour
              concrete every day.
            </Reveal>
          </div>

          <ul className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {CHANNELS.map((c, i) => (
              <Reveal as="li" key={c.label} from="up" delay={i * 0.08}>
                <a
                  href={c.href}
                  {...("external" in c ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-graphite/10 bg-[#f6f5f2] p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-transparent hover:bg-white hover:shadow-[0_24px_60px_-20px_rgb(13_40_64/0.35)]"
                >
                  <span className={`grid size-14 place-items-center rounded-xl ${c.tone} transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6`}>
                    {c.icon}
                  </span>
                  <span className="mt-8 text-[12px] tracking-[0.14em] text-graphite/60 uppercase">{c.label}</span>
                  <span className={`mt-2 font-semibold break-words text-navy ${c.value.includes("@") ? "text-[17px]" : "text-xl"}`}>{c.value}</span>
                  <span className="mt-3 text-sm leading-[1.6] text-graphite/70">{c.note}</span>
                  <ArrowUpRight
                    aria-hidden
                    className="absolute top-7 right-7 size-5 text-graphite/30 transition-all duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-red"
                  />
                  <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-accent-red transition-transform duration-500 group-hover:scale-x-100" />
                </a>
              </Reveal>
            ))}
          </ul>

          {/* Photo strip with a quick-call prompt. */}
          <Reveal from="up" delay={0.1} className="relative mt-16 overflow-hidden rounded-3xl">
            <Image
              src={ASSETS.truckDriveway}
              alt="A Stonemix volumetric concrete truck on site"
              width={1448}
              height={1086}
              unoptimized
              className="h-80 w-full object-cover object-[50%_60%] sm:h-96"
            />
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_right,rgb(10_22_34/0.92),rgb(10_22_34/0.55)_55%,transparent)]" />
            <div className="absolute inset-0 flex flex-col justify-center gap-5 p-8 text-white sm:p-12">
              <p className="max-w-md text-3xl leading-[1.05] font-semibold tracking-[-0.03em] uppercase sm:text-4xl">
                Need concrete this week?
              </p>
              <p className="max-w-sm text-white/80">Call now and we&apos;ll check the next available slot for your postcode.</p>
              <a
                href={CONTACT.phoneHref}
                className="inline-flex h-12 w-fit items-center gap-3 rounded-sm bg-accent-red px-5 text-sm font-semibold transition-colors hover:bg-[#c9301f]"
              >
                <Phone aria-hidden className="size-4 fill-current stroke-none" />
                Call {CONTACT.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <HowItWorks />
      <AreasSection title="Where we deliver" />
      <FaqSection faqs={CONTACT_FAQS} />
    </PageShell>
  )
}
