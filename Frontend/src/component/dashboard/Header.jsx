import React, { useState, useRef, useEffect } from "react";
import { Bell, Search, Menu, X } from "lucide-react";
import DashboardSidebar from "./SideBar";


const DashboardHeader = ({ title, type, user, logout }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const notifRef = useRef();
  const profileRef = useRef();

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      {/* HEADER */}
      <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b border-border bg-background px-4 lg:px-6">

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden"
          onClick={() => setMobileMenuOpen(true)}
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Title */}
        <div className="flex-1">
          <h1 className="text-lg font-semibold text-foreground">
            {title}
          </h1>
        </div>

        {/* Search (hidden on small screens) */}
        <div className="hidden md:flex md:flex-1 md:max-w-sm">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full rounded-md border border-border bg-background pl-9 pr-3 py-2 text-sm focus:outline-none"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2">

          {/* Notifications */}
          <div className="relative" ref={notifRef}>
            <button
              className="relative p-2 rounded-md hover:bg-muted"
              onClick={() => setNotifOpen(!notifOpen)}
            >
              <Bell className="h-5 w-5" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-destructive" />
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 rounded-md border border-border bg-background shadow-lg z-50">
                <div className="p-3 font-medium border-b border-border">
                  Notifications
                </div>

                <div className="max-h-80 overflow-y-auto">
                  <div className="p-3 hover:bg-muted cursor-pointer">
                    <p className="text-sm font-medium">
                      New booking request
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Amit Kumar requested a session
                    </p>
                  </div>

                  <div className="p-3 hover:bg-muted cursor-pointer">
                    <p className="text-sm font-medium">
                      New review received
                    </p>
                    <p className="text-xs text-muted-foreground">
                      You received a 5-star review
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Profile Dropdown */}
          <div className="relative" ref={profileRef}>
            <button
              className="rounded-full"
              onClick={() => setProfileOpen(!profileOpen)}
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
              </div>
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-md border border-border bg-background shadow-lg z-50">
                <div className="p-3 font-medium border-b border-border">
                  My Account
                </div>

                <div className="p-2 hover:bg-muted cursor-pointer">
                  Profile
                </div>

                <div className="p-2 hover:bg-muted cursor-pointer">
                  Settings
                </div>

                <div className="border-t border-border mt-1"></div>

                <div
                  className="p-2 hover:bg-muted cursor-pointer text-red-500"
                  onClick={logout}
                >
                  Log out
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* MOBILE SIDEBAR OVERLAY */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />

          <div className="absolute left-0 top-0 h-full w-64 bg-sidebar shadow-lg flex flex-col p-4 transform transition-transform duration-300">
            <button
              className="absolute right-2 top-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X className="h-5 w-5" />
            </button>

            <DashboardSidebar
              type={type}
              user={user}
              logout={logout}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default DashboardHeader;