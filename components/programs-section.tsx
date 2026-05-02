import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import {
  School,
  Home,
  CheckCircle2,
  ArrowRight,
} from "lucide-react"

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

export function ProgramsSection() {
  return (
    <section id="programs" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl mx-auto text-center mb-10 md:mb-16">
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
        </div>

        <div className="grid md:grid-cols-2 gap-5 md:gap-8 max-w-5xl mx-auto">
          {programs.map((program) => (
            <Card
              key={program.title}
              className="relative overflow-hidden border-border hover:border-primary/30 transition-all hover:shadow-lg group"
            >
              <CardHeader className="p-4 md:p-6 pb-3 md:pb-4">
                <div className="flex items-center justify-between mb-3 md:mb-4">
                  <div className="w-11 h-11 md:w-14 md:h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <program.icon className="w-5 h-5 md:w-7 md:h-7 text-primary" />
                  </div>
                  <Badge variant="secondary" className="text-[10px] md:text-xs">{program.badge}</Badge>
                </div>
                <CardTitle className="text-lg md:text-2xl text-card-foreground">{program.title}</CardTitle>
                <p className="text-muted-foreground mt-1.5 md:mt-2 leading-relaxed text-xs md:text-base">
                  {program.description}
                </p>
              </CardHeader>
              <CardContent className="p-4 md:p-6 pt-0 md:pt-0">
                <ul className="space-y-2 md:space-y-3 mb-4 md:mb-6">
                  {program.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 md:gap-3">
                      <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-foreground text-xs md:text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full text-xs md:text-sm h-9 md:h-10" asChild>
                  <Link href="#contact">
                    {program.cta}
                    <ArrowRight className="ml-2 h-3.5 w-3.5 md:h-4 md:w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
