"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Spinner } from "@/components/ui/spinner"
import { Mail, Phone, MapPin, CheckCircle2 } from "lucide-react"

const roles = [
  "Parent",
  "Teacher",
  "Student",
  "School Administrator",
  "Homeschool Family",
  "Other",
]

const gradeLevels = [
  "Elementary (K-5)",
  "Middle School (6-8)",
  "High School (9-12)",
  "Multiple Grade Levels",
]

const interests = [
  { id: "school", label: "School Programs" },
  { id: "homeschool", label: "Homeschool Programs" },
  { id: "partnership", label: "Partnerships" },
  { id: "general", label: "General Information" },
]

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [selectedInterests, setSelectedInterests] = useState<string[]>([])

  const handleInterestChange = (id: string, checked: boolean) => {
    setSelectedInterests((prev) =>
      checked ? [...prev, id] : prev.filter((i) => i !== id)
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <section id="contact" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <Card className="max-w-2xl mx-auto text-center">
            <CardContent className="py-10 md:py-16">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 md:mb-6">
                <CheckCircle2 className="w-6 h-6 md:w-8 md:h-8 text-primary" />
              </div>
              <h3 className="text-lg md:text-2xl font-bold text-card-foreground mb-3 md:mb-4">
                Thank You for Your Interest!
              </h3>
              <p className="text-sm md:text-base text-muted-foreground mb-4 md:mb-6">
                We&apos;ve received your information and will be in touch soon
                to discuss how VRTEX can transform learning for your students.
              </p>
              <Button onClick={() => setIsSubmitted(false)} variant="outline" className="text-xs md:text-sm">
                Submit Another Response
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    )
  }

  return (
    <section id="contact" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl mx-auto text-center mb-10 md:mb-16">
          <p className="text-xs md:text-sm font-semibold text-primary uppercase tracking-wider mb-2 md:mb-3">
            Get Started
          </p>
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4 md:mb-6 text-balance">
            Join the Future of Education
          </h2>
          <p className="text-sm md:text-base lg:text-lg text-muted-foreground leading-relaxed text-pretty">
            Ready to bring immersive VR learning to your students? Fill out the
            form below and our team will reach out to discuss how VRTEX can work
            for you.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-5 md:gap-8 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-4 md:space-y-6">
            <Card>
              <CardHeader className="p-4 md:p-6 pb-2 md:pb-4">
                <CardTitle className="text-sm md:text-lg">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="p-4 md:p-6 pt-0 md:pt-0 space-y-3 md:space-y-4">
                <div className="flex items-start gap-2.5 md:gap-3">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs md:text-sm font-medium text-card-foreground">Email</p>
                    <p className="text-xs md:text-sm text-muted-foreground">
                      vrtex@tamu.edu
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 md:gap-3">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs md:text-sm font-medium text-card-foreground">Phone</p>
                    <p className="text-xs md:text-sm text-muted-foreground">
                      (979) 555-VRTX
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 md:gap-3">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs md:text-sm font-medium text-card-foreground">Location</p>
                    <p className="text-xs md:text-sm text-muted-foreground">
                      LIVE Lab, Texas A&amp;M University
                      <br />
                      College Station, TX
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="p-4 md:p-6 pb-2 md:pb-4">
                <CardTitle className="text-sm md:text-lg">Our Partners</CardTitle>
              </CardHeader>
              <CardContent className="p-4 md:p-6 pt-0 md:pt-0 space-y-2 md:space-y-3">
                <div className="p-2.5 md:p-3 rounded-lg bg-muted">
                  <p className="text-xs md:text-sm font-medium text-card-foreground">Prisms VR</p>
                  <p className="text-[10px] md:text-xs text-muted-foreground">
                    Math & Science VR Curriculum
                  </p>
                </div>
                <div className="p-2.5 md:p-3 rounded-lg bg-muted">
                  <p className="text-xs md:text-sm font-medium text-card-foreground">HelloWorld CS</p>
                  <p className="text-[10px] md:text-xs text-muted-foreground">
                    Computer Science Education
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Form */}
          <Card className="lg:col-span-2">
            <CardHeader className="p-4 md:p-6 pb-2 md:pb-4">
              <CardTitle className="text-sm md:text-lg">Interest Form</CardTitle>
            </CardHeader>
            <CardContent className="p-4 md:p-6 pt-0 md:pt-0">
              <form onSubmit={handleSubmit}>
                <FieldGroup className="space-y-4 md:space-y-5">
                  <div className="grid sm:grid-cols-2 gap-3 md:gap-4">
                    <Field>
                      <FieldLabel className="text-xs md:text-sm">Full Name *</FieldLabel>
                      <Input placeholder="Your name" required className="text-sm md:text-base h-9 md:h-10" />
                    </Field>
                    <Field>
                      <FieldLabel className="text-xs md:text-sm">Email Address *</FieldLabel>
                      <Input type="email" placeholder="you@example.com" required className="text-sm md:text-base h-9 md:h-10" />
                    </Field>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3 md:gap-4">
                    <Field>
                      <FieldLabel className="text-xs md:text-sm">Phone Number</FieldLabel>
                      <Input type="tel" placeholder="(555) 555-5555" className="text-sm md:text-base h-9 md:h-10" />
                    </Field>
                    <Field>
                      <FieldLabel className="text-xs md:text-sm">Your Role *</FieldLabel>
                      <Select required>
                        <SelectTrigger className="text-sm md:text-base h-9 md:h-10">
                          <SelectValue placeholder="Select your role" />
                        </SelectTrigger>
                        <SelectContent>
                          {roles.map((role) => (
                            <SelectItem key={role} value={role.toLowerCase()} className="text-sm md:text-base">
                              {role}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </Field>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3 md:gap-4">
                    <Field>
                      <FieldLabel className="text-xs md:text-sm">Organization / School Name</FieldLabel>
                      <Input placeholder="Your school or organization" className="text-sm md:text-base h-9 md:h-10" />
                    </Field>
                    <Field>
                      <FieldLabel className="text-xs md:text-sm">Grade Levels</FieldLabel>
                      <Select>
                        <SelectTrigger className="text-sm md:text-base h-9 md:h-10">
                          <SelectValue placeholder="Select grade level" />
                        </SelectTrigger>
                        <SelectContent>
                          {gradeLevels.map((level) => (
                            <SelectItem key={level} value={level.toLowerCase()} className="text-sm md:text-base">
                              {level}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </Field>
                  </div>

                  <Field>
                    <FieldLabel className="text-xs md:text-sm">Areas of Interest</FieldLabel>
                    <div className="grid grid-cols-2 gap-2 md:gap-3 mt-1.5 md:mt-2">
                      {interests.map((interest) => (
                        <label
                          key={interest.id}
                          className="flex items-center gap-2 cursor-pointer"
                        >
                          <Checkbox
                            checked={selectedInterests.includes(interest.id)}
                            onCheckedChange={(checked) =>
                              handleInterestChange(interest.id, checked as boolean)
                            }
                            className="w-3.5 h-3.5 md:w-4 md:h-4"
                          />
                          <span className="text-xs md:text-sm text-foreground">
                            {interest.label}
                          </span>
                        </label>
                      ))}
                    </div>
                  </Field>

                  <Field>
                    <FieldLabel className="text-xs md:text-sm">Message or Questions</FieldLabel>
                    <Textarea
                      placeholder="Tell us more about your needs or ask any questions..."
                      rows={3}
                      className="text-sm md:text-base"
                    />
                  </Field>

                  <Button type="submit" className="w-full text-xs md:text-sm h-9 md:h-11" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <Spinner className="mr-2" />
                        Submitting...
                      </>
                    ) : (
                      "Submit Interest Form"
                    )}
                  </Button>
                </FieldGroup>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
