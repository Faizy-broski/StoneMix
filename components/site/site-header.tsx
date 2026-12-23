import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ChevronDown, MapPin, Phone } from "lucide-react"

import { AREA_TIERS, AREAS, ASSETS, CONTACT, NAV_LINKS, SERVICES } from "@/lib/site"
import { CtaLink } from "./cta-link"
import { MobileMenu } from "./mobile-menu"
import { WhatsAppIcon } from "./social-icons"

const TIERS = [1, 2, 3] as const

const navLabel =
  "inline-flex items-center gap-6 py-20 text-[length:max(11px,calc(var(--u)*12))] leading-none font-medium tracking-[0.01em] text-ink uppercase transition-colors hover:text-accent-red group-hover:text-accent-red"

// Dropdown panel: hidden until its menu item is hovered or holds focus.
const panel =
  "invisible absolute top-full z-50 translate-y-8 pt-6 opacity-0 transition duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100"
const card =
  "rounded-[calc(var(--u)*10)] border border-black/5 bg-white p-14 shadow-[0_18px_50px_-12px_rgb(15_48_80/0.35)]"
const subLink =
  "block rounded-[calc(var(--u)*6)] px-14 py-10 text-[length:max(13px,calc(var(--u)*14))] leading-tight text-ink transition-colors hover:bg-navy/6 hover:text-accent-red"
const allLink =
  "mt-10 flex items-center justify-between gap-10 border-t border-black/10 px-14 pt-14 text-[length:max(12px,calc(var(--u)*13))] font-semibold text-navy uppercase transition-colors hover:text-accent-red"

// Desktop sizes are in design px (1440 frame): `--spacing: var(--u)` at lg.
export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 lg:[--spacing:var(--u)]">
      {/* Contact bar: the phone number and WhatsApp on every page. */}
      <div className="bg-navy text-white">
        <div className="mx-auto flex h-9 items-center justify-between gap-4 px-4 text-xs font-medium lg:h-40 lg:max-w-1309 lg:px-0 lg:text-[length:max(12px,calc(var(--u)*13))]">
          <p className="hidden sm:block">
            Free, no-obligation quotes &middot; Concrete mixed fresh on site
          </p>
          <div className="flex w-full items-center justify-between gap-5 sm:w-auto sm:justify-end">
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-accent-red px-3 py-1 font-bold text-white transition-colors hover:bg-[#c9301f] lg:px-12 lg:py-4"
            >
              <Phone aria-hidden className="size-3.5 fill-current stroke-none" />
              <span className="sr-only">Call </span>
              {CONTACT.phone}
            </a>
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-opacity hover:opacity-80"
            >
              <WhatsAppIcon className="size-4 text-[#25D366]" />
              WhatsApp us
            </a>
          </div>
        </div>
      </div>

      <nav
        aria-label="Main"
        className="relative mx-4 mt-3 flex h-16 items-center justify-between rounded-lg bg-white pr-3 pl-4 shadow-[0_8px_30px_-10px_rgb(15_48_80/0.35)] lg:mx-auto lg:mt-14 lg:h-70 lg:max-w-1309 lg:rounded-[calc(var(--u)*8)] lg:pr-16.5 lg:pl-30.5"
      >
        <ul className="hidden lg:flex lg:items-center lg:gap-32">
          {NAV_LINKS.map((link) => {
            if (link.href === "/services")
              return (
                <li key={link.href} className="group relative">
                  <Link href={link.href} className={navLabel}>
                    {link.label}
                    <ChevronDown aria-hidden className="size-[max(12px,calc(var(--u)*13))] transition-transform group-hover:rotate-180" />
                  </Link>
                  <div className={`${panel} -left-14 w-300`}>
                    <ul className={card}>
                      {SERVICES.map((s) => (
                        <li key={s.slug}>
                          <Link href={`/services/${s.slug}`} className={subLink}>
                            {s.title}
                          </Link>
                        </li>
                      ))}
                      <li>
                        <Link href="/services" className={allLink}>
                          All services <ArrowRight aria-hidden className="size-14" />
                        </Link>
                      </li>
                    </ul>
                  </div>
                </li>
              )

            if (link.href === "/areas")
              return (
                // Not `relative`: the mega menu spans the whole nav bar.
                <li key={link.href} className="group">
                  <Link href={link.href} className={navLabel}>
                    {link.label}
                    <ChevronDown aria-hidden className="size-[max(12px,calc(var(--u)*13))] transition-transform group-hover:rotate-180" />
                  </Link>
                  <div className={`${panel} inset-x-0`}>
                    <div className={card}>
                      <div className="grid grid-cols-3 gap-24">
                        {TIERS.map((tier) => (
                          <div key={tier}>
                            <p className="px-14 pb-8 text-[length:max(11px,calc(var(--u)*11))] font-semibold tracking-[0.08em] text-accent-red uppercase">
                              {AREA_TIERS[tier]}
                            </p>
                            <ul className="grid grid-cols-2">
                              {AREAS.filter((a) => a.tier === tier).map((a) => (
                                <li key={a.slug}>
                                  <Link href={`/areas/${a.slug}`} className={`${subLink} flex items-center gap-8 py-8`}>
                                    <MapPin aria-hidden className="size-13 shrink-0 text-accent-red" />
                                    {a.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      <Link href="/areas" className={allLink}>
                        All areas we cover <ArrowRight aria-hidden className="size-14" />
                      </Link>
                    </div>
                  </div>
                </li>
              )

            return (
              <li key={link.href}>
                <Link href={link.href} className={navLabel}>
                  {link.label}
                </Link>
              </li>
            )
          })}
        </ul>

        <Link
          href="/"
          aria-label="Stonemix home"
          className="block lg:absolute lg:top-4 lg:left-1/2 lg:-translate-x-1/2"
        >
          <Image
            src={ASSETS.logo}
            alt="Stonemix — From stone to strength"
            width={134}
            height={63}
            className="block h-auto w-26 lg:w-134"
            unoptimized={ASSETS.logo.endsWith(".svg")}
            loading="eager"
          />
        </Link>

        <div className="hidden lg:flex lg:items-center lg:gap-24">
          <a
            href={CONTACT.phoneHref}
            className="inline-flex items-center gap-8 text-[length:max(14px,calc(var(--u)*17))] font-bold text-accent-red transition-colors hover:text-[#c9301f]"
          >
            <span className="grid size-34 place-items-center rounded-full bg-accent-red text-white">
              <Phone aria-hidden className="size-[max(13px,calc(var(--u)*15))] fill-current stroke-none" />
            </span>
            {CONTACT.phone}
          </a>
          <CtaLink href="/#contact">Get a quote</CtaLink>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <a
            href={CONTACT.phoneHref}
            aria-label={`Call ${CONTACT.phone}`}
            className="inline-flex size-10 items-center justify-center rounded-full bg-accent-red text-white"
          >
            <Phone aria-hidden className="size-4.5 fill-current stroke-none" />
          </a>
          <MobileMenu className="inline-flex size-10 items-center justify-center rounded-sm text-navy" />
        </div>
      </nav>
    </header>
  )
}
