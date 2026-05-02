"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, GraduationCap, Sparkles } from "lucide-react"
import { FloatingParticles } from "./floating-particles"
import { VRGeometricShapes } from "./vr-geometric-shapes"
import { HolographicRings } from "./holographic-rings"
import { DataHelix } from "./data-helix"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden bg-gradient-to-br from-background via-background to-cyan-950/20">
      {/* Background Image with darker overlay for better contrast */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-vr-students.jpg"
          alt="Students learning with VR headsets"
          fill
          className="object-cover opacity-40"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Immersive VR Elements */}
      <FloatingParticles count={35} />
      <VRGeometricShapes />

      {/* Animated gradient overlays */}
      <motion.div
        className="absolute inset-0 z-[1]"
        style={{
          background: "radial-gradient(ellipse at 80% 40%, rgba(0, 210, 211, 0.15) 0%, transparent 50%)",
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute inset-0 z-[1]"
        style={{
          background: "radial-gradient(ellipse at 20% 60%, rgba(138, 43, 226, 0.1) 0%, transparent 40%)",
        }}
        animate={{
          scale: [1.1, 1, 1.1],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      {/* Data Helix on left edge */}
      <div className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-[2] hidden lg:block">
        <DataHelix height={400} />
      </div>

      {/* Holographic ring accent */}
      <div className="absolute right-8 top-1/4 z-[2] hidden xl:block">
        <HolographicRings size="lg" color="mixed" />
      </div>

      <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/30 mb-4 md:mb-6 backdrop-blur-md"
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-cyan-400" />
            </motion.div>
            <span className="text-xs md:text-sm font-medium text-cyan-300">
              Powered by LIVE Lab at Texas A&amp;M University
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground leading-tight mb-4 md:mb-6 text-balance"
          >
            Virtual Reality for{" "}
            <motion.span
              className="relative inline-block"
              style={{
                background: "linear-gradient(90deg, rgb(0, 210, 211), rgb(0, 255, 200))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Technological
              <motion.span
                className="absolute -inset-1 rounded blur-lg"
                style={{ background: "rgba(0, 210, 211, 0.3)" }}
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.span>{" "}
            and{" "}
            <motion.span
              className="relative inline-block"
              style={{
                background: "linear-gradient(90deg, rgb(138, 43, 226), rgb(180, 100, 255))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Educational Excellence
              <motion.span
                className="absolute -inset-1 rounded blur-lg"
                style={{ background: "rgba(138, 43, 226, 0.3)" }}
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              />
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground mb-6 md:mb-8 leading-relaxed text-pretty"
          >
            Transforming education through immersive VR experiences. VRTEX
            brings cutting-edge virtual reality learning to students in
            Mathematics, Science, and Computer Science.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3 md:gap-4 mb-8 md:mb-12"
          >
            <motion.div
              className="relative group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Animated glow behind button */}
              <motion.div
                className="absolute -inset-1 rounded-lg opacity-75 group-hover:opacity-100 blur-md transition-opacity"
                style={{
                  background: "linear-gradient(90deg, rgb(0, 210, 211), rgb(0, 180, 255))",
                }}
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
              <Button
                size="default"
                asChild
                className="relative z-10 text-sm md:text-base md:h-11 md:px-6 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 border-0"
              >
                <Link href="#contact">
                  Join the Program
                  <ArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5" />
                </Link>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Button
                size="default"
                variant="outline"
                asChild
                className="text-sm md:text-base md:h-11 md:px-6 backdrop-blur-md bg-background/30 border-cyan-400/30 hover:border-cyan-400/60 hover:bg-cyan-400/10"
              >
                <Link href="#programs">Learn More</Link>
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4 md:gap-6"
          >
            <motion.div
              className="flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                className="w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center backdrop-blur-md"
                style={{
                  background: "linear-gradient(135deg, rgba(0, 210, 211, 0.2), rgba(138, 43, 226, 0.2))",
                  border: "1px solid rgba(0, 210, 211, 0.3)",
                }}
                animate={{
                  boxShadow: [
                    "0 0 10px rgba(0, 210, 211, 0.3)",
                    "0 0 25px rgba(0, 210, 211, 0.5)",
                    "0 0 10px rgba(0, 210, 211, 0.3)",
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <GraduationCap className="w-5 h-5 md:w-6 md:h-6 text-cyan-400" />
              </motion.div>
              <div>
                <p className="text-xs md:text-sm font-medium text-foreground">K-12 Students</p>
                <p className="text-[10px] md:text-xs text-muted-foreground">All grade levels</p>
              </div>
            </motion.div>
            <div className="w-px h-6 md:h-8 bg-cyan-400/30 hidden sm:block" />
            <div className="flex items-center gap-2 md:gap-3">
              <span className="text-xs md:text-sm text-muted-foreground">Partners:</span>
              <motion.span
                className="text-xs md:text-sm font-medium text-cyan-300 cursor-pointer"
                whileHover={{ color: "rgb(0, 255, 200)" }}
              >
                Prisms VR
              </motion.span>
              <span className="text-cyan-400/50">•</span>
              <motion.span
                className="text-xs md:text-sm font-medium text-purple-300 cursor-pointer"
                whileHover={{ color: "rgb(180, 100, 255)" }}
              >
                HelloWorld CS
              </motion.span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Animated scan line */}
      <motion.div
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent z-20"
        initial={{ top: "0%" }}
        animate={{ top: ["0%", "100%", "0%"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="flex flex-col items-center gap-1">
          <span className="text-[10px] md:text-xs text-cyan-400/70">Scroll to explore</span>
          <motion.div
            className="w-6 h-10 rounded-full border-2 border-cyan-400/30 flex items-start justify-center p-1"
            animate={{ borderColor: ["rgba(0, 210, 211, 0.3)", "rgba(0, 210, 211, 0.6)", "rgba(0, 210, 211, 0.3)"] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <motion.div
              className="w-1.5 h-3 rounded-full bg-cyan-400"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
