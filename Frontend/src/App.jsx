import React, { useContext } from 'react'
import Navbar from './component/Navbar'
import Footer from './component/Footer'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Home from './pages/Home'
import FindTeachers from './pages/FindTeachers'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AppContextProvider from './context/AppContext'
import StudentDashboard from './pages/StudentDashboard'
import TeacherDashboard from './pages/TeacherDashboard'
import ProtectedRoute from './component/ProtectedRoute'
import TeacherProfilePage from './pages/TeacherProfilePage'

const App = () => {

  return (
    <AppContextProvider>
      <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/teachers" element={<FindTeachers/>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Signup />} />
        <Route
            path="/student-dashboard"
            element={
              <ProtectedRoute role="student">
                <StudentDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/teacher/dashboard"
            element={
              <ProtectedRoute role="teacher">
                <TeacherDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/teacher/create-profile"
            element={
              <ProtectedRoute role="teacher">
                <TeacherProfilePage />
              </ProtectedRoute>
            }
          />
      </Routes>

          
  
      <Footer/>
    </BrowserRouter>
    </AppContextProvider>
  )
}

export default App
