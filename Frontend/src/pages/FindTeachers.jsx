import { useContext, useEffect, useMemo, useState } from "react"
import { useSearchParams } from "react-router-dom"
import { AppContext } from "../context/AppContext"
import TeacherCard from "../component/TeacherCard"
import axios from "axios"


const FindTeachers = () => {
  const { subjects, locations } = useContext(AppContext)
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("rating")
  const [teachers, setTeachers] = useState([])
  const [loading, setLoading] = useState(true)

  // Get filters from URL
  const subject = searchParams.get("subject") || ""
  const location = searchParams.get("location") || ""
  const mode = searchParams.get("mode") || ""
  const verified = searchParams.get("verified") === "true"

  // Fetch teachers from backend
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

  // Update URL filter
  const updateFilter = (key, value) => {
    const params = new URLSearchParams(searchParams)

    if (!value || value === "all") {
      params.delete(key)
    } else {
      params.set(key, value)
    }

    setSearchParams(params)
  }

  // Filter + Sort logic
  const filteredTeachers = useMemo(() => {
    if (!teachers || teachers.length === 0) return []

    let result = [...teachers]

    if (subject) {
      result = result.filter(t =>
        t.subjects?.includes(subject)
      )
    }

    if (location) {
      result = result.filter(t =>
        t.location?.toLowerCase().includes(location.toLowerCase())
      )
    }

    if (mode) {
      result = result.filter(t =>
        t.mode === mode || t.mode === "both"
      )
    }

    if (verified) {
      result = result.filter(t => t.verified)
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter(t =>
       t.user?.name?.toLowerCase().includes(query) ||
        t.subjects.some(s => s.toLowerCase().includes(query))
      )
    }

    // Sorting
    switch (sortBy) {
      case "rating":
        result.sort((a, b) => b.rating - a.rating)
        break
      case "fees-low":
        result.sort((a, b) => a.fees - b.fees)
        break
      case "fees-high":
        result.sort((a, b) => b.fees - a.fees)
        break
      default:
        break
    }

    return result
  }, [teachers, subject, location, mode, verified, searchQuery, sortBy])

  return (
    <div className="min-h-screen px-4 py-8 max-w-7xl mx-auto">

      <h1 className="text-3xl font-bold mb-6">
        Find Your Perfect Tutor
      </h1>

      {/* 🔍 Search + Sort */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">

        <input
          type="text"
          placeholder="Search teacher..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="border rounded-md p-2 w-full md:w-1/2"
        />

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border rounded-md p-2 w-full md:w-1/4"
        >
          <option value="rating">Highest Rated</option>
          <option value="fees-low">Lowest Fees</option>
          <option value="fees-high">Highest Fees</option>
        </select>

      </div>

      <div className="flex flex-col lg:flex-row gap-8">

        {/* 🎯 Filters */}
        <aside className="w-full lg:w-1/4 space-y-4">

          {/* Subject */}
          <div>
            <label className="font-medium block mb-1">Subject</label>
            <select
              value={subject}
              onChange={(e) => updateFilter("subject", e.target.value)}
              className="border rounded-md p-2 w-full"
            >
              <option value="">All</option>
              {subjects.map((sub, index) => (
                <option key={index} value={sub.name}>
                  {sub.name}
                </option>
              ))}
            </select>
          </div>

          {/* Location */}
          <div>
            <label className="font-medium block mb-1">Location</label>
            <select
              value={location}
              onChange={(e) => updateFilter("location", e.target.value)}
              className="border rounded-md p-2 w-full"
            >
              <option value="">All</option>
              {locations.map((loc, index) => (
                <option key={index} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          {/* Mode */}
          <div>
            <label className="font-medium block mb-1">Mode</label>
            <select
              value={mode}
              onChange={(e) => updateFilter("mode", e.target.value)}
              className="border rounded-md p-2 w-full"
            >
              <option value="">Any</option>
              <option value="online">Online</option>
              <option value="offline">Offline</option>
              <option value="both">Both</option>
            </select>
          </div>

          {/* Verified */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={verified}
              onChange={(e) =>
                updateFilter("verified", e.target.checked ? "true" : "")
              }
            />
            <label>Verified Only</label>
          </div>

        </aside>

        {/* 👨‍🏫 Teacher List */}
        <div className="flex-1">

  {loading ? (
    <div className="text-center py-20">
      <p className="text-lg font-medium">Loading teachers...</p>
    </div>
  ) : filteredTeachers.length > 0 ? (
    <div className="grid gap-6">
      {filteredTeachers.map((teacher) => (
        <TeacherCard
          key={teacher._id}
          teacher={teacher}
        />
      ))}
    </div>
  ) : (
    <div className="text-center py-16 border border-dashed rounded-lg">
      <p className="text-lg font-medium">
        No teachers found
      </p>
    </div>
  )}

         </div>

      </div>

    </div>
  )
}

export default FindTeachers