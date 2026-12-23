"use client"

import { useLayoutEffect, useRef, useState } from "react"

import type { Review } from "@/lib/site"
import { cn } from "@/lib/utils"
import { GoogleG, Stars, VerifiedBadge } from "./google-marks"

// Google-style avatar colours, picked from the name so each person keeps theirs.
const AVATAR = ["#5e35b1", "#004d40", "#455a64", "#ef6c00", "#3949ab", "#c2185b", "#558b2f", "#0277bd"]
const avatarColour = (name: string) =>
  AVATAR[[...name].reduce((sum, c) => sum + c.charCodeAt(0), 0) % AVATAR.length]

export function ReviewCard({ review, duplicate }: { review: Review; duplicate?: boolean }) {
  const [expanded, setExpanded] = useState(false)
  const [clamped, setClamped] = useState(false)
  const text = useRef<HTMLParagraphElement>(null)

  // Only offer "Read more" when the text is actually cut off.
  useLayoutEffect(() => {
    const el = text.current
    if (el) setClamped(el.scrollHeight > el.clientHeight + 1)
  }, [review.body])

  return (
    <figure
      className={cn(
        "flex h-full flex-col rounded-xl bg-[#f7f7f7] px-6 pt-6 pb-7 shadow-[0_1px_2px_rgb(0_0_0/0.04)]",
        review.placeholder && "outline-2 -outline-offset-2 outline-dashed outline-accent-red/50"
      )}
    >
      <figcaption className="flex items-start gap-4">
        <span
          aria-hidden
          style={{ backgroundColor: avatarColour(review.name) }}
          className="grid size-12.5 shrink-0 place-items-center rounded-full text-[22px] text-white"
        >
          {review.name.trim()[0]?.toUpperCase()}
        </span>
        <span className="min-w-0 flex-1 pt-0.5">
          <span className="block text-[17px] leading-6 font-semibold break-words text-black">{review.name}</span>
          {(review.when || review.location) && (
            <span className="block truncate text-[15px] leading-6 text-[#6b6b6b]">
              {[review.when, review.location].filter(Boolean).join(" · ")}
            </span>
          )}
        </span>
        {review.source === "google" && <GoogleG className="size-6.5 shrink-0" />}
      </figcaption>

      <div className="mt-4 flex items-center gap-1.5 text-[23px] leading-none">
        <Stars rating={review.rating} />
        {review.source === "google" && <VerifiedBadge className="text-[20px]" />}
      </div>

      <blockquote className="mt-3">
        <p
          ref={text}
          className={cn("text-[17px] leading-[1.6] text-[#111]", !expanded && "line-clamp-4")}
        >
          {review.body}
        </p>
      </blockquote>

      {(clamped || expanded) && (
        <button
          type="button"
          aria-expanded={expanded}
          tabIndex={duplicate ? -1 : undefined}
          onClick={() => setExpanded((v) => !v)}
          className="mt-3 cursor-pointer self-start text-[15px] font-medium text-[#1a73e8] transition-colors hover:text-black hover:underline"
        >
          {expanded ? "Hide" : "Read more"}
        </button>
      )}
    </figure>
  )
}
