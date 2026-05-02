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
      <section id="contact" className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <Card className="max-w-2xl mx-auto text-center">
            <CardContent className="py-16">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-card-foreground mb-4">
                Thank You for Your Interest!
              </h3>
              <p className="text-muted-foreground mb-6">
                We&apos;ve received your information and will be in touch soon
                to discuss how VRTEX can transform learning for your students.
              </p>
              <Button onClick={() => setIsSubmitted(false)} variant="outline">
                Submit Another Response
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    )
  }

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
            Get Started
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
            Join the Future of Education
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
            Ready to bring immersive VR learning to your students? Fill out the
            form below and our team will reach out to discuss how VRTEX can work
            for you.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-card-foreground">Email</p>
                    <p className="text-sm text-muted-foreground">
                      vrtex@tamu.edu
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-card-foreground">Phone</p>
                    <p className="text-sm text-muted-foreground">
                      (979) 555-VRTX
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-card-foreground">Location</p>
                    <p className="text-sm text-muted-foreground">
                      LIVE Lab, Texas A&amp;M University
                      <br />
                      College Station, TX
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Our Partners</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 rounded-lg bg-muted">
                  <p className="font-medium text-card-foreground">Prisms VR</p>
                  <p className="text-xs text-muted-foreground">
                    Math & Science VR Curriculum
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-muted">
                  <p className="font-medium text-card-foreground">HelloWorld CS</p>
                  <p className="text-xs text-muted-foreground">
                    Computer Science Education
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Form */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Interest Form</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit}>
                <FieldGroup className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field>
                      <FieldLabel>Full Name *</FieldLabel>
                      <Input placeholder="Your name" required />
                    </Field>
                    <Field>
                      <FieldLabel>Email Address *</FieldLabel>
                      <Input type="email" placeholder="you@example.com" required />
                    </Field>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field>
                      <FieldLabel>Phone Number</FieldLabel>
                      <Input type="tel" placeholder="(555) 555-5555" />
                    </Field>
                    <Field>
                      <FieldLabel>Your Role *</FieldLabel>
                      <Select required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your role" />
                        </SelectTrigger>
                        <SelectContent>
                          {roles.map((role) => (
                            <SelectItem key={role} value={role.toLowerCase()}>
                              {role}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </Field>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field>
                      <FieldLabel>Organization / School Name</FieldLabel>
                      <Input placeholder="Your school or organization" />
                    </Field>
                    <Field>
                      <FieldLabel>Grade Levels</FieldLabel>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select grade level" />
                        </SelectTrigger>
                        <SelectContent>
                          {gradeLevels.map((level) => (
                            <SelectItem key={level} value={level.toLowerCase()}>
                              {level}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </Field>
                  </div>

                  <Field>
                    <FieldLabel>Areas of Interest</FieldLabel>
                    <div className="grid grid-cols-2 gap-3 mt-2">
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
                          />
                          <span className="text-sm text-foreground">
                            {interest.label}
                          </span>
                        </label>
                      ))}
                    </div>
                  </Field>

                  <Field>
                    <FieldLabel>Message or Questions</FieldLabel>
                    <Textarea
                      placeholder="Tell us more about your needs or ask any questions..."
                      rows={4}
                    />
                  </Field>

                  <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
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
