"use client"

import { motion } from "framer-motion"
import { BookOpen, Users, Headphones, Laptop } from "lucide-react"
import { DataHelix } from "./data-helix"

const features = [
  {
    icon: BookOpen,
    title: "Immersive Curriculum",
    description:
      "Interactive VR-based lessons in Mathematics, Science, and Computer Science designed for engaging learning.",
    color: "cyan",
  },
  {
    icon: Users,
    title: "Expert Tutor Support",
    description:
      "Dedicated tutors guide students through every step of their immersive learning journey.",
    color: "purple",
  },
  {
    icon: Headphones,
    title: "Technical Assistance",
    description:
      "Full technical support for VR headset setup and troubleshooting throughout the program.",
    color: "blue",
  },
  {
    icon: Laptop,
    title: "Flexible Learning",
    description:
      "Both VR headset-based and laptop-based learning environments to suit different needs.",
    color: "teal",
  },
]

const colorConfig = {
  cyan: {
    bg: "rgba(0, 210, 211, 0.1)",
    border: "rgba(0, 210, 211, 0.3)",
    glow: "rgb(0, 210, 211)",
    text: "rgb(0, 210, 211)",
  },
  purple: {
    bg: "rgba(138, 43, 226, 0.1)",
    border: "rgba(138, 43, 226, 0.3)",
    glow: "rgb(138, 43, 226)",
    text: "rgb(180, 100, 255)",
  },
  blue: {
    bg: "rgba(0, 180, 255, 0.1)",
    border: "rgba(0, 180, 255, 0.3)",
    glow: "rgb(0, 180, 255)",
    text: "rgb(0, 180, 255)",
  },
  teal: {
    bg: "rgba(0, 255, 200, 0.1)",
    border: "rgba(0, 255, 200, 0.3)",
    glow: "rgb(0, 255, 200)",
    text: "rgb(0, 255, 200)",
  },
}

export function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-card relative overflow-hidden">
      {/* Animated background gradients */}
      <motion.div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-3xl"
        style={{ background: "rgba(0, 210, 211, 0.08)" }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
          x: [0, 50, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full blur-3xl"
        style={{ background: "rgba(138, 43, 226, 0.08)" }}
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.6, 0.9, 0.6],
          x: [0, -30, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      {/* Data helix decoration */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden xl:block opacity-60">
        <DataHelix height={350} />
      </div>

      {/* Floating orbs */}
      <motion.div
        className="absolute top-20 left-[20%] w-4 h-4 rounded-full hidden lg:block"
        style={{
          background: "radial-gradient(circle, rgb(0, 210, 211) 0%, transparent 70%)",
          boxShadow: "0 0 30px rgb(0, 210, 211)",
        }}
        animate={{
          y: [0, -20, 0],
          scale: [1, 1.5, 1],
          opacity: [0.6, 1, 0.6],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-32 right-[30%] w-3 h-3 rounded-full hidden lg:block"
        style={{
          background: "radial-gradient(circle, rgb(138, 43, 226) 0%, transparent 70%)",
          boxShadow: "0 0 25px rgb(138, 43, 226)",
        }}
        animate={{
          y: [0, 15, 0],
          scale: [1.2, 1, 1.2],
          opacity: [0.5, 0.9, 0.5],
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
      <motion.div
        className="absolute top-1/2 left-[10%] w-5 h-5 rounded-full hidden lg:block"
        style={{
          background: "radial-gradient(circle, rgb(0, 180, 255) 0%, transparent 70%)",
          boxShadow: "0 0 35px rgb(0, 180, 255)",
        }}
        animate={{
          x: [0, 10, 0],
          scale: [1, 1.3, 1],
          opacity: [0.7, 1, 0.7],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      />

      <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-10 md:mb-16"
        >
          <motion.p
            className="text-xs md:text-sm font-semibold uppercase tracking-wider mb-2 md:mb-3"
            style={{ color: "rgb(0, 210, 211)" }}
          >
            About VRTEX
          </motion.p>
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-card-foreground mb-4 md:mb-6 text-balance">
            Pioneering{" "}
            <span
              style={{
                background: "linear-gradient(90deg, rgb(0, 210, 211), rgb(0, 255, 200))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Immersive Education
            </span>{" "}
            in Texas
          </h2>
          <p className="text-sm md:text-base lg:text-lg text-muted-foreground leading-relaxed text-pretty">
            VRTEX is a groundbreaking program under the Learning Interactive
            Visualization Experience (LIVE) Lab at Texas A&amp;M University. We
            partner with leading educational VR organizations like Prisms VR and
            HelloWorld CS to deliver transformative learning experiences using
            Meta Quest headsets.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {features.map((feature, index) => {
            const colors = colorConfig[feature.color as keyof typeof colorConfig]
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="relative p-4 md:p-6 rounded-xl backdrop-blur-sm group cursor-pointer overflow-hidden"
                style={{
                  background: colors.bg,
                  border: `1px solid ${colors.border}`,
                }}
              >
                {/* Animated glow on hover */}
                <motion.div
                  className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    boxShadow: `0 0 40px ${colors.glow}50, inset 0 0 40px ${colors.glow}15`,
                  }}
                />

                {/* Scan line effect */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100"
                  style={{
                    background: `linear-gradient(to bottom, transparent 0%, ${colors.glow}10 50%, transparent 100%)`,
                    height: "20px",
                  }}
                  animate={{
                    top: ["-20px", "100%"],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />

                <motion.div
                  className="w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center mb-3 md:mb-4 relative z-10"
                  style={{
                    background: colors.bg,
                    border: `2px solid ${colors.border}`,
                    boxShadow: `0 0 20px ${colors.glow}40`,
                  }}
                  whileHover={{
                    boxShadow: `0 0 35px ${colors.glow}`,
                    rotate: [0, -5, 5, 0],
                  }}
                  transition={{ duration: 0.4 }}
                >
                  <feature.icon
                    className="w-6 h-6 md:w-7 md:h-7"
                    style={{ color: colors.text }}
                  />
                </motion.div>

                <h3
                  className="text-base md:text-lg font-semibold mb-1.5 md:mb-2 relative z-10"
                  style={{ color: colors.text }}
                >
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-xs md:text-sm leading-relaxed relative z-10">
                  {feature.description}
                </p>

                {/* Corner accents */}
                <div
                  className="absolute top-0 right-0 w-12 h-12"
                  style={{
                    background: `linear-gradient(135deg, transparent 50%, ${colors.glow}30 50%)`,
                    borderTopRightRadius: "0.75rem",
                  }}
                />
                <div
                  className="absolute bottom-0 left-0 w-8 h-8"
                  style={{
                    background: `linear-gradient(-45deg, transparent 50%, ${colors.glow}20 50%)`,
                    borderBottomLeftRadius: "0.75rem",
                  }}
                />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
