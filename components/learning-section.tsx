"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { HolographicRings } from "./holographic-rings"

const subjects = [
  {
    title: "Mathematics",
    description:
      "Explore geometry, algebra, and calculus concepts through interactive 3D visualizations that make abstract ideas tangible.",
    image: "/images/vr-math-learning.jpg",
    topics: ["Geometry", "Algebra", "Calculus", "Statistics"],
    color: "cyan",
    icon: "M",
  },
  {
    title: "Science",
    description:
      "Dive into virtual laboratories, explore the solar system, and witness chemical reactions up close in immersive environments.",
    image: "/images/vr-science-learning.jpg",
    topics: ["Physics", "Chemistry", "Biology", "Earth Science"],
    color: "purple",
    icon: "S",
  },
  {
    title: "Computer Science",
    description:
      "Learn coding concepts through visual programming environments and interactive simulations with HelloWorld CS.",
    image: "/images/vr-cs-learning.jpg",
    topics: ["Coding Basics", "Logic", "Algorithms", "Problem Solving"],
    color: "blue",
    icon: "C",
  },
]

const colorConfig = {
  cyan: {
    glow: "rgb(0, 210, 211)",
    gradient: "from-cyan-500 to-teal-500",
    bg: "rgba(0, 210, 211, 0.15)",
    border: "rgba(0, 210, 211, 0.4)",
  },
  purple: {
    glow: "rgb(138, 43, 226)",
    gradient: "from-purple-500 to-pink-500",
    bg: "rgba(138, 43, 226, 0.15)",
    border: "rgba(138, 43, 226, 0.4)",
  },
  blue: {
    glow: "rgb(0, 180, 255)",
    gradient: "from-blue-500 to-cyan-500",
    bg: "rgba(0, 180, 255, 0.15)",
    border: "rgba(0, 180, 255, 0.4)",
  },
}

export function LearningSection() {
  return (
    <section id="learning" className="py-16 md:py-24 bg-card relative overflow-hidden">
      {/* Animated background */}
      <motion.div
        className="absolute top-1/4 left-0 w-[600px] h-[600px] rounded-full blur-3xl"
        style={{ background: "rgba(0, 210, 211, 0.06)" }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/4 right-0 w-[500px] h-[500px] rounded-full blur-3xl"
        style={{ background: "rgba(138, 43, 226, 0.06)" }}
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 3 }}
      />

      {/* Decorative elements */}
      <div className="absolute top-20 right-20 hidden xl:block opacity-40">
        <HolographicRings size="md" color="cyan" />
      </div>
      <div className="absolute bottom-20 left-20 hidden xl:block opacity-40">
        <HolographicRings size="sm" color="purple" />
      </div>

      {/* Floating hexagons */}
      {[...Array(5)].map((_, i) => (
        <motion.svg
          key={i}
          className="absolute hidden lg:block"
          style={{
            width: 40 + i * 15,
            height: 40 + i * 15,
            left: `${15 + i * 18}%`,
            top: `${25 + (i % 2) * 50}%`,
            opacity: 0.15,
          }}
          viewBox="0 0 100 100"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 20 + i * 3,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <polygon
            points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
            fill="none"
            stroke="rgb(0, 210, 211)"
            strokeWidth="2"
          />
        </motion.svg>
      ))}

      <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-10 md:mb-16"
        >
          <p
            className="text-xs md:text-sm font-semibold uppercase tracking-wider mb-2 md:mb-3"
            style={{ color: "rgb(0, 210, 211)" }}
          >
            Learning Experience
          </p>
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-card-foreground mb-4 md:mb-6 text-balance">
            Immersive Curriculum Across{" "}
            <span
              style={{
                background: "linear-gradient(90deg, rgb(0, 210, 211), rgb(138, 43, 226), rgb(0, 180, 255))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Core Subjects
            </span>
          </h2>
          <p className="text-sm md:text-base lg:text-lg text-muted-foreground leading-relaxed text-pretty">
            Our VR-powered curriculum transforms traditional subjects into
            engaging, interactive experiences that spark curiosity and deepen
            understanding.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
          {subjects.map((subject, index) => {
            const colors = colorConfig[subject.color as keyof typeof colorConfig]
            return (
              <motion.div
                key={subject.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                whileHover={{ y: -10 }}
                className="group relative rounded-xl md:rounded-2xl overflow-hidden bg-background backdrop-blur-sm"
                style={{
                  border: `1px solid ${colors.border}`,
                }}
              >
                {/* Top glow line */}
                <motion.div
                  className="absolute top-0 left-0 right-0 h-1 z-20"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${colors.glow}, transparent)`,
                  }}
                  animate={{
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />

                {/* Hover glow effect */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10"
                  style={{
                    boxShadow: `0 0 50px ${colors.glow}40, inset 0 0 50px ${colors.glow}10`,
                  }}
                />

                <div className="aspect-[4/3] relative overflow-hidden">
                  <Image
                    src={subject.image}
                    alt={`${subject.title} VR learning`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />

                  {/* VR scan overlay */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                    style={{
                      background: `repeating-linear-gradient(0deg, transparent 0, transparent 2px, ${colors.glow}08 2px, ${colors.glow}08 4px)`,
                    }}
                  />

                  {/* Scan line */}
                  <motion.div
                    className="absolute left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${colors.glow}, transparent)`,
                      boxShadow: `0 0 20px ${colors.glow}`,
                    }}
                    animate={{
                      top: ["0%", "100%"],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />

                  {/* Floating icon badge */}
                  <motion.div
                    className="absolute top-4 right-4 w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center backdrop-blur-md z-10"
                    style={{
                      background: colors.bg,
                      border: `2px solid ${colors.border}`,
                      boxShadow: `0 0 25px ${colors.glow}50`,
                    }}
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <span
                      className="text-xl md:text-2xl font-bold"
                      style={{ color: colors.glow }}
                    >
                      {subject.icon}
                    </span>
                  </motion.div>
                </div>

                <div className="p-4 md:p-6 relative">
                  <h3
                    className="text-base md:text-xl font-bold mb-2 md:mb-3"
                    style={{ color: colors.glow }}
                  >
                    {subject.title}
                  </h3>
                  <p className="text-muted-foreground text-xs md:text-sm mb-3 md:mb-4 leading-relaxed">
                    {subject.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 md:gap-2">
                    {subject.topics.map((topic, topicIndex) => (
                      <motion.div
                        key={topic}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: topicIndex * 0.05 }}
                        whileHover={{ scale: 1.1, y: -2 }}
                      >
                        <Badge
                          className="text-[10px] md:text-xs cursor-default border-0"
                          style={{
                            background: colors.bg,
                            color: colors.glow,
                          }}
                        >
                          {topic}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>

                  {/* Bottom glow line */}
                  <motion.div
                    className="absolute bottom-0 left-4 right-4 h-0.5"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${colors.glow}, transparent)`,
                    }}
                    initial={{ scaleX: 0, opacity: 0 }}
                    whileInView={{ scaleX: 1, opacity: 0.5 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                  />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
