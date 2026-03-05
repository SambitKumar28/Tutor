import { GraduationCap } from 'lucide-react'
import React from 'react'

const Footer = () => {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <span  className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <GraduationCap className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">TutorFind</span>
            </span>
            <p className="mt-4 text-sm text-muted-foreground">
              Connecting students with qualified tutors for personalized learning experiences.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">For Students</h3>
            <ul className="mt-4 space-y-2">         
                <li className="text-sm text-muted-foreground hover:text-primary">
                  Find Teachers
                </li>           
                <li className="text-sm text-muted-foreground hover:text-primary">
                  Browse Subjects
                </li>           
                <li  className="text-sm text-muted-foreground hover:text-primary">
                  How It Works
                </li>           
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">For Teachers</h3>
            <ul className="mt-4 space-y-2">         
                <li  className="text-sm text-muted-foreground hover:text-primary">
                  Become a Tutor
                </li>         
                <li  className="text-sm text-muted-foreground hover:text-primary">
                  Teacher Dashboard
                </li>         
                <li className="text-sm text-muted-foreground hover:text-primary">
                  Teaching Resources
                </li>            
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Company</h3>
            <ul className="mt-4 space-y-2">           
                <li href="/about" className="text-sm text-muted-foreground hover:text-primary">
                  About Us
                </li>            
                <li className="text-sm text-muted-foreground hover:text-primary">
                  Contact
                </li>              
                <li  className="text-sm text-muted-foreground hover:text-primary">
                  Privacy Policy
                </li>                          
                <li  className="text-sm text-muted-foreground hover:text-primary">
                  Terms of Service
                </li>             
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <p className="text-center text-sm text-muted-foreground">
            2026 TutorFind. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
