import { cn } from "@/lib/utils"

/** The four-colour Google "G". */
export function GoogleG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={cn("size-6", className)}>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  )
}

/** "Google" in its brand colours. */
export function GoogleWordmark({ className }: { className?: string }) {
  return (
    <span
      aria-label="Google"
      className={cn("inline-flex text-4xl font-medium tracking-[-0.03em]", className)}
    >
      <span aria-hidden className="text-[#4285F4]">G</span>
      <span aria-hidden className="text-[#EA4335]">o</span>
      <span aria-hidden className="text-[#FBBC05]">o</span>
      <span aria-hidden className="text-[#4285F4]">g</span>
      <span aria-hidden className="text-[#34A853]">l</span>
      <span aria-hidden className="text-[#EA4335]">e</span>
    </span>
  )
}

/** Five stars, filled to `rating` (fractions shown as part-filled). Size with font-size. */
export function Stars({ rating, className }: { rating: number; className?: string }) {
  return (
    <span role="img" aria-label={`Rated ${rating} out of 5`} className={cn("inline-flex gap-[0.04em]", className)}>
      {Array.from({ length: 5 }, (_, i) => {
        const fill = Math.max(0, Math.min(1, rating - i))
        return (
          <span key={i} aria-hidden className="relative inline-block size-[1em]">
            <StarShape className="absolute inset-0 text-[#e0e0e0]" />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <StarShape className="text-[#f6bb06]" />
            </span>
          </span>
        )
      })}
    </span>
  )
}

// The rounded five-point star Google uses for ratings.
function StarShape({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("size-[1em] fill-current", className)}>
      <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
    </svg>
  )
}

/** Blue "verified" seal, shown after the stars on reviews taken from Google. */
export function VerifiedBadge({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" role="img" aria-label="Review from Google" className={cn("size-[1em]", className)}>
      <path
        fill="#4a8af4"
        d="m23 12-2.44-2.79.34-3.69-3.61-.82-1.89-3.2L12 2.96 8.6 1.5 6.71 4.69 3.1 5.5l.34 3.7L1 12l2.44 2.79-.34 3.7 3.61.82L8.6 22.5l3.4-1.47 3.4 1.46 1.89-3.19 3.61-.82-.34-3.69L23 12z"
      />
      <path fill="#fff" d="m10.09 16.72-3.8-3.81 1.48-1.48 2.32 2.33 5.85-5.87 1.48 1.48-7.33 7.35z" />
    </svg>
  )
}
