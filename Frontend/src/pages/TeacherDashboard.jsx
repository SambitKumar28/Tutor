import React, { useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { bookings, reviews } from "../assets/data";

import {
  Calendar,
  DollarSign,
  Star,
  Users,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react";

import DashboardSidebar from "../component/dashboard/SideBar";
import DashboardHeader from "../component/dashboard/Header";

const TeacherDashboard = () => {
  const { user, logout } = useContext(AppContext);
  const navigate = useNavigate();

  // =========================
  // 🔐 AUTH + PROFILE CHECK
  // =========================
  useEffect(() => {
    if (!user) {
      navigate("/login", { replace: true });
      return;
    }

    if (user.role?.toLowerCase() !== "teacher") {
      navigate("/login", { replace: true });
      return;
    }

    const teacherProfiles =
      JSON.parse(localStorage.getItem("teachers")) || [];

    const myProfile = teacherProfiles.find(
      (t) => t.email === user.email
    );

    if (!myProfile) {
      navigate("/teacher/create-profile", { replace: true });
    }
  }, [user, navigate]);

  if (!user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  // =========================
  // 📊 Dynamic Calculations
  // =========================

  const myBookings = bookings.filter(
    (b) => b.teacherEmail === user.email
  );

  const pendingBookings = myBookings.filter(
    (b) => b.status === "pending"
  );

  const confirmedBookings = myBookings.filter(
    (b) => b.status === "confirmed"
  );

  const totalEarnings = confirmedBookings.reduce(
    (total, booking) => total + booking.amount,
    0
  );

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce((acc, r) => acc + r.rating, 0) /
          reviews.length
        ).toFixed(1)
      : "0";

  const stats = [
    {
      label: "Total Bookings",
      value: myBookings.length,
      change: "+12%",
      icon: Calendar,
    },
    {
      label: "Total Earnings",
      value: `Rs. ${totalEarnings}`,
      change: "+8%",
      icon: DollarSign,
    },
    {
      label: "Average Rating",
      value: averageRating,
      change: "+0.2",
      icon: Star,
    },
    {
      label: "Total Students",
      value: new Set(myBookings.map((b) => b.studentName)).size,
      change: "+15%",
      icon: Users,
    },
  ];

  const recentReviews = reviews.slice(0, 3);

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <DashboardSidebar type="teacher" user={user} logout={logout} />

      <div className="flex flex-1 flex-col overflow-hidden">
        <DashboardHeader
          title="Dashboard"
          type="teacher"
          user={user}
          logout={logout}
        />

        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          {/* Welcome Section */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-foreground">
              Welcome back, {user.name} 👋
            </h2>
            <p className="text-muted-foreground">
              Here's what's happening with your tutoring business.
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-border p-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">
                      {stat.label}
                    </p>
                    <p className="text-2xl font-bold text-foreground">
                      {stat.value}
                    </p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <stat.icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-1 text-sm text-green-600">
                  <TrendingUp className="h-4 w-4" />
                  {stat.change} from last month
                </div>
              </div>
            ))}
          </div>

          {/* Pending + Reviews */}
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {/* Pending Bookings */}
            <div className="rounded-lg border border-border">
              <div className="p-4 border-b border-border">
                <h3 className="font-semibold">
                  Pending Booking Requests
                </h3>
              </div>

              <div className="p-4 space-y-4">
                {pendingBookings.length > 0 ? (
                  pendingBookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="flex items-center justify-between rounded-lg border border-border p-4"
                    >
                      <div>
                        <p className="font-medium">
                          {booking.studentName}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {booking.subject} - {booking.date} at{" "}
                          {booking.time}
                        </p>
                        <div className="mt-1 inline-flex items-center gap-1 text-xs border px-2 py-1 rounded">
                          <Clock className="h-3 w-3" />
                          {booking.mode}
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button className="px-3 py-1 border rounded text-sm flex items-center gap-1">
                          <XCircle className="h-4 w-4" />
                          Decline
                        </button>
                        <button className="px-3 py-1 bg-primary text-white rounded text-sm flex items-center gap-1">
                          <CheckCircle className="h-4 w-4" />
                          Accept
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-muted-foreground py-6">
                    No pending requests
                  </p>
                )}
              </div>
            </div>

            {/* Recent Reviews */}
            <div className="rounded-lg border border-border p-4">
              <h3 className="font-semibold mb-4">
                Recent Reviews
              </h3>

              <div className="space-y-4">
                {recentReviews.map((review) => (
                  <div
                    key={review.id}
                    className="border-b border-border pb-4 last:border-0"
                  >
                    <div className="flex items-center justify-between">
                      <p className="font-medium">
                        {review.studentName}
                      </p>
                      <div className="flex items-center gap-1">
                        {Array.from({
                          length: review.rating,
                        }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-4 w-4 fill-primary text-primary"
                          />
                        ))}
                      </div>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {review.comment}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {review.createdAt}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Upcoming Sessions */}
          <div className="mt-6 rounded-lg border border-border p-4">
            <h3 className="font-semibold mb-4">
              Upcoming Sessions
            </h3>

            <div className="space-y-4">
              {confirmedBookings.slice(0, 5).map((booking) => (
                <div
                  key={booking.id}
                  className="flex items-center justify-between rounded-lg border border-border p-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                      <Calendar className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">
                        {booking.studentName}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {booking.subject}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-medium">
                      {booking.date}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {booking.time}
                    </p>
                  </div>

                  <div className="text-xs border px-2 py-1 rounded">
                    {booking.mode}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default TeacherDashboard;