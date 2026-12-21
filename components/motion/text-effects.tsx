"use client"

import { motion, useInView, useReducedMotion } from "framer-motion"
import {
  Children,
  isValidElement,
  useEffect,
  useRef,
  useState,
  type ElementType,
  type ReactNode,
} from "react"

import { cn } from "@/lib/utils"

/*
 * Heading text effects. Each keeps the real text for search engines and
 * screen readers (an aria-label, or an invisible copy that also reserves the
 * final size so nothing reflows while it animates) and shows the plain text
 * when the visitor prefers reduced motion. Each plays once, on scroll-in.
 */

type Tag = "h1" | "h2" | "h3" | "p" | "span"
type Base = { as?: Tag; id?: string; className?: string; delay?: number }

const TAGS = { h1: motion.h1, h2: motion.h2, h3: motion.h3, p: motion.p, span: motion.span } as Record<
  Tag,
  ElementType
>
const EASE = [0.22, 1, 0.36, 1] as const

/** Plain strings and `<span className>text</span>` children, as styled segments. */
type Segment = { text: string; className?: string }
function segmentsOf(children: ReactNode): Segment[] {
  return Children.toArray(children).flatMap((child): Segment[] => {
    if (typeof child === "string" || typeof child === "number") return [{ text: String(child) }]
    if (isValidElement<{ className?: string; children?: ReactNode }>(child)) {
      const inner = child.props.children
      if (typeof inner === "string") return [{ text: inner, className: child.props.className }]
    }
    return []
  })
}
const plain = (segments: Segment[]) => segments.map((s) => s.text).join("")

function useStart(delay = 0) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const [go, setGo] = useState(false)
  useEffect(() => {
    if (!inView) return
    const id = setTimeout(() => setGo(true), delay * 1000)
    return () => clearTimeout(id)
  }, [inView, delay])
  return [ref, go] as const
}

function Cursor() {
  return (
    <span
      aria-hidden
      className="ml-[0.06em] inline-block h-[0.9em] w-[0.07em] translate-y-[0.12em] animate-blink bg-current"
    />
  )
}

/* ------------------------------------------------------------------ */

/**
 * Types its text out with a blinking cursor. With `words`, the text is a
 * fixed prefix and the words are typed, held, deleted and cycled forever.
 */
export function Typewriter({
  as = "span",
  id,
  className,
  delay = 0,
  text,
  words,
  speed = 55,
  hold = 1700,
  cursor = true,
}: Base & { text: string; words?: readonly string[]; speed?: number; hold?: number; cursor?: boolean }) {
  const Tag = TAGS[as]
  const reduce = useReducedMotion()
  const [ref, go] = useStart(delay)
  const [shown, setShown] = useState("")
  const [done, setDone] = useState(false)

  const longest = words ? text + [...words].sort((a, b) => b.length - a.length)[0] : text
  const label = words ? text + words[0] : text

  useEffect(() => {
    if (!go || reduce) return
    let t: ReturnType<typeof setTimeout>
    if (!words) {
      let i = 0
      const tick = () => {
        i++
        setShown(text.slice(0, i))
        if (i < text.length) t = setTimeout(tick, speed)
        else setDone(true)
      }
      t = setTimeout(tick, speed)
      return () => clearTimeout(t)
    }
    // Rotating words: type the prefix, then type / hold / delete each word.
    let w = 0
    let i = 0
    let deleting = false
    const full = () => text + words[w]
    const tick = () => {
      const target = full()
      if (!deleting) {
        i++
        setShown(target.slice(0, i))
        if (i < target.length) t = setTimeout(tick, speed)
        else {
          deleting = true
          t = setTimeout(tick, hold)
        }
      } else {
        i--
        setShown(target.slice(0, i))
        if (i > text.length) t = setTimeout(tick, speed * 0.5)
        else {
          deleting = false
          w = (w + 1) % words.length
          t = setTimeout(tick, 300)
        }
      }
    }
    t = setTimeout(tick, speed)
    return () => clearTimeout(t)
  }, [go, reduce, text, words, speed, hold])

  return (
    <Tag ref={ref} id={id} aria-label={label} className={className}>
      <span aria-hidden className="inline-grid">
        <span className="invisible col-start-1 row-start-1">{longest}</span>
        <span className="col-start-1 row-start-1">
          {reduce ? label : shown}
          {cursor && !reduce && !(done && !words) && <Cursor />}
        </span>
      </span>
    </Tag>
  )
}

/* ------------------------------------------------------------------ */

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=/<>"

/** Decodes from random characters into the text, left to right. */
export function ScrambleText({
  as = "h2",
  id,
  className,
  delay = 0,
  duration = 1300,
  children,
}: Base & { duration?: number; children: ReactNode }) {
  const Tag = TAGS[as]
  const reduce = useReducedMotion()
  const [ref, go] = useStart(delay)
  const segments = segmentsOf(children)
  const text = plain(segments)
  const [shown, setShown] = useState<string | null>(null)

  useEffect(() => {
    if (!go || reduce) return
    let frame = 0
    let start: number | null = null
    const run = (now: number) => {
      start ??= now
      const p = Math.min(1, (now - start) / duration)
      const revealed = Math.floor(p * text.length)
      setShown(
        [...text]
          .map((c, i) => (i < revealed || c === " " ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
          .join("")
      )
      if (p < 1) frame = requestAnimationFrame(run)
      else setShown(null)
    }
    frame = requestAnimationFrame(run)
    return () => cancelAnimationFrame(frame)
  }, [go, reduce, text, duration])

  // Map the current string back onto the styled segments.
  const starts = segments.map((_, i) => segments.slice(0, i).reduce((sum, s) => sum + s.text.length, 0))
  const visible = segments.map((s, i) => {
    const part = shown === null ? s.text : shown.slice(starts[i], starts[i] + s.text.length)
    return (
      <span key={i} className={s.className}>
        {part}
      </span>
    )
  })

  return (
    <Tag ref={ref} id={id} aria-label={text} className={className}>
      <span aria-hidden className="inline-grid">
        <span className="invisible col-start-1 row-start-1">
          {segments.map((s, i) => (
            <span key={i} className={s.className}>
              {s.text}
            </span>
          ))}
        </span>
        <span className={cn("col-start-1 row-start-1", !go && !reduce && "opacity-0")}>{visible}</span>
      </span>
    </Tag>
  )
}

/* ------------------------------------------------------------------ */

/** Letters flip up into place one after another, in 3D. */
export function SplitChars({
  as = "h2",
  id,
  className,
  delay = 0,
  stagger = 0.035,
  children,
}: Base & { stagger?: number; children: ReactNode }) {
  const Tag = TAGS[as]
  const segments = segmentsOf(children)
  let n = 0

  return (
    <Tag
      id={id}
      aria-label={plain(segments)}
      className={cn("[perspective:800px]", className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
    >
      {segments.map((s, si) =>
        s.text.split(/(\s+)/).map((word, wi) =>
          word.trim() ? (
            <span key={`${si}-${wi}`} aria-hidden className={cn("inline-block whitespace-nowrap", s.className)}>
              {[...word].map((ch, ci) => {
                const i = n++
                return (
                  <motion.span
                    key={ci}
                    className="inline-block origin-bottom"
                    variants={{
                      hidden: { opacity: 0, y: "0.6em", rotateX: -90 },
                      show: {
                        opacity: 1,
                        y: 0,
                        rotateX: 0,
                        transition: { delay: delay + i * stagger, duration: 0.7, ease: EASE },
                      },
                    }}
                  >
                    {ch}
                  </motion.span>
                )
              })}
            </span>
          ) : (
            <span key={`${si}-${wi}`} aria-hidden>
              {word}
            </span>
          )
        )
      )}
    </Tag>
  )
}

/* ------------------------------------------------------------------ */

/** Words come into focus from a blur, one after another. */
export function BlurWords({
  as = "h2",
  id,
  className,
  delay = 0,
  stagger = 0.09,
  children,
}: Base & { stagger?: number; children: ReactNode }) {
  const Tag = TAGS[as]
  const segments = segmentsOf(children)
  let n = 0

  return (
    <Tag
      id={id}
      aria-label={plain(segments)}
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
    >
      {segments.map((s, si) =>
        s.text.split(/(\s+)/).map((word, wi) => {
          if (!word.trim()) return <span key={`${si}-${wi}`} aria-hidden>{word}</span>
          const i = n++
          return (
            <motion.span
              key={`${si}-${wi}`}
              aria-hidden
              className={cn("inline-block", s.className)}
              variants={{
                hidden: { opacity: 0, filter: "blur(14px)", y: "0.25em" },
                show: {
                  opacity: 1,
                  filter: "blur(0px)",
                  y: 0,
                  transition: { delay: delay + i * stagger, duration: 0.9, ease: EASE },
                },
              }}
            >
              {word}
            </motion.span>
          )
        })
      )}
    </Tag>
  )
}

/* ------------------------------------------------------------------ */

/** A marker stroke sweeps in under its text. Use inside a heading. */
export function Highlight({
  children,
  className,
  markerClassName,
  delay = 0.4,
}: {
  children: ReactNode
  className?: string
  markerClassName?: string
  delay?: number
}) {
  return (
    <span className={cn("relative isolate inline-block", className)}>
      <motion.span
        aria-hidden
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ delay, duration: 0.8, ease: EASE }}
        className={cn(
          "absolute inset-x-[-0.06em] bottom-[0.06em] -z-10 h-[0.32em] origin-left -skew-x-6 rounded-[0.08em] bg-accent-red/80",
          markerClassName
        )}
      />
      {children}
    </span>
  )
}
