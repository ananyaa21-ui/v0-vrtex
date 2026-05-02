"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, ArrowRight, School, Home } from "lucide-react"
import { HolographicRings } from "./holographic-rings"

const programs = [
  {
    title: "School Setup",
    description:
      "Bring VR education to your classroom with our comprehensive school program. Perfect for districts and individual schools.",
    icon: School,
    badge: "For Schools",
    color: "cyan",
    features: [
      "Meta Quest headsets provided",
      "Teacher training and support",
      "Aligned with TEKS curriculum standards",
      "On-site technical assistance",
      "Progress tracking dashboard",
    ],
    cta: "Partner Your School",
  },
  {
    title: "Homeschool Setup",
    description:
      "Flexible VR learning designed for homeschool families. Engage your children with immersive educational experiences.",
    icon: Home,
    badge: "For Families",
    color: "purple",
    features: [
      "Equipment rental available",
      "Self-paced learning modules",
      "Parent guidance resources",
      "Virtual tutor sessions",
      "Flexible scheduling options",
    ],
    cta: "Start Homeschool VR",
  },
]

const colorConfig = {
  cyan: {
    bg: "rgba(0, 210, 211, 0.05)",
    border: "rgba(0, 210, 211, 0.2)",
    borderHover: "rgba(0, 210, 211, 0.5)",
    glow: "rgb(0, 210, 211)",
    gradient: "from-cyan-500 to-blue-500",
    text: "rgb(0, 210, 211)",
    badgeBg: "rgba(0, 210, 211, 0.15)",
  },
  purple: {
    bg: "rgba(138, 43, 226, 0.05)",
    border: "rgba(138, 43, 226, 0.2)",
    borderHover: "rgba(138, 43, 226, 0.5)",
    glow: "rgb(138, 43, 226)",
    gradient: "from-purple-500 to-pink-500",
    text: "rgb(180, 100, 255)",
    badgeBg: "rgba(138, 43, 226, 0.15)",
  },
}

export function ProgramsSection() {
  return (
    <section id="programs" className="py-16 md:py-24 bg-background relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl"
          style={{ background: "rgba(0, 210, 211, 0.08)" }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl"
          style={{ background: "rgba(138, 43, 226, 0.08)" }}
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </div>

      {/* Decorative rings */}
      <div className="absolute top-10 left-10 hidden xl:block opacity-50">
        <HolographicRings size="sm" color="cyan" />
      </div>
      <div className="absolute bottom-10 right-10 hidden xl:block opacity-50">
        <HolographicRings size="sm" color="purple" />
      </div>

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
            Our Programs
          </p>
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4 md:mb-6 text-balance">
            Two Ways to Experience{" "}
            <span
              style={{
                background: "linear-gradient(90deg, rgb(0, 210, 211), rgb(138, 43, 226))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              VR Learning
            </span>
          </h2>
          <p className="text-sm md:text-base lg:text-lg text-muted-foreground leading-relaxed text-pretty">
            Whether you&apos;re a school looking to enhance your curriculum or a
            homeschool family seeking innovative education, VRTEX has a program
            designed for you.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5 md:gap-8 max-w-5xl mx-auto">
          {programs.map((program, index) => {
            const colors = colorConfig[program.color as keyof typeof colorConfig]
            return (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card
                    className="relative overflow-hidden h-full backdrop-blur-sm"
                    style={{
                      background: colors.bg,
                      borderColor: colors.border,
                    }}
                  >
                    {/* Top glow line */}
                    <motion.div
                      className="absolute top-0 left-0 right-0 h-1"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${colors.glow}, transparent)`,
                      }}
                      animate={{
                        opacity: [0.5, 1, 0.5],
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />

                    {/* Corner decoration */}
                    <div
                      className="absolute top-0 right-0 w-32 h-32 opacity-30"
                      style={{
                        background: `radial-gradient(circle at top right, ${colors.glow} 0%, transparent 70%)`,
                      }}
                    />

                    <CardHeader className="p-4 md:p-6 pb-3 md:pb-4">
                      <div className="flex items-center justify-between mb-3 md:mb-4">
                        <motion.div
                          className="w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center"
                          style={{
                            background: colors.bg,
                            border: `2px solid ${colors.border}`,
                            boxShadow: `0 0 20px ${colors.glow}30`,
                          }}
                          whileHover={{
                            boxShadow: `0 0 30px ${colors.glow}`,
                            scale: 1.1,
                          }}
                        >
                          <program.icon
                            className="w-6 h-6 md:w-7 md:h-7"
                            style={{ color: colors.text }}
                          />
                        </motion.div>
                        <Badge
                          className="text-[10px] md:text-xs border-0"
                          style={{
                            background: colors.badgeBg,
                            color: colors.text,
                          }}
                        >
                          {program.badge}
                        </Badge>
                      </div>
                      <CardTitle
                        className="text-lg md:text-2xl"
                        style={{ color: colors.text }}
                      >
                        {program.title}
                      </CardTitle>
                      <p className="text-muted-foreground mt-1.5 md:mt-2 leading-relaxed text-xs md:text-base">
                        {program.description}
                      </p>
                    </CardHeader>
                    <CardContent className="p-4 md:p-6 pt-0 md:pt-0">
                      <ul className="space-y-2 md:space-y-3 mb-4 md:mb-6">
                        {program.features.map((feature, i) => (
                          <motion.li
                            key={feature}
                            className="flex items-start gap-2 md:gap-3"
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                          >
                            <CheckCircle2
                              className="w-4 h-4 md:w-5 md:h-5 shrink-0 mt-0.5"
                              style={{ color: colors.text }}
                            />
                            <span className="text-foreground text-xs md:text-sm">
                              {feature}
                            </span>
                          </motion.li>
                        ))}
                      </ul>
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="relative"
                      >
                        {/* Button glow */}
                        <motion.div
                          className="absolute -inset-0.5 rounded-lg opacity-60 blur-sm"
                          style={{
                            background: `linear-gradient(90deg, ${colors.glow}, ${program.color === "cyan" ? "rgb(0, 180, 255)" : "rgb(255, 100, 150)"})`,
                          }}
                          animate={{
                            opacity: [0.4, 0.7, 0.4],
                          }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                        <Button
                          className={`w-full text-xs md:text-sm h-9 md:h-10 border-0 bg-gradient-to-r ${colors.gradient} hover:opacity-90 relative z-10`}
                          asChild
                        >
                          <Link href="#contact">
                            {program.cta}
                            <ArrowRight className="ml-2 h-3.5 w-3.5 md:h-4 md:w-4" />
                          </Link>
                        </Button>
                      </motion.div>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
