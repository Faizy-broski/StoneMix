import Image from "next/image"
import Link from "next/link"
import { Phone } from "lucide-react"

import { ASSETS, CONTACT, NAV_LINKS } from "@/lib/site"
import { CtaLink } from "./cta-link"
import { MobileMenu } from "./mobile-menu"
import { WhatsAppIcon } from "./social-icons"

// Desktop sizes are in design px (1440 frame): `--spacing: var(--u)` at lg.
export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-40 lg:[--spacing:var(--u)]">
      {/* Contact bar: the phone number and WhatsApp on every page. */}
      <div className="bg-navy text-white">
        <div className="mx-auto flex h-9 items-center justify-between gap-4 px-4 text-xs font-medium lg:h-40 lg:max-w-1309 lg:px-0 lg:text-[length:max(12px,calc(var(--u)*13))]">
          <p className="hidden sm:block">
            Free, no-obligation quotes &middot; Concrete mixed fresh on site
          </p>
          <div className="flex w-full items-center justify-between gap-5 sm:w-auto sm:justify-end">
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center gap-2 transition-opacity hover:opacity-80"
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
        className="relative mx-4 mt-3 flex h-16 items-center justify-between rounded-lg bg-white pr-3 pl-4 lg:mx-auto lg:mt-14 lg:h-70 lg:max-w-1309 lg:rounded-[calc(var(--u)*8)] lg:pr-16.5 lg:pl-30.5"
      >
        <ul className="hidden lg:flex lg:items-center lg:gap-32">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-[length:max(11px,calc(var(--u)*12))] leading-none font-medium tracking-[0.01em] text-ink uppercase transition-colors hover:text-navy"
              >
                {link.label}
              </Link>
            </li>
          ))}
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
            className="inline-flex items-center gap-8 text-[length:max(13px,calc(var(--u)*15))] font-semibold text-navy transition-colors hover:text-navy-hover"
          >
            <span className="grid size-32 place-items-center rounded-full bg-navy/8">
              <Phone aria-hidden className="size-[max(13px,calc(var(--u)*14))] fill-current stroke-none" />
            </span>
            {CONTACT.phone}
          </a>
          <CtaLink href="/#contact">Get a quote</CtaLink>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <a
            href={CONTACT.phoneHref}
            aria-label={`Call ${CONTACT.phone}`}
            className="inline-flex size-10 items-center justify-center rounded-sm text-navy"
          >
            <Phone aria-hidden className="size-5 fill-current stroke-none" />
          </a>
          <MobileMenu className="inline-flex size-10 items-center justify-center rounded-sm text-navy" />
        </div>
      </nav>
    </header>
  )
}
