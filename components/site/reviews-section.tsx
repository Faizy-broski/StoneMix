import { Poppins } from "next/font/google"

import { Reveal } from "@/components/motion/reveal"
import { Typewriter } from "@/components/motion/text-effects"
import { GOOGLE_PROFILE, REVIEWS } from "@/lib/site"
import { cn } from "@/lib/utils"
import { GoogleWordmark, Stars } from "./google-marks"
import { ReviewsCarousel } from "./reviews-carousel"

/*
 * Placeholder reviews (see REVIEWS in lib/site.ts) are only shown while
 * developing. In production only real reviews render, and the section is
 * left out entirely until there are some. The Google summary only shows once
 * GOOGLE_PROFILE holds the real rating and count.
 */
// The review-widget look (as on Google review embeds).
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] })

const VISIBLE = REVIEWS.filter((review) => !review.placeholder || process.env.NODE_ENV !== "production")

const verdict = (rating: number) =>
  rating >= 4.5 ? "Excellent" : rating >= 4 ? "Very good" : rating >= 3 ? "Good" : "Rated"

export function ReviewsSection() {
  if (VISIBLE.length === 0) return null
  const { rating, count, url } = GOOGLE_PROFILE
  const showSummary = rating > 0 && count > 0

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="bg-[#f2f2f2] text-graphite">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-8 lg:py-24">
        <Reveal as="p" from="up" className="flex items-center justify-center gap-4 text-sm font-semibold tracking-[0.12em] text-navy uppercase">
          <span aria-hidden className="h-px w-16 border-t border-dashed border-graphite/40 sm:w-40 lg:w-96" />
          Testimonials
          <span aria-hidden className="h-px w-16 border-t border-dashed border-graphite/40 sm:w-40 lg:w-96" />
        </Reveal>
        <Typewriter
          as="h2"
          id="reviews-title"
          delay={0.2}
          text="What our customers say"
          className="mt-5 block text-center text-4xl leading-none font-bold tracking-[-0.02em] text-navy uppercase sm:text-5xl"
        />

        <div
          className={cn(
            poppins.className,
            showSummary ? "mt-14 grid items-center gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12" : "mt-14"
          )}
        >
          {showSummary && (
            <Reveal from="left" className="flex flex-col items-center text-center">
              <p className="text-[30px] leading-none font-semibold text-black uppercase">{verdict(rating)}</p>
              <Stars rating={rating} className="mt-4 text-[42px]" />
              <p className="mt-2 text-[18px] text-black">
                Based on <strong className="font-semibold">{count} reviews</strong>
              </p>
              {url ? (
                <a href={url} target="_blank" rel="noopener" className="mt-2 transition-opacity hover:opacity-80">
                  <GoogleWordmark />
                  <span className="sr-only"> (see all reviews on Google)</span>
                </a>
              ) : (
                <GoogleWordmark className="mt-2" />
              )}
            </Reveal>
          )}

          <Reveal from="right" delay={0.15} className="min-w-0">
            <ReviewsCarousel reviews={VISIBLE} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
