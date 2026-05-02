import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, GraduationCap, Sparkles } from "lucide-react"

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
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/70" />
      </div>

      <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-4 md:mb-6">
            <Sparkles className="w-3.5 h-3.5 md:w-4 md:h-4 text-primary" />
            <span className="text-xs md:text-sm font-medium text-primary">
              Powered by LIVE Lab at Texas A&amp;M University
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground leading-tight mb-4 md:mb-6 text-balance">
            Virtual Reality for{" "}
            <span className="text-primary">Technological</span> and{" "}
            <span className="text-primary">Educational Excellence</span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground mb-6 md:mb-8 leading-relaxed text-pretty">
            Transforming education through immersive VR experiences. VRTEX
            brings cutting-edge virtual reality learning to students in
            Mathematics, Science, and Computer Science.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mb-8 md:mb-12">
            <Button size="default" asChild className="text-sm md:text-base md:h-11 md:px-6">
              <Link href="#contact">
                Join the Program
                <ArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5" />
              </Link>
            </Button>
            <Button size="default" variant="outline" asChild className="text-sm md:text-base md:h-11 md:px-6">
              <Link href="#programs">Learn More</Link>
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-4 md:gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <GraduationCap className="w-4 h-4 md:w-5 md:h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs md:text-sm font-medium text-foreground">K-12 Students</p>
                <p className="text-[10px] md:text-xs text-muted-foreground">All grade levels</p>
              </div>
            </div>
            <div className="w-px h-6 md:h-8 bg-border hidden sm:block" />
            <div className="flex items-center gap-2 md:gap-3">
              <span className="text-xs md:text-sm text-muted-foreground">Partners:</span>
              <span className="text-xs md:text-sm font-medium text-foreground">Prisms VR</span>
              <span className="text-muted-foreground">•</span>
              <span className="text-xs md:text-sm font-medium text-foreground">HelloWorld CS</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
