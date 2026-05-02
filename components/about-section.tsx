"use client"

import { motion } from "framer-motion"
import { BookOpen, Users, Headphones, Laptop } from "lucide-react"

const features = [
  {
    icon: BookOpen,
    title: "Immersive Curriculum",
    description:
      "Interactive VR-based lessons in Mathematics, Science, and Computer Science designed for engaging learning.",
  },
  {
    icon: Users,
    title: "Expert Tutor Support",
    description:
      "Dedicated tutors guide students through every step of their immersive learning journey.",
  },
  {
    icon: Headphones,
    title: "Technical Assistance",
    description:
      "Full technical support for VR headset setup and troubleshooting throughout the program.",
  },
  {
    icon: Laptop,
    title: "Flexible Learning",
    description:
      "Both VR headset-based and laptop-based learning environments to suit different needs.",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
}

export function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-card relative overflow-hidden">
      {/* Subtle grid pattern background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, var(--primary) 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }}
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
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-xs md:text-sm font-semibold text-primary uppercase tracking-wider mb-2 md:mb-3"
          >
            About VRTEX
          </motion.p>
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-card-foreground mb-4 md:mb-6 text-balance">
            Pioneering Immersive Education in Texas
          </h2>
          <p className="text-sm md:text-base lg:text-lg text-muted-foreground leading-relaxed text-pretty">
            VRTEX is a groundbreaking program under the Learning Interactive
            Visualization Experience (LIVE) Lab at Texas A&amp;M University. We
            partner with leading educational VR organizations like Prisms VR and
            HelloWorld CS to deliver transformative learning experiences using
            Meta Quest headsets.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              whileHover={{
                scale: 1.03,
                rotateY: 5,
                rotateX: -5,
                transition: { duration: 0.2 },
              }}
              style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
              className="p-4 md:p-6 rounded-xl bg-background border border-border hover:border-primary/30 transition-colors group relative"
            >
              {/* Glow effect on hover */}
              <motion.div
                className="absolute inset-0 rounded-xl bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ filter: "blur(20px)" }}
              />

              <motion.div
                className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-3 md:mb-4 group-hover:bg-primary/20 transition-colors relative z-10"
                whileHover={{
                  rotate: [0, -10, 10, 0],
                  transition: { duration: 0.4 },
                }}
              >
                <feature.icon className="w-5 h-5 md:w-6 md:h-6 text-primary" />
              </motion.div>
              <h3 className="text-base md:text-lg font-semibold text-foreground mb-1.5 md:mb-2 relative z-10">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-xs md:text-sm leading-relaxed relative z-10">
                {feature.description}
              </p>

              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-primary/30 rounded-tr-lg" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
