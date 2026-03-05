import { GraduationCap, Menu, X } from 'lucide-react'
import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const Navbar = () => {

   const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
   const {user , logout} = useContext(AppContext)
   const navigate=useNavigate();

   const handleLogout = () => {
    logout()
    navigate("/")
   }

  return (
   <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
     <div className='mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8'>
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <GraduationCap className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-foreground">TutorFind</span>
        </Link>
       <nav className='hidden items-center gap-6 md:flex'>
         <Link to="/" className="text-sm font-medium text-foreground transition-colors hover:text-primary">
            Home
          </Link>
          <Link to="/teachers" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Find Teachers
          </Link>
        </nav> 
        <div className='hidden items-center gap-3 md:flex'>
        {user ? (
            <button
              onClick={handleLogout}
              className='rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700'
            >
              Logout
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className='rounded-md border px-4 py-2 text-sm font-medium hover:bg-gray-50'
              >
                Log in
              </Link>
              <Link
                to="/register"
                className='rounded-md bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800'
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-foreground md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span className="sr-only">Toggle menu</span>
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
     </div>

      {mobileMenuOpen && (
        <div className="border-t border-border md:hidden">
          <nav className="flex flex-col gap-1 p-4">
            <Link
              to="/"
              className="rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-muted"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/teachers"
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted"
              onClick={() => setMobileMenuOpen(false)}
            >
              Find Teachers
            </Link>
            <div className="mt-4 flex flex-col gap-2">
              {user ? (
                <button
                  onClick={handleLogout}
                  className="rounded-md bg-red-600 px-4 py-2 text-sm text-white"
                >
                  Logout
                </button>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-md border px-4 py-2 text-sm text-center"
                  >
                    Log in
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-md bg-blue-700 px-4 py-2 text-sm text-white text-center"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}

    </header>
  )
}

export default Navbar
