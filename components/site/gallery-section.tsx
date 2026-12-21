import Image from "next/image"

import { Reveal } from "@/components/motion/reveal"
import { SplitChars } from "@/components/motion/text-effects"
import { GALLERY } from "@/lib/site"

/*
 * The photos run in an endless strip: the track holds the list twice and
 * slides by one copy (the trailing padding matches the gap, so both halves
 * are exactly equal and the loop is seamless). Hover pauses it; reduced
 * motion stops it and lets the strip scroll by hand instead.
 */
export function GallerySection() {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="overflow-hidden bg-[#0a1622] text-white"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-6 px-4 pt-20 sm:px-8 lg:pt-28">
        <div>
          <Reveal
            as="p"
            from="up"
            className="flex items-center gap-3 text-[12px] tracking-[0.25em] text-white/60 uppercase"
          >
            <span className="h-px w-8 bg-red-500" />
            On site with Stonemix
          </Reveal>
          <SplitChars
            id="gallery-title"
            className="mt-4 text-[15vw] leading-[0.85] font-semibold tracking-[-0.04em] uppercase sm:text-7xl lg:text-[7.5rem]"
          >
            Gallery<span className="text-red-500">.</span>
          </SplitChars>
        </div>
        <p className="max-w-xs text-sm leading-relaxed text-white/60">
          Our trucks, our pours, our sites.
        </p>
      </div>

      <div className="mt-12 pb-20 motion-reduce:overflow-x-auto lg:mt-16 lg:pb-28">
        <ul className="flex w-max animate-marquee gap-4 pr-4 hover:[animation-play-state:paused] motion-reduce:animate-none lg:gap-6 lg:pr-6">
          {[...GALLERY, ...GALLERY].map((item, i) => (
            <li
              key={i}
              aria-hidden={i >= GALLERY.length}
              className="group relative aspect-4/3 w-[75vw] shrink-0 overflow-hidden rounded-2xl sm:w-[45vw] lg:w-105"
            >
              <Image
                src={item.image}
                alt={i >= GALLERY.length ? "" : item.alt}
                fill
                unoptimized
                sizes="(min-width: 1024px) 420px, 75vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span
                aria-hidden
                className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
              <p
                aria-hidden
                className="absolute right-5 bottom-4 left-5 translate-y-2 text-sm font-medium text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
              >
                {item.alt}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
