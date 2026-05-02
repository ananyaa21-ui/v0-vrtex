"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { School, Home, CheckCircle2, ArrowRight } from "lucide-react"

const programs = [
  {
    icon: School,
    title: "School Setup",
    description:
      "VRTEX partners with schools across Texas to bring immersive VR education directly into the classroom.",
    features: [
      "VR headsets provided and set up in schools",
      "Ongoing tutor support for students",
      "Full technical support throughout the program",
      "Curriculum aligned with state standards",
      "Teacher training and resources",
    ],
    badge: "For Schools",
    cta: "Partner Your School",
  },
  {
    icon: Home,
    title: "Homeschool Setup",
    description:
      "Homeschool families receive the same world-class VR learning experience delivered directly to their homes.",
    features: [
      "VR headsets delivered to your home",
      "One-on-one tutor support sessions",
      "Technical assistance for setup and usage",
      "Flexible scheduling for learning",
      "Progress tracking for parents",
    ],
    badge: "For Families",
    cta: "Enroll Your Family",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40, rotateX: -10 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
}

export function ProgramsSection() {
  return (
    <section id="programs" className="py-16 md:py-24 bg-background relative overflow-hidden">
      {/* Animated background gradient */}
      <motion.div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse at 20% 50%, var(--primary) 0%, transparent 50%), radial-gradient(ellipse at 80% 50%, var(--accent) 0%, transparent 50%)",
        }}
        animate={{
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-10 md:mb-16"
        >
          <p className="text-xs md:text-sm font-semibold text-primary uppercase tracking-wider mb-2 md:mb-3">
            Our Programs
          </p>
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4 md:mb-6 text-balance">
            Two Ways to Experience VR Learning
          </h2>
          <p className="text-sm md:text-base lg:text-lg text-muted-foreground leading-relaxed text-pretty">
            Whether you&apos;re a school looking to enhance your curriculum or a
            homeschool family seeking innovative education, VRTEX has a program
            designed for you.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 gap-5 md:gap-8 max-w-5xl mx-auto"
          style={{ perspective: "1000px" }}
        >
          {programs.map((program, index) => (
            <motion.div
              key={program.title}
              variants={cardVariants}
              whileHover={{
                scale: 1.02,
                rotateY: index === 0 ? 3 : -3,
                transition: { duration: 0.3 },
              }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <Card className="relative overflow-hidden border-border hover:border-primary/30 transition-all hover:shadow-xl group h-full">
                {/* Animated border glow */}
                <motion.div
                  className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(135deg, var(--primary) 0%, transparent 50%, var(--accent) 100%)`,
                    padding: "1px",
                    mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                    maskComposite: "xor",
                    WebkitMaskComposite: "xor",
                  }}
                />

                <CardHeader className="p-4 md:p-6 pb-3 md:pb-4 relative z-10">
                  <div className="flex items-center justify-between mb-3 md:mb-4">
                    <motion.div
                      className="w-11 h-11 md:w-14 md:h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors"
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                    >
                      <program.icon className="w-5 h-5 md:w-7 md:h-7 text-primary" />
                    </motion.div>
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      <Badge variant="secondary" className="text-[10px] md:text-xs">
                        {program.badge}
                      </Badge>
                    </motion.div>
                  </div>
                  <CardTitle className="text-lg md:text-2xl text-card-foreground">
                    {program.title}
                  </CardTitle>
                  <p className="text-muted-foreground mt-1.5 md:mt-2 leading-relaxed text-xs md:text-base">
                    {program.description}
                  </p>
                </CardHeader>
                <CardContent className="p-4 md:p-6 pt-0 md:pt-0 relative z-10">
                  <ul className="space-y-2 md:space-y-3 mb-4 md:mb-6">
                    {program.features.map((feature, featureIndex) => (
                      <motion.li
                        key={feature}
                        className="flex items-start gap-2 md:gap-3"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: featureIndex * 0.1 }}
                      >
                        <motion.div
                          whileHover={{ scale: 1.2, rotate: 360 }}
                          transition={{ duration: 0.3 }}
                        >
                          <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-primary shrink-0 mt-0.5" />
                        </motion.div>
                        <span className="text-foreground text-xs md:text-sm">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button className="w-full text-xs md:text-sm h-9 md:h-10 relative overflow-hidden group/btn" asChild>
                      <Link href="#contact">
                        <span className="relative z-10 flex items-center justify-center w-full">
                          {program.cta}
                          <ArrowRight className="ml-2 h-3.5 w-3.5 md:h-4 md:w-4 group-hover/btn:translate-x-1 transition-transform" />
                        </span>
                      </Link>
                    </Button>
                  </motion.div>
                </CardContent>

                {/* Floating particles effect on hover */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 rounded-full bg-primary/40"
                      style={{
                        left: `${20 + i * 15}%`,
                        bottom: "10%",
                      }}
                      animate={{
                        y: [0, -100, 0],
                        opacity: [0, 1, 0],
                      }}
                      transition={{
                        duration: 2,
                        delay: i * 0.2,
                        repeat: Infinity,
                        ease: "easeOut",
                      }}
                    />
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
