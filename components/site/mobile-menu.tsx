"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronDown, MenuIcon, Phone } from "lucide-react"

import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { AREAS, CONTACT, NAV_LINKS, SERVICES } from "@/lib/site"
import { CtaLink } from "./cta-link"
import { WhatsAppIcon } from "./social-icons"

export function MobileMenu({ className }: { className?: string }) {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className={className} aria-label="Open menu">
        <MenuIcon className="size-6" />
      </SheetTrigger>
      <SheetContent side="right" className="gap-0 overflow-y-auto bg-white p-6 pt-16">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <ul className="flex flex-col">
          {NAV_LINKS.map((link) => {
            const sub =
              link.href === "/services"
                ? [...SERVICES.map((s) => ({ href: `/services/${s.slug}`, label: s.title })), { href: "/services", label: "All services →" }]
                : link.href === "/areas"
                  ? [...AREAS.map((a) => ({ href: `/areas/${a.slug}`, label: a.name })), { href: "/areas", label: "All areas →" }]
                  : null
            return (
              <li key={link.href} className="border-b border-black/10">
                {sub ? (
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-sm font-medium tracking-[0.01em] text-ink uppercase [&::-webkit-details-marker]:hidden">
                      {link.label}
                      <ChevronDown aria-hidden className="size-4 transition-transform group-open:rotate-180" />
                    </summary>
                    <ul className={`grid gap-x-3 pb-3 ${link.href === "/areas" ? "grid-cols-2" : ""}`}>
                      {sub.map((s) => (
                        <li key={s.href}>
                          <Link
                            href={s.href}
                            onClick={() => setOpen(false)}
                            className="block py-2 text-sm text-ink/75 transition-colors hover:text-accent-red"
                          >
                            {s.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-4 text-sm font-medium tracking-[0.01em] text-ink uppercase"
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            )
          })}
        </ul>
        <CtaLink href="/#contact" className="mt-8 w-full">
          Get a quote
        </CtaLink>
        <div className="mt-6 flex flex-col gap-3 text-sm font-semibold text-navy">
          <a href={CONTACT.phoneHref} className="inline-flex items-center gap-3 text-base font-bold text-accent-red">
            <Phone aria-hidden className="size-4 fill-current stroke-none" />
            Call {CONTACT.phone}
          </a>
          <a
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3"
          >
            <WhatsAppIcon className="size-4 text-[#25D366]" />
            WhatsApp {CONTACT.phone}
          </a>
        </div>
      </SheetContent>
    </Sheet>
  )
}
