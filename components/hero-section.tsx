"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, GraduationCap, Sparkles } from "lucide-react"
import { FloatingParticles } from "./floating-particles"
import { VRGeometricShapes } from "./vr-geometric-shapes"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-vr-students.jpg"
          alt="Students learning with VR headsets"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/60" />
      </div>

      {/* Immersive VR Elements */}
      <FloatingParticles count={25} />
      <VRGeometricShapes />

      {/* Animated gradient overlay */}
      <motion.div
        className="absolute inset-0 z-[1] opacity-30"
        style={{
          background: "radial-gradient(circle at 70% 50%, var(--primary) 0%, transparent 50%)",
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.35, 0.2],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-4 md:mb-6 backdrop-blur-sm"
          >
            <motion.div
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <Sparkles className="w-3.5 h-3.5 md:w-4 md:h-4 text-primary" />
            </motion.div>
            <span className="text-xs md:text-sm font-medium text-primary">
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
              className="text-primary inline-block"
              animate={{
                textShadow: [
                  "0 0 10px rgba(var(--primary), 0)",
                  "0 0 20px rgba(var(--primary), 0.3)",
                  "0 0 10px rgba(var(--primary), 0)",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Technological
            </motion.span>{" "}
            and{" "}
            <motion.span
              className="text-primary inline-block"
              animate={{
                textShadow: [
                  "0 0 10px rgba(var(--primary), 0)",
                  "0 0 20px rgba(var(--primary), 0.3)",
                  "0 0 10px rgba(var(--primary), 0)",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
            >
              Educational Excellence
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
              className="relative"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.div
                className="absolute inset-0 rounded-lg bg-primary/40 blur-lg"
                animate={{
                  opacity: [0.4, 0.7, 0.4],
                  scale: [1, 1.1, 1],
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
              <Button size="default" asChild className="relative z-10 text-sm md:text-base md:h-11 md:px-6">
                <Link href="#contact">
                  Join the Program
                  <ArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5" />
                </Link>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Button size="default" variant="outline" asChild className="text-sm md:text-base md:h-11 md:px-6 backdrop-blur-sm bg-background/50">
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
                className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary/10 flex items-center justify-center backdrop-blur-sm border border-primary/20"
                animate={{
                  boxShadow: [
                    "0 0 0 0 rgba(var(--primary), 0)",
                    "0 0 0 8px rgba(var(--primary), 0.1)",
                    "0 0 0 0 rgba(var(--primary), 0)",
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <GraduationCap className="w-4 h-4 md:w-5 md:h-5 text-primary" />
              </motion.div>
              <div>
                <p className="text-xs md:text-sm font-medium text-foreground">K-12 Students</p>
                <p className="text-[10px] md:text-xs text-muted-foreground">All grade levels</p>
              </div>
            </motion.div>
            <div className="w-px h-6 md:h-8 bg-border hidden sm:block" />
            <div className="flex items-center gap-2 md:gap-3">
              <span className="text-xs md:text-sm text-muted-foreground">Partners:</span>
              <motion.span
                className="text-xs md:text-sm font-medium text-foreground"
                whileHover={{ color: "var(--primary)" }}
              >
                Prisms VR
              </motion.span>
              <span className="text-muted-foreground">•</span>
              <motion.span
                className="text-xs md:text-sm font-medium text-foreground"
                whileHover={{ color: "var(--primary)" }}
              >
                HelloWorld CS
              </motion.span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* VR Headset silhouette hint */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="flex flex-col items-center gap-1 text-muted-foreground/50">
          <span className="text-[10px] md:text-xs">Scroll to explore</span>
          <svg
            className="w-5 h-5 md:w-6 md:h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </motion.div>
    </section>
  )
}
