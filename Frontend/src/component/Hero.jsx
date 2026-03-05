import { BookOpen, Star, Users } from 'lucide-react'
import React from 'react'

const Hero = () => {
  return (
    <section className='relative overflow-hidden bg-background py-16 sm:py-24 lg:py-32'>
        <div className='absolute inset-0 -z-10 '>
            <div className='absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(var(--primary)/0.1),transparent_50%)]'/>
        </div>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
            <div className='text-center'>
                <h1 className='text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl'>Find the perfect Tutor
                    <span className='block text-primary'>for Your Learning Journey</span>
                </h1>
                 <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
                      Connect with qualified, experienced tutors for all subjects. 
                      Whether online or in-person, find the right teacher to help you achieve your academic goals.
                </p>
            </div>
             <div className="mt-16 grid gap-8 sm:grid-cols-3">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <Users className="h-7 w-7 text-primary" />
            </div>
            <p className="mt-4 text-3xl font-bold text-foreground">500+</p>
            <p className="text-sm text-muted-foreground">Verified Tutors</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <BookOpen className="h-7 w-7 text-primary" />
            </div>
            <p className="mt-4 text-3xl font-bold text-foreground">50+</p>
            <p className="text-sm text-muted-foreground">Subjects Covered</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <Star className="h-7 w-7 text-primary" />
            </div>
            <p className="mt-4 text-3xl font-bold text-foreground">4.8</p>
            <p className="text-sm text-muted-foreground">Average Rating</p>
          </div>
        </div>
        </div>
    </section>
  )
}

export default Hero
