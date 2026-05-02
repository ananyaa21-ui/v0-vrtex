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

export function LearningSection() {
  return (
    <section id="learning" className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
            Learning Experience
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-card-foreground mb-6 text-balance">
            Immersive Curriculum Across Core Subjects
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
            Our VR-powered curriculum transforms traditional subjects into
            engaging, interactive experiences that spark curiosity and deepen
            understanding.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {subjects.map((subject) => (
            <div
              key={subject.title}
              className="group relative rounded-2xl overflow-hidden bg-background border border-border hover:border-primary/30 transition-all hover:shadow-lg"
            >
              <div className="aspect-[4/3] relative overflow-hidden">
                <Image
                  src={subject.image}
                  alt={`${subject.title} VR learning`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {subject.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {subject.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {subject.topics.map((topic) => (
                    <Badge key={topic} variant="secondary" className="text-xs">
                      {topic}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
