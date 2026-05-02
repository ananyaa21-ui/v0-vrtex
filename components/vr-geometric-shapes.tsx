"use client"

import { motion } from "framer-motion"

export function VRGeometricShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Large rotating ring - top right */}
      <motion.div
        className="absolute top-[10%] right-[5%] w-32 h-32 md:w-48 md:h-48"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute inset-0 rounded-full border-4 border-cyan-400/40" />
        <div className="absolute inset-3 rounded-full border-2 border-blue-500/30" />
        <div className="absolute inset-6 rounded-full border border-purple-400/20" />
        <motion.div
          className="absolute top-1/2 left-1/2 w-3 h-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400"
          animate={{ scale: [1, 1.5, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ boxShadow: "0 0 20px rgb(0, 210, 211)" }}
        />
      </motion.div>

      {/* Holographic hexagon */}
      <motion.svg
        className="absolute top-[30%] right-[15%] w-20 h-20 md:w-32 md:h-32"
        viewBox="0 0 100 100"
        animate={{ rotate: [0, 360], scale: [1, 1.1, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <polygon
          points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
          fill="none"
          stroke="url(#hexGradient)"
          strokeWidth="2"
        />
        <polygon
          points="50,15 85,32.5 85,67.5 50,85 15,67.5 15,32.5"
          fill="none"
          stroke="rgba(0, 255, 200, 0.4)"
          strokeWidth="1"
        />
        <defs>
          <linearGradient id="hexGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgb(0, 210, 211)" stopOpacity="0.6" />
            <stop offset="50%" stopColor="rgb(138, 43, 226)" stopOpacity="0.4" />
            <stop offset="100%" stopColor="rgb(0, 180, 255)" stopOpacity="0.6" />
          </linearGradient>
        </defs>
      </motion.svg>

      {/* 3D Cube wireframe */}
      <motion.div
        className="absolute top-[55%] right-[8%] w-16 h-16 md:w-24 md:h-24"
        style={{ perspective: "500px", transformStyle: "preserve-3d" }}
        animate={{ rotateY: [0, 360], rotateX: [0, 180, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      >
        <div
          className="absolute inset-0 border-2 border-cyan-400/50"
          style={{ transform: "translateZ(12px)", boxShadow: "0 0 15px rgba(0, 210, 211, 0.3)" }}
        />
        <div
          className="absolute inset-0 border-2 border-blue-400/40"
          style={{ transform: "translateZ(-12px)" }}
        />
        <div
          className="absolute inset-0 border-2 border-purple-400/30"
          style={{ transform: "rotateY(90deg) translateZ(12px)" }}
        />
      </motion.div>

      {/* Neural network connections - left side */}
      <svg className="absolute left-0 top-1/4 w-48 h-64 md:w-64 md:h-80 opacity-60">
        {/* Nodes */}
        <motion.circle
          cx="30" cy="40" r="6"
          fill="rgb(0, 210, 211)"
          animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ filter: "drop-shadow(0 0 8px rgb(0, 210, 211))" }}
        />
        <motion.circle
          cx="60" cy="100" r="5"
          fill="rgb(0, 180, 255)"
          animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
          style={{ filter: "drop-shadow(0 0 8px rgb(0, 180, 255))" }}
        />
        <motion.circle
          cx="25" cy="160" r="7"
          fill="rgb(138, 43, 226)"
          animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
          style={{ filter: "drop-shadow(0 0 8px rgb(138, 43, 226))" }}
        />
        <motion.circle
          cx="70" cy="200" r="4"
          fill="rgb(0, 255, 200)"
          animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.9 }}
          style={{ filter: "drop-shadow(0 0 8px rgb(0, 255, 200))" }}
        />
        
        {/* Animated connections */}
        <motion.line
          x1="30" y1="40" x2="60" y2="100"
          stroke="url(#lineGradient1)"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: [0, 1, 0], opacity: [0, 0.8, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <motion.line
          x1="60" y1="100" x2="25" y2="160"
          stroke="url(#lineGradient2)"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: [0, 1, 0], opacity: [0, 0.8, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
        />
        <motion.line
          x1="25" y1="160" x2="70" y2="200"
          stroke="url(#lineGradient1)"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: [0, 1, 0], opacity: [0, 0.8, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: 1 }}
        />
        <defs>
          <linearGradient id="lineGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgb(0, 210, 211)" />
            <stop offset="100%" stopColor="rgb(0, 180, 255)" />
          </linearGradient>
          <linearGradient id="lineGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgb(0, 180, 255)" />
            <stop offset="100%" stopColor="rgb(138, 43, 226)" />
          </linearGradient>
        </defs>
      </svg>

      {/* VR Headset silhouette */}
      <motion.div
        className="absolute bottom-[15%] right-[20%] hidden md:block"
        animate={{ y: [0, -10, 0], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg width="120" height="80" viewBox="0 0 120 80" fill="none">
          <path
            d="M10 30 C10 15 25 5 60 5 C95 5 110 15 110 30 L110 50 C110 65 95 75 60 75 C25 75 10 65 10 50 Z"
            fill="none"
            stroke="url(#vrGradient)"
            strokeWidth="2"
          />
          <ellipse cx="35" cy="40" rx="15" ry="18" fill="none" stroke="rgb(0, 210, 211)" strokeWidth="1.5" opacity="0.6" />
          <ellipse cx="85" cy="40" rx="15" ry="18" fill="none" stroke="rgb(0, 210, 211)" strokeWidth="1.5" opacity="0.6" />
          <motion.ellipse
            cx="35" cy="40" rx="10" ry="12"
            fill="rgb(0, 210, 211)"
            opacity="0.2"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.ellipse
            cx="85" cy="40" rx="10" ry="12"
            fill="rgb(0, 210, 211)"
            opacity="0.2"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <defs>
            <linearGradient id="vrGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgb(0, 210, 211)" stopOpacity="0.5" />
              <stop offset="50%" stopColor="rgb(138, 43, 226)" stopOpacity="0.3" />
              <stop offset="100%" stopColor="rgb(0, 180, 255)" stopOpacity="0.5" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      {/* Glowing orbs */}
      <motion.div
        className="absolute top-[20%] left-[10%] w-6 h-6 md:w-10 md:h-10 rounded-full"
        style={{
          background: "radial-gradient(circle, rgb(0, 210, 211) 0%, transparent 70%)",
          boxShadow: "0 0 30px rgb(0, 210, 211), 0 0 60px rgba(0, 210, 211, 0.5)",
        }}
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.7, 1, 0.7],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-[45%] left-[5%] w-4 h-4 md:w-6 md:h-6 rounded-full"
        style={{
          background: "radial-gradient(circle, rgb(138, 43, 226) 0%, transparent 70%)",
          boxShadow: "0 0 20px rgb(138, 43, 226), 0 0 40px rgba(138, 43, 226, 0.5)",
        }}
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.6, 1, 0.6],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
      <motion.div
        className="absolute bottom-[30%] left-[15%] w-5 h-5 md:w-8 md:h-8 rounded-full"
        style={{
          background: "radial-gradient(circle, rgb(0, 180, 255) 0%, transparent 70%)",
          boxShadow: "0 0 25px rgb(0, 180, 255), 0 0 50px rgba(0, 180, 255, 0.5)",
        }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.8, 1, 0.8],
        }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      />

      {/* Grid floor effect */}
      <div className="absolute bottom-0 left-0 right-0 h-40 md:h-56 overflow-hidden">
        <motion.div
          className="absolute inset-0"
          style={{
            background: `
              linear-gradient(to top, transparent 0%, var(--background) 100%),
              repeating-linear-gradient(90deg, transparent 0, transparent 49px, rgba(0, 210, 211, 0.15) 49px, rgba(0, 210, 211, 0.15) 50px),
              repeating-linear-gradient(0deg, transparent 0, transparent 49px, rgba(0, 210, 211, 0.1) 49px, rgba(0, 210, 211, 0.1) 50px)
            `,
            backgroundSize: "100% 100%, 50px 50px, 50px 50px",
            transform: "perspective(500px) rotateX(60deg)",
            transformOrigin: "bottom",
          }}
          animate={{
            backgroundPosition: ["0 0, 0 0, 0 0", "0 0, 0 50px, 0 50px"],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Floating data streams */}
      <motion.div
        className="absolute top-[60%] right-[35%] flex flex-col gap-1 opacity-40"
        animate={{ y: [-20, 20], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
      >
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="h-0.5 bg-gradient-to-r from-cyan-400 to-transparent"
            style={{ width: `${Math.random() * 30 + 20}px` }}
          />
        ))}
      </motion.div>
    </div>
  )
}
