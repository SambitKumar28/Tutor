
import { ArrowRight, MapPin, Star,CheckCircle, Badge, } from 'lucide-react'
import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from "axios"
import  { AppContext } from '../context/AppContext'


const TeacherCard = () => {
    // const {teachers}=useContext(AppContext)
      const [teachers, setTeachers] = useState([])
      const [loading, setLoading] = useState(true)


    useEffect(() => {
  const fetchTeachers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/teachers")
      // console.log("API Response:", res.data)   // 👈 ADD THIS
      setTeachers(res.data)
        // console.log("Teachers from API:", res.data)
    } catch (error) {
      console.error("Error fetching teachers:", error)
    } finally {
      setLoading(false)
    }
    // console.log("Teachers state:", teachers)
  }

  fetchTeachers()
}, [])



  return (
    <section className='py-16 sm:py-24'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
            <div className='flex items-end justify-between'>
                <div>
                    <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>Top Rated Teachers</h2>
                    <p className='mt-4 max-w-2xl text-muted-foreground'>Learn from experienced and highly-rated tutors trusted by thousands of students</p>
                </div>
                <Link to="/teachers" className='text-sm font-medium text-primary hover:text-primary/80 flex items-center gap-1'>
                    View All
                    <ArrowRight size={16} /></Link>
            </div>
            
   <div className="mt-10 grid gap-6 lg:grid-cols-2">

          {Array.isArray(teachers) &&
            teachers.map((teacher) => (

              <div key={teacher._id} className="border rounded-xl overflow-hidden hover:shadow-lg transition">

                <div className="flex flex-col sm:flex-row">

                  {/* Image */}
                  <div className="relative w-full sm:w-40 h-40">
                    <img
                       src={teacher.photo || "https://via.placeholder.com/150"}
                       alt="teacher"
                       className="w-full h-full object-cover"
                    />

                    {teacher.verified && (
                      <div className="absolute right-2 top-2 flex items-center gap-1 bg-green-500 text-white px-2 py-1 text-xs rounded-full">
                        <CheckCircle className="h-3 w-3" />
                        Verified
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col justify-between p-4">

                    <div>
                      <div className="flex justify-between">
                        <div>
                          <Link to={`/teachers/${teacher._id}`}>
                            <h3 className="font-semibold">
                               {teacher.user?.name}
                            </h3>
                          </Link>

                          <div className="flex items-center gap-1 text-sm text-gray-500">
                            <MapPin className="h-3 w-3" />
                            {teacher.location}
                          </div>
                        </div>

                        <div className="flex items-center gap-1 bg-blue-100 px-2 py-1 rounded">
                          <Star className="h-4 w-4 text-yellow-500" />
                          <span>{teacher.rating}</span>
                        </div>
                      </div>

                      <p className="mt-2 text-sm text-gray-600">
                        {teacher.bio}
                      </p>

                      {/* Subjects */}
                      <div className="mt-3 flex flex-wrap gap-2">
                        {Array.isArray(teacher.subjects) &&
                          teacher.subjects.map((subject) => (
                            <span
                              key={subject}
                              className="text-xs bg-gray-200 px-2 py-1 rounded"
                            >
                              {subject}
                            </span>
                          ))}
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="mt-4 flex justify-between items-center border-t pt-4">
                      <p className="font-bold">
                        Rs. {teacher.fees}/hr
                      </p>

                      <div className="flex gap-3">
                        <Link to={`/teachers/${teacher._id}`} className="text-blue-600 text-sm">
                          View Profile
                        </Link>

                        <Link to={`/teachers/${teacher._id}?book=true`} className="text-green-600 text-sm">
                          Book Now
                        </Link>
                      </div>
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

export default TeacherCard
