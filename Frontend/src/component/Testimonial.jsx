import { Quote, Star } from 'lucide-react'
import React from 'react'


const testimonials = [
  {
    name: "Aditya Sharma",
    role: "Class 12 Student",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop&crop=face",
    content: "TutorFind helped me find an amazing physics teacher who made complex concepts easy to understand. I scored 95% in my board exams!",
    rating: 5,
  },
  {
    name: "Prerna Gupta",
    role: "Parent",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
    content: "As a parent, I was looking for a reliable platform to find tutors for my children. TutorFind exceeded my expectations with their verified teachers.",
    rating: 5,
  },
  {
    name: "Rahul Mehta",
    role: "JEE Aspirant",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    content: "The math and physics tutors I found here are exceptional. Their teaching methods helped me crack JEE with a great rank.",
    rating: 5,
  },
]

const Testimonial = () => {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            What Our Students Say
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Hear from students and parents who found success with our tutors
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="relative overflow-hidden">
              <div className="p-6">
                <Quote className="absolute -right-2 -top-2 h-20 w-20 text-muted/20" />
                <div className="flex gap-0.5">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="mt-4 text-muted-foreground">{testimonial.content}</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="relative h-10 w-10 overflow-hidden rounded-full">
                    <img
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonial
