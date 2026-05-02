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

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
            About VRTEX
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-card-foreground mb-6 text-balance">
            Pioneering Immersive Education in Texas
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
            VRTEX is a groundbreaking program under the Learning Interactive
            Visualization Experience (LIVE) Lab at Texas A&amp;M University. We
            partner with leading educational VR organizations like Prisms VR and
            HelloWorld CS to deliver transformative learning experiences using
            Meta Quest headsets.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="p-6 rounded-xl bg-background border border-border hover:border-primary/30 transition-colors group"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
