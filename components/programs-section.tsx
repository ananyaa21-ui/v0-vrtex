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
    <section id="programs" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
            Our Programs
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
            Two Ways to Experience VR Learning
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
            Whether you&apos;re a school looking to enhance your curriculum or a
            homeschool family seeking innovative education, VRTEX has a program
            designed for you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {programs.map((program) => (
            <Card
              key={program.title}
              className="relative overflow-hidden border-border hover:border-primary/30 transition-all hover:shadow-lg group"
            >
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <program.icon className="w-7 h-7 text-primary" />
                  </div>
                  <Badge variant="secondary">{program.badge}</Badge>
                </div>
                <CardTitle className="text-2xl text-card-foreground">{program.title}</CardTitle>
                <p className="text-muted-foreground mt-2 leading-relaxed">
                  {program.description}
                </p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {program.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-foreground text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full" asChild>
                  <Link href="#contact">
                    {program.cta}
                    <ArrowRight className="ml-2 h-4 w-4" />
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
