"use client"

import { motion } from "framer-motion"

export function VRGeometricShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Floating hexagon */}
      <motion.div
        className="absolute top-[15%] right-[10%] w-16 h-16 md:w-24 md:h-24 border-2 border-primary/30 rotate-45"
        style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}
        animate={{
          rotate: [45, 90, 45],
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Wireframe cube representation */}
      <motion.div
        className="absolute top-[40%] right-[5%] w-12 h-12 md:w-20 md:h-20"
        animate={{
          rotateY: [0, 360],
          rotateX: [0, 180, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        style={{ perspective: "500px", transformStyle: "preserve-3d" }}
      >
        <div className="absolute inset-0 border-2 border-primary/20" />
        <div className="absolute inset-2 border-2 border-accent/20 rotate-12" />
        <div className="absolute inset-4 border-2 border-primary/10 -rotate-12" />
      </motion.div>

      {/* Floating circles - VR lens effect */}
      <motion.div
        className="absolute bottom-[20%] right-[15%] w-20 h-20 md:w-32 md:h-32 rounded-full border-2 border-primary/20"
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[22%] right-[17%] w-16 h-16 md:w-24 md:h-24 rounded-full border border-accent/30"
        animate={{
          scale: [1.1, 1, 1.1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      />

      {/* Grid lines - futuristic floor effect */}
      <div className="absolute bottom-0 left-0 right-0 h-32 md:h-48 overflow-hidden opacity-20">
        <motion.div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to top, transparent 0%, var(--background) 100%),
                        repeating-linear-gradient(90deg, transparent 0, transparent 49px, var(--primary) 49px, var(--primary) 50px),
                        repeating-linear-gradient(0deg, transparent 0, transparent 49px, var(--primary) 49px, var(--primary) 50px)`,
            backgroundSize: "100% 100%, 50px 50px, 50px 50px",
          }}
          animate={{
            backgroundPosition: ["0 0, 0 0, 0 0", "0 0, 50px 50px, 50px 50px"],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Glowing orb */}
      <motion.div
        className="absolute top-[60%] right-[25%] w-4 h-4 md:w-6 md:h-6 rounded-full bg-primary/60 blur-sm"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.6, 1, 0.6],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-[25%] right-[30%] w-3 h-3 md:w-4 md:h-4 rounded-full bg-accent/50 blur-sm"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
    </div>
  )
}
