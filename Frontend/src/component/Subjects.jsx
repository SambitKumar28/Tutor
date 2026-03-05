import React from 'react'
import { 
  Calculator, 
  Atom, 
  FlaskConical, 
  Dna, 
  BookOpen, 
  Languages, 
  Landmark, 
  Globe, 
  Code, 
  TrendingUp, 
  Receipt, 
  Music 
} from "lucide-react"
import { div } from 'framer-motion/client'

const subjectIcons= {
  "Mathematics": <Calculator className="h-6 w-6" />,
  "Physics": <Atom className="h-6 w-6" />,
  "Chemistry": <FlaskConical className="h-6 w-6" />,
  "Biology": <Dna className="h-6 w-6" />,
  "English": <BookOpen className="h-6 w-6" />,
  "Hindi": <Languages className="h-6 w-6" />,
  "History": <Landmark className="h-6 w-6" />,
  "Geography": <Globe className="h-6 w-6" />,
  "Computer Science": <Code className="h-6 w-6" />,
  "Economics": <TrendingUp className="h-6 w-6" />,
  "Accounting": <Receipt className="h-6 w-6" />,
  "Music": <Music className="h-6 w-6" />,
}

const popularSubjects = [
  { name: "Mathematics", teachers: 120 },
  { name: "Physics", teachers: 85 },
  { name: "Chemistry", teachers: 72 },
  { name: "Biology", teachers: 64 },
  { name: "English", teachers: 95 },
  { name: "Computer Science", teachers: 56 },
  { name: "Economics", teachers: 48 },
  { name: "History", teachers: 38 },
]

const Subjects = () => {
  return (
      <section className='bg-muted/30 py-16 sm:py-24'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
            <div className='text-center'>
                <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>Browse By Subjects</h2>
                <p className='mx-auto mt-4 max-w-2xl text-muted-foreground'>Find expert tutors in a wide range of subjects tailored to your learning needs</p>
            </div>
            <div className='mt-12 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
                {popularSubjects.map((subject)=>(
                    <div key={subject.name} >
                        <div className='group cursor-pointer transition-all hover:border-primary hover:shadow-md'>
                            <div className='flex items-center gap-4 p-4'>
                                <div className='flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground'>
                                   {subjectIcons[subject.name]}
                               </div>
                              <div>
                                  <h3 className='text-lg font-semibold text-foreground'>{subject.name}</h3>
                                  <p className='text-sm text-muted-foreground'>{subject.teachers}tutors</p>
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

export default Subjects
