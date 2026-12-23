"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { useReducedMotion } from "framer-motion"

import type { Review } from "@/lib/site"
import { ReviewCard } from "./review-card"

const STEP_MS = 4000

/*
 * An endless, auto-advancing row of review cards. The list is rendered twice;
 * before each step, if the row has scrolled into the second copy it is moved
 * back by one copy's width without animation, so the loop never visibly
 * jumps. Hover, focus or touch pauses it; reduced motion turns autoplay off.
 */
export function ReviewsCarousel({ reviews }: { reviews: readonly Review[] }) {
  const row = useRef<HTMLUListElement>(null)
  const reduce = useReducedMotion()
  const [paused, setPaused] = useState(false)

  // Width of one copy of the list: where the first duplicate starts.
  const copyWidth = () => {
    const el = row.current
    const dup = el?.children[reviews.length] as HTMLElement | undefined
    const first = el?.children[0] as HTMLElement | undefined
    return dup && first ? dup.offsetLeft - first.offsetLeft : 0
  }

  const step = (dir: 1 | -1) => {
    const el = row.current
    const card = el?.firstElementChild as HTMLElement | null
    const half = copyWidth()
    if (!el || !card || !half) return
    // Re-centre instantly onto the matching card in the other copy.
    if (dir === 1 && el.scrollLeft >= half - 2) el.scrollLeft -= half
    if (dir === -1 && el.scrollLeft <= 2) el.scrollLeft += half
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0
    el.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: "smooth" })
  }

  useEffect(() => {
    if (paused || reduce) return
    const id = setInterval(() => step(1), STEP_MS)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused, reduce])

  return (
    <div
      className="relative min-w-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      <ul
        ref={row}
        aria-label="Customer reviews"
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {[...reviews, ...reviews].map((review, i) => (
          <li
            key={i}
            // The loop often rests on the second copy, so it must stay clickable:
            // hidden from screen readers and the tab order, but not inert.
            aria-hidden={i >= reviews.length || undefined}
            className="w-[85%] shrink-0 snap-start sm:w-[calc((100%-1rem)/2)] xl:w-[calc((100%-2rem)/3)]"
          >
            <ReviewCard review={review} duplicate={i >= reviews.length} />
          </li>
        ))}
      </ul>

      {(
        [
          [-1, "Previous review", ChevronLeft, "-left-4"],
          [1, "Next review", ChevronRight, "-right-4"],
        ] as const
      ).map(([dir, label, Icon, side]) => (
        <button
          key={dir}
          type="button"
          aria-label={label}
          onClick={() => step(dir)}
          className={`absolute top-1/2 z-10 hidden size-10 -translate-y-1/2 place-items-center rounded-full bg-white text-[#3c4043] shadow-[0_1px_4px_rgb(0_0_0/0.2)] transition-colors hover:bg-[#f8f9fa] sm:grid ${side}`}
        >
          <Icon className="size-5" />
        </button>
      ))}
    </div>
  )
}
