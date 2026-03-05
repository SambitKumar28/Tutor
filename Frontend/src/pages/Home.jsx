import React from 'react'
import Hero from '../component/Hero'
import Subjects from '../component/Subjects'
import TeacherCard from '../component/TeacherCard'
import HowItWork from '../component/HowItWork'
import Testimonial from '../component/Testimonial'
import Action from '../component/Action'

const Home = () => {
  return (
    <div>  
      <Hero/>
      <Subjects/>
      <TeacherCard/>
      <HowItWork/>
      <Testimonial/>
      <Action/>
    </div>
  )
}

export default Home
