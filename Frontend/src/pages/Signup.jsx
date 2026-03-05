import { AlertCircle, BookOpen, GraduationCap, Loader2, User } from 'lucide-react'
import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const Signup = () => {
  const { register } = useContext(AppContext)


  const [role, setRole] = useState("student");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate=useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters")
      return
    }

    setIsLoading(true);

      const result = register(name,email, password, role)
      if (result === "User already exists") {
        setError("User already exists");
        setIsLoading(false);
        return;
      }

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      console.log({ role, name, email, password });

      setRole("student");
      setName("");
     setEmail("");
     setPassword("");
     setConfirmPassword("");

      navigate("/login", { state: { message: "Account created successfully! Please log in." } });

    }, 1500);
  };



  return (
    <div className='flex min-h-screen items-center justify-center bg-muted/30 px-4 py-8 sm:px-6 lg:px-8'>
      <div className='w-full max-w-md'>
        <div className='text-center'>
          <Link to="/" className='mx-auto  flex items-center justify-center gap-2'>
          <div className='flex h-10 w-10 items-center justify-center rounded-lg bg-primary'>
            <GraduationCap className='h-6 w-6 text-primary-foreground'/>
          </div>
          <span className='text-2xl font-bold text-foreground '>TutorFind</span>
          </Link>
          <h2 className='mt-6 text-2xl font-bold tracking-tight text-foreground'>Create an account</h2>
          <p className="text-gray-500">
             Get started with TutorFind today
          </p>
        </div>
        <div>
          <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                   <div className='flex items-center gap-2 rounded-md bg-red-100 p-3 text-red-600'>
                    <AlertCircle className='h-4 w-4'/>
                    <span className='text-sm'>{error}</span>
                   </div>
              )}
              <div className='space-y-3'>
                <label className='font-medium'>I Want to</label>
                <div className='grid grid-cols-2 gap-4'>
                  <div  onClick={()=> setRole ("student")} 
                    className={`cursor-pointer rounded-lg border-2 p-4 text-center transition 
                      ${role === "student" 
                    ? "border-primary bg-primary/10" 
                    : "border-gray-300"}  `}>
                      <User className='mx-auto mb-2 h-6 w-6 text-primary'/>
                      <span className='text-sm font-medium'>Find a Tutor</span> 
                  </div>
                  <div onClick={()=> setRole ("teacher")}
                    className={`cursor-pointer rounded-lg border-2 p-4 text-center transition 
                      ${role === "teacher" 
                    ? "border-primary bg-primary/10" 
                    : "border-gray-300"}  `}>
                      <BookOpen className='mx-auto mb-2 h-6 w-6 text-primary'/>
                      <span className='text-sm font-medium'>Become a Tutor</span> 
                  </div>
                </div>
              </div>
              <div className="space-y-2">
          <label htmlFor="name" className="block text-sm font-medium">
            Full Name
          </label>
          <input
            id="name"
            type="text"
            placeholder="name"
            className="w-full rounded-md border p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
              <div className="space-y-2">
          <label htmlFor="email" className="block text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="name@example.com"
            className="w-full rounded-md border p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="password" className="block text-sm font-medium">
            Password
          </label>
          <input
            id="password"
            type="password"
            placeholder="Create a password"
            className="w-full rounded-md border p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="confirmPassword" className="block text-sm font-medium">
            Confirm Password
          </label>
          <input
            id="confirmPassword"
            type="password"
            placeholder="Confirm your password"
            className="w-full rounded-md border p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="flex w-full items-center justify-center rounded-md bg-blue-600 p-2 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Create Account
        </button>

          </form>
          <p className="mt-4 text-center text-xs text-gray-500">
        By signing up, you agree to our{" "}
        <Link to="/terms" className="underline hover:text-black">
          Terms of Service
        </Link>{" "}
        and{" "}
        <Link to="/privacy" className="underline hover:text-black">
          Privacy Policy
        </Link>
      </p>
      <div className="flex justify-center mt-6">
      <p className="text-sm text-gray-500">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-medium text-blue-600 hover:underline"
        >
          Sign in
        </Link>
      </p>
    </div>

        </div>
      </div>  
    </div>
  )
}

export default Signup
