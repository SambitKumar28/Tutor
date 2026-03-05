import React, { useContext, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Calendar,
  Clock,
  BookOpen,
  Heart,
  Star,
  ArrowRight,
  MapPin,
} from "lucide-react";

// Dummy data (replace with your real data)
import DashboardSidebar from "../component/dashboard/SideBar";
import DashboardHeader from "../component/dashboard/Header";
import { bookings, teachersData } from "../assets/data";
import { AppContext } from "../context/AppContext";

const StudentDashboardPage = ({} ) => {
  const { user, isLoading } = useContext(AppContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && (!user || user.role !== "student")) {
      navigate("/login");
    }
  }, [user, isLoading, navigate]);

  if (isLoading || !user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  const upcomingBookings = bookings
    .filter((b) => b.status === "confirmed")
    .slice(0, 3);

  const savedTeachers = teachersData.slice(0, 4);

  const recommendedTeachers = teachersData
    .filter((t) => t.verified && t.rating >= 4.7)
    .slice(0, 3);

  return (
    <div className="flex min-h-screen bg-background">

      {/* Sidebar */}
      <div className="hidden lg:flex">
        <DashboardSidebar type="student" user={user} />
      </div>

      {/* Main Content */}
      <div className="flex flex-1 flex-col">

        <DashboardHeader
          title="Dashboard"
          type="student"
          user={user}
        />

        <main className="flex-1 overflow-y-auto p-4 lg:p-6">

          {/* Welcome */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-foreground">
              Welcome back, {user.name}!
            </h2>
            <p className="text-muted-foreground">
              Track your learning progress and manage your sessions.
            </p>
          </div>

          {/* Stat Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">

            <div className="rounded-lg border border-border p-6 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">12</p>
                <p className="text-sm text-muted-foreground">Total Sessions</p>
              </div>
            </div>

            <div className="rounded-lg border border-border p-6 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">24</p>
                <p className="text-sm text-muted-foreground">Hours Learned</p>
              </div>
            </div>

            <div className="rounded-lg border border-border p-6 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">5</p>
                <p className="text-sm text-muted-foreground">Subjects</p>
              </div>
            </div>

            <div className="rounded-lg border border-border p-6 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Heart className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {savedTeachers.length}
                </p>
                <p className="text-sm text-muted-foreground">
                  Saved Teachers
                </p>
              </div>
            </div>

          </div>

          {/* Upcoming + Saved */}
          <div className="mt-6 grid gap-6 lg:grid-cols-2">

            {/* Upcoming Sessions */}
            <div className="rounded-lg border border-border">
              <div className="flex items-center justify-between p-4 border-b border-border">
                <div>
                  <h3 className="font-semibold">Upcoming Sessions</h3>
                  <p className="text-sm text-muted-foreground">
                    Your scheduled tutoring sessions
                  </p>
                </div>
                <Link
                  to="/student/dashboard/bookings"
                  className="text-sm flex items-center gap-1"
                >
                  View All <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="p-4 space-y-4">
                {upcomingBookings.length > 0 ? (
                  upcomingBookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="flex items-center justify-between rounded-lg border border-border p-4"
                    >
                      <div className="flex items-center gap-4">
                        <Calendar className="h-5 w-5 text-primary" />
                        <div>
                          <p className="font-medium">
                            {booking.teacherName}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {booking.subject}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">
                          {booking.date}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {booking.time}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-6">
                    <p className="text-muted-foreground">
                      No upcoming sessions
                    </p>
                    <Link
                      to="/teachers"
                      className="inline-block mt-4 px-4 py-2 bg-primary text-white rounded-md"
                    >
                      Find a Teacher
                    </Link>
                  </div>
                )}
              </div>
            </div>

            {/* Saved Teachers */}
            <div className="rounded-lg border border-border p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Saved Teachers</h3>
                <Link to="/student/dashboard/saved" className="text-sm">
                  View All
                </Link>
              </div>

              <div className="space-y-4">
                {savedTeachers.slice(0, 3).map((teacher) => (
                  <div
                    key={teacher.id}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={teacher.photo}
                        alt={teacher.name}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-medium">{teacher.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {teacher.subjects.join(", ")}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-primary fill-primary" />
                      <span className="text-sm">{teacher.rating}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recommended Teachers */}
          <div className="mt-6 rounded-lg border border-border p-4">
            <h3 className="font-semibold mb-4">
              Recommended Teachers
            </h3>

            <div className="grid gap-4 md:grid-cols-3">
              {recommendedTeachers.map((teacher) => (
                <div
                  key={teacher.id}
                  className="rounded-lg border border-border p-4"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={teacher.photo}
                      alt={teacher.name}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-medium">{teacher.name}</p>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        {teacher.location}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center gap-1">
                    <Star className="h-4 w-4 text-primary fill-primary" />
                    <span className="text-sm font-medium">
                      {teacher.rating}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      ({teacher.totalReviews})
                    </span>
                  </div>

                  <p className="mt-2 text-sm font-medium">
                    Rs. {teacher.fees}/hr
                  </p>

                  <Link
                    to={`/teachers/${teacher.id}`}
                    className="block mt-3 text-center bg-primary text-white py-2 rounded-md"
                  >
                    View Profile
                  </Link>
                </div>
              ))}
            </div>
          </div>

        </main>
      </div>
    </div>
  );
};

export default StudentDashboardPage;