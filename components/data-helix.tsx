"use client"

import { motion } from "framer-motion"

interface DataHelixProps {
  className?: string
  height?: number
}

export function DataHelix({ className = "", height = 300 }: DataHelixProps) {
  const nodes = 12
  
  return (
    <div className={`relative ${className}`} style={{ width: 60, height }}>
      {[...Array(nodes)].map((_, i) => {
        const yPos = (i / nodes) * 100
        const delay = i * 0.15
        const isLeft = i % 2 === 0
        
        return (
          <motion.div key={i} className="absolute" style={{ top: `${yPos}%` }}>
            {/* Node */}
            <motion.div
              className="absolute w-4 h-4 rounded-full"
              style={{
                left: isLeft ? 0 : 44,
                background: `radial-gradient(circle, ${isLeft ? "rgb(0, 210, 211)" : "rgb(138, 43, 226)"} 0%, transparent 70%)`,
                boxShadow: `0 0 12px ${isLeft ? "rgb(0, 210, 211)" : "rgb(138, 43, 226)"}`,
              }}
              animate={{
                x: isLeft ? [0, 20, 0] : [0, -20, 0],
                scale: [1, 1.3, 1],
                opacity: [0.7, 1, 0.7],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay,
                ease: "easeInOut",
              }}
            />
            
            {/* Connecting line */}
            <motion.div
              className="absolute top-1/2 h-0.5"
              style={{
                left: 8,
                width: 44,
                background: `linear-gradient(90deg, rgb(0, 210, 211)${isLeft ? "" : "00"}, rgb(138, 43, 226)${isLeft ? "00" : ""})`,
              }}
              animate={{
                opacity: [0.3, 0.7, 0.3],
                scaleX: [0.8, 1, 0.8],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay,
                ease: "easeInOut",
              }}
            />
          </motion.div>
        )
      })}

      {/* Central glow line */}
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 w-1 h-full"
        style={{
          background: "linear-gradient(to bottom, transparent, rgb(0, 210, 211), rgb(138, 43, 226), transparent)",
          opacity: 0.3,
          filter: "blur(4px)",
        }}
        animate={{
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  )
}
