"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"

const subjects = [
  {
    title: "Mathematics",
    description:
      "Explore geometry, algebra, and calculus concepts through interactive 3D visualizations that make abstract ideas tangible.",
    image: "/images/vr-math-learning.jpg",
    topics: ["Geometry", "Algebra", "Calculus", "Statistics"],
  },
  {
    title: "Science",
    description:
      "Dive into virtual laboratories, explore the solar system, and witness chemical reactions up close in immersive environments.",
    image: "/images/vr-science-learning.jpg",
    topics: ["Physics", "Chemistry", "Biology", "Earth Science"],
  },
  {
    title: "Computer Science",
    description:
      "Learn coding concepts through visual programming environments and interactive simulations with HelloWorld CS.",
    image: "/images/vr-cs-learning.jpg",
    topics: ["Coding Basics", "Logic", "Algorithms", "Problem Solving"],
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
}

export function LearningSection() {
  return (
    <section id="learning" className="py-16 md:py-24 bg-card relative overflow-hidden">
      {/* Animated mesh gradient background */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 10% 20%, rgba(var(--primary-rgb), 0.05) 0%, transparent 40%),
            radial-gradient(circle at 90% 80%, rgba(var(--accent-rgb), 0.05) 0%, transparent 40%)
          `,
        }}
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      {/* Floating hexagons background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute border border-primary/10"
            style={{
              width: 60 + i * 20,
              height: 60 + i * 20,
              left: `${10 + i * 15}%`,
              top: `${20 + (i % 3) * 30}%`,
              clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
            }}
            animate={{
              rotate: [0, 360],
              scale: [1, 1.1, 1],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{
              duration: 15 + i * 2,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-10 md:mb-16"
        >
          <p className="text-xs md:text-sm font-semibold text-primary uppercase tracking-wider mb-2 md:mb-3">
            Learning Experience
          </p>
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-card-foreground mb-4 md:mb-6 text-balance">
            Immersive Curriculum Across Core Subjects
          </h2>
          <p className="text-sm md:text-base lg:text-lg text-muted-foreground leading-relaxed text-pretty">
            Our VR-powered curriculum transforms traditional subjects into
            engaging, interactive experiences that spark curiosity and deepen
            understanding.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8"
        >
          {subjects.map((subject, index) => (
            <motion.div
              key={subject.title}
              variants={cardVariants}
              whileHover={{
                scale: 1.03,
                rotateY: 5,
                rotateX: -5,
                z: 50,
                transition: { duration: 0.3 },
              }}
              style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
              className="group relative rounded-xl md:rounded-2xl overflow-hidden bg-background border border-border hover:border-primary/40 transition-all hover:shadow-2xl"
            >
              {/* Glowing border on hover */}
              <motion.div
                className="absolute inset-0 rounded-xl md:rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  boxShadow: "0 0 30px 5px rgba(var(--primary-rgb), 0.15)",
                }}
              />

              <div className="aspect-[4/3] relative overflow-hidden">
                <Image
                  src={subject.image}
                  alt={`${subject.title} VR learning`}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

                {/* VR overlay effect */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background:
                      "repeating-linear-gradient(0deg, transparent 0, transparent 2px, rgba(var(--primary-rgb), 0.03) 2px, rgba(var(--primary-rgb), 0.03) 4px)",
                  }}
                />

                {/* Floating subject icon */}
                <motion.div
                  className="absolute top-4 right-4 w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/20 backdrop-blur-sm flex items-center justify-center border border-primary/30"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  <span className="text-lg md:text-xl font-bold text-primary">
                    {subject.title.charAt(0)}
                  </span>
                </motion.div>
              </div>

              <div className="p-4 md:p-6 relative">
                <motion.h3
                  className="text-base md:text-xl font-bold text-foreground mb-2 md:mb-3"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  {subject.title}
                </motion.h3>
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
                        variant="secondary"
                        className="text-[10px] md:text-xs cursor-default hover:bg-primary/20 transition-colors"
                      >
                        {topic}
                      </Badge>
                    </motion.div>
                  ))}
                </div>

                {/* Animated underline */}
                <motion.div
                  className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-primary via-accent to-primary"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                  style={{ originX: 0 }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
