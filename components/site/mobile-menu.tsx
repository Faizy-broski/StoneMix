"use client"

import { useState } from "react"
import Link from "next/link"
import { MenuIcon, Phone } from "lucide-react"

import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { CONTACT, NAV_LINKS } from "@/lib/site"
import { CtaLink } from "./cta-link"
import { WhatsAppIcon } from "./social-icons"

export function MobileMenu({ className }: { className?: string }) {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className={className} aria-label="Open menu">
        <MenuIcon className="size-6" />
      </SheetTrigger>
      <SheetContent side="right" className="gap-0 bg-white p-6 pt-16">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <ul className="flex flex-col">
          {NAV_LINKS.map((link) => (
            <li key={link.href} className="border-b border-black/10">
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-4 text-sm font-medium tracking-[0.01em] text-ink uppercase"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <CtaLink href="/#contact" className="mt-8 w-full">
          Get a quote
        </CtaLink>
        <div className="mt-6 flex flex-col gap-3 text-sm font-semibold text-navy">
          <a href={CONTACT.phoneHref} className="inline-flex items-center gap-3">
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
