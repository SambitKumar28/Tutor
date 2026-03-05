import { ArrowRight, User, Users } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'

const Action = () => {
  return (
    <section className="bg-primary py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:justify-between">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
              Ready to Start Learning?
            </h2>
            <p className="mt-4 max-w-xl text-primary-foreground/80">
              Join thousands of students who have improved their grades and achieved their academic goals with our expert tutors.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
      
      {/* Get Started Button */}
      <Link to="/register">
        <button className="flex items-center justify-center px-6 py-3 text-lg font-medium bg-white text-black rounded-md hover:bg-gray-200 transition">
          Get Started Free
          <ArrowRight className="ml-2 h-4 w-4" />
        </button>
      </Link>

      {/* Become a Tutor Button */}
      <Link to="/register?role=teacher">
        <button className="flex items-center justify-center px-6 py-3 text-lg font-medium border border-white text-white rounded-md hover:bg-white/10 transition">
          <Users className="mr-2 h-4 w-4" />
          Become a Tutor
        </button>
      </Link>

    </div>
        </div>
      </div>
    </section>
  )
}

export default Action
