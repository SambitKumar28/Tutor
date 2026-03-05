import React from 'react'

import { Search, UserCheck, CalendarCheck, Sparkles } from "lucide-react"

const steps = [
  {
    icon: Search,
    title: "Search for Tutors",
    description: "Browse through our extensive list of qualified tutors. Filter by subject, location, experience, and more.",
  },
  {
    icon: UserCheck,
    title: "Choose Your Tutor",
    description: "Review profiles, read student reviews, and select the perfect tutor that matches your learning style.",
  },
  {
    icon: CalendarCheck,
    title: "Book a Session",
    description: "Schedule a session at your convenience. Choose between online classes or in-person tutoring.",
  },
  {
    icon: Sparkles,
    title: "Start Learning",
    description: "Begin your personalized learning journey and achieve your academic goals with expert guidance.",
  },
]
const HowItWork = () => {
  return (
    <section className="bg-muted/30 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            How It Works
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Getting started with TutorFind is easy. Follow these simple steps to find your perfect tutor.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.title} className="relative text-center">
              {index < steps.length - 1 && (
                <div className="absolute left-1/2 top-8 hidden h-0.5 w-full bg-border lg:block" />
              )}
              <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <step.icon className="h-7 w-7" />
                <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
                  {index + 1}
                </span>
              </div>
              <h3 className="mt-6 text-lg font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWork
