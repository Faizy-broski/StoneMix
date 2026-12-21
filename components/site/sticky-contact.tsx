import { Phone } from "lucide-react"

import { CONTACT } from "@/lib/site"
import { WhatsAppIcon } from "./social-icons"

export function StickyContact() {
  return (
    <div className="fixed right-5 bottom-5 z-50 flex flex-col gap-3">
      <a
        href={CONTACT.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp ${CONTACT.phone}`}
        className="flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
      >
        <WhatsAppIcon className="size-7" />
      </a>
      <a
        href={CONTACT.phoneHref}
        aria-label={`Call ${CONTACT.phone}`}
        className="flex size-14 items-center justify-center rounded-full bg-navy text-white shadow-lg transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
      >
        <Phone aria-hidden className="size-6 fill-current stroke-none" />
      </a>
    </div>
  )
}
