"use client"

import { motion } from "framer-motion"

import { TRUCK_PARTS } from "@/lib/site"

const EASE = [0.22, 1, 0.36, 1] as const

/*
 * Material lab callouts (1440 × 1000 frame): each rule draws itself from its
 * label to the truck, then a pulsing hotspot marks the part.
 */
export function TruckCallouts() {
  return (
    <svg aria-hidden viewBox="0 0 1440 1000" fill="none" className="hidden lg:inset-0 lg:block lg:size-full">
      {TRUCK_PARTS.map(({ line, dot }, i) => (
        <g key={dot.join()}>
          <motion.polyline
            points={`${line[0]},${line[2]} ${line[1]},${line[2]} ${dot[0]},${dot[1]}`}
            className="stroke-graphite/40"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.1, delay: 0.5 + i * 0.15, ease: EASE }}
          />
          <motion.g
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: 1.4 + i * 0.15 }}
            style={{ transformOrigin: `${dot[0]}px ${dot[1]}px`, transformBox: "view-box" }}
          >
            <circle cx={dot[0]} cy={dot[1]} r="5" className="fill-accent-red/25 motion-reduce:hidden">
              <animate attributeName="r" values="4;13;4" dur="2.4s" begin={`${i * 0.4}s`} repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.9;0;0.9" dur="2.4s" begin={`${i * 0.4}s`} repeatCount="indefinite" />
            </circle>
            <circle cx={dot[0]} cy={dot[1]} r="4" className="fill-white stroke-accent-red" strokeWidth="2" />
          </motion.g>
        </g>
      ))}
    </svg>
  )
}
