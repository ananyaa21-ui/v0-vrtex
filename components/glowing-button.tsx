"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { type ReactNode } from "react"

interface GlowingButtonProps {
  children: ReactNode
  href: string
  variant?: "primary" | "outline"
  className?: string
}

export function GlowingButton({ children, href, variant = "primary", className = "" }: GlowingButtonProps) {
  return (
    <motion.div
      className="relative inline-block"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
    >
      {variant === "primary" && (
        <motion.div
          className="absolute inset-0 rounded-lg bg-primary/50 blur-lg"
          animate={{
            opacity: [0.5, 0.8, 0.5],
            scale: [1, 1.05, 1],
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
      <Button
        asChild
        variant={variant === "outline" ? "outline" : "default"}
        className={`relative z-10 ${className}`}
      >
        <Link href={href}>{children}</Link>
      </Button>
    </motion.div>
  )
}
