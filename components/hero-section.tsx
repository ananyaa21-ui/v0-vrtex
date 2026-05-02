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

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">
              Powered by LIVE Lab at Texas A&amp;M University
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6 text-balance">
            Virtual Reality for{" "}
            <span className="text-primary">Technological</span> and{" "}
            <span className="text-primary">Educational Excellence</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed text-pretty">
            Transforming education through immersive VR experiences. VRTEX
            brings cutting-edge virtual reality learning to students in
            Mathematics, Science, and Computer Science.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button size="lg" asChild className="text-base">
              <Link href="#contact">
                Join the Program
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-base">
              <Link href="#programs">Learn More</Link>
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">K-12 Students</p>
                <p className="text-xs text-muted-foreground">All grade levels</p>
              </div>
            </div>
            <div className="w-px h-8 bg-border hidden sm:block" />
            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground">Partners:</span>
              <span className="text-sm font-medium text-foreground">Prisms VR</span>
              <span className="text-muted-foreground">•</span>
              <span className="text-sm font-medium text-foreground">HelloWorld CS</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
