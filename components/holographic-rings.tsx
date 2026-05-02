"use client"

import { motion } from "framer-motion"

interface HolographicRingsProps {
  className?: string
  size?: "sm" | "md" | "lg"
  color?: "cyan" | "purple" | "blue" | "mixed"
}

const sizeMap = {
  sm: { outer: 80, gap: 8 },
  md: { outer: 120, gap: 12 },
  lg: { outer: 180, gap: 16 },
}

const colorMap = {
  cyan: ["rgb(0, 210, 211)", "rgb(0, 180, 255)", "rgb(0, 255, 200)"],
  purple: ["rgb(138, 43, 226)", "rgb(180, 100, 255)", "rgb(100, 50, 200)"],
  blue: ["rgb(0, 120, 255)", "rgb(0, 180, 255)", "rgb(100, 200, 255)"],
  mixed: ["rgb(0, 210, 211)", "rgb(138, 43, 226)", "rgb(0, 180, 255)"],
}

export function HolographicRings({ className = "", size = "md", color = "mixed" }: HolographicRingsProps) {
  const { outer, gap } = sizeMap[size]
  const colors = colorMap[color]

  return (
    <motion.div
      className={`relative ${className}`}
      style={{ width: outer, height: outer }}
    >
      {/* Outer ring */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          border: `3px solid ${colors[0]}`,
          boxShadow: `0 0 20px ${colors[0]}, inset 0 0 20px ${colors[0]}40`,
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Middle ring */}
      <motion.div
        className="absolute rounded-full"
        style={{
          top: gap,
          left: gap,
          right: gap,
          bottom: gap,
          border: `2px solid ${colors[1]}`,
          boxShadow: `0 0 15px ${colors[1]}80`,
        }}
        animate={{ rotate: -360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Inner ring */}
      <motion.div
        className="absolute rounded-full"
        style={{
          top: gap * 2,
          left: gap * 2,
          right: gap * 2,
          bottom: gap * 2,
          border: `1px solid ${colors[2]}`,
          boxShadow: `0 0 10px ${colors[2]}60`,
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />

      {/* Center glow */}
      <motion.div
        className="absolute rounded-full"
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: outer / 6,
          height: outer / 6,
          background: `radial-gradient(circle, ${colors[0]} 0%, transparent 70%)`,
          boxShadow: `0 0 30px ${colors[0]}`,
        }}
        animate={{ scale: [1, 1.5, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Orbiting dots */}
      <motion.div
        className="absolute w-3 h-3 rounded-full"
        style={{
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          background: colors[0],
          boxShadow: `0 0 15px ${colors[0]}`,
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        initial={{ rotate: 0 }}
      />
    </motion.div>
  )
}
