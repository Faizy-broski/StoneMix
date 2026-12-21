"use client"

import { useRef } from "react"
import Image from "next/image"
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion"

import { ASSETS } from "@/lib/site"
import { cn } from "@/lib/utils"

/*
 * The material lab truck as a 3D showpiece, in the Figma export's 1034 × 758
 * frame. The Stonemix cutout sits at (205.5, 244), 720 wide (wheels on y ≈ 518);
 * `TRUCK_PARTS` callout dots in lib/site.ts are measured against this.
 *
 * - Scroll swings the truck round in perspective, settling side-on as the
 *   section comes into view (so the callouts line up).
 * - The pointer tilts it a few degrees; it floats gently when idle.
 * - A light sweep crosses the paintwork, masked to the truck's own outline.
 * - A perspective grid floor slides with scroll, so the truck seems to roll,
 *   and a faded reflection sits under the wheels.
 * Reduced motion keeps it still and side-on.
 */
const BOX = "absolute top-[32.19%] left-[19.87%] w-[69.63%] aspect-[1600/609]"

export function TruckFigure({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  // Swing in while the truck enters, and rest side-on (callouts aligned) once
  // its top is a third of the way down the screen.
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ["start end", "start 0.35"] })
  const progress = useSpring(enter, { stiffness: 70, damping: 22, mass: 0.6 })
  // The floor keeps sliding the whole time the truck is on screen.
  const { scrollYProgress: pass } = useScroll({ target: ref, offset: ["start end", "end start"] })

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const tiltY = useSpring(pointerX, { stiffness: 120, damping: 16 })
  const tiltX = useSpring(pointerY, { stiffness: 120, damping: 16 })

  const scrollRotateY = useTransform(progress, [0, 1], [-38, 0])
  const scrollRotateX = useTransform(progress, [0, 1], [14, 0])
  const rotateY = useTransform(() => (reduce ? 0 : scrollRotateY.get() + tiltY.get()))
  const rotateX = useTransform(() => (reduce ? 0 : scrollRotateX.get() + tiltX.get()))
  const x = useTransform(progress, [0, 1], reduce ? ["0%", "0%"] : ["18%", "0%"])
  const floorShift = useTransform(pass, [0, 1], reduce ? ["0px", "0px"] : ["0px", "-600px"])

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return
    const r = e.currentTarget.getBoundingClientRect()
    pointerX.set(((e.clientX - r.left) / r.width - 0.5) * 18)
    pointerY.set(-((e.clientY - r.top) / r.height - 0.5) * 10)
  }
  const onPointerLeave = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  const mask = {
    maskImage: `url(${ASSETS.truckSide})`,
    WebkitMaskImage: `url(${ASSETS.truckSide})`,
    maskSize: "100% 100%",
    WebkitMaskSize: "100% 100%",
  } as const

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={cn("relative aspect-[1034/758] [perspective:1600px]", className)}
    >
      {/* Showroom floor: a receding grid that slides as the page scrolls. */}
      <motion.div
        aria-hidden
        style={{ backgroundPositionX: floorShift }}
        className="absolute -inset-x-[20%] top-[66%] h-[60%] origin-top [transform:rotateX(74deg)] bg-[linear-gradient(to_right,rgb(15_48_80/0.14)_1px,transparent_1px),linear-gradient(to_bottom,rgb(15_48_80/0.14)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_at_50%_0%,black_10%,transparent_65%)]"
      />

      {/* Ground shadow */}
      <svg aria-hidden viewBox="0 0 1034 758" className="absolute inset-0 size-full">
        <defs>
          <filter id="truck-shadow" x="100" y="450" width="900" height="110" filterUnits="userSpaceOnUse">
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>
        <ellipse cx="565" cy="512" rx="360" ry="16" fill="black" opacity="0.45" filter="url(#truck-shadow)" />
      </svg>

      <motion.div
        style={{ rotateX, rotateY, x, transformStyle: "preserve-3d" }}
        className="absolute inset-0"
      >
        <motion.div
          animate={reduce ? undefined : { y: [0, -7, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className={BOX}
        >
          <Image
            src={ASSETS.truckSide}
            alt="Stonemix volumetric concrete mixer truck, side view"
            fill
            unoptimized
            sizes="(min-width: 1024px) 720px, 90vw"
            className="object-contain drop-shadow-[0_18px_24px_rgb(13_40_64/0.25)]"
          />

          {/* Light sweep across the paintwork, clipped to the truck's outline. */}
          {!reduce && (
            <motion.div
              aria-hidden
              style={mask}
              initial={{ backgroundPositionX: "-60%" }}
              animate={{ backgroundPositionX: "160%" }}
              transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 3.2, ease: "easeInOut" }}
              className="absolute inset-0 bg-[linear-gradient(105deg,transparent_0%,rgb(255_255_255/0.55)_50%,transparent_100%)] bg-[size:35%_100%] bg-no-repeat mix-blend-soft-light"
            />
          )}

          {/* Reflection on the floor. */}
          <div aria-hidden className="absolute inset-x-0 top-[94%] h-full -scale-y-100 opacity-25 [mask-image:linear-gradient(to_top,black_0%,transparent_30%)]">
            <Image src={ASSETS.truckSide} alt="" fill unoptimized sizes="720px" className="object-contain" />
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
