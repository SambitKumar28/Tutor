import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  GraduationCap,
  LayoutDashboard,
  User,
  Calendar,
  MessageSquare,
  Star,
  Settings,
  LogOut,
  BookOpen,
  Users,
  Heart,
  BarChart,
  FileText,
  Menu,
  X,
} from "lucide-react";

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

const teacherNavItems = [
  { href: "/teacher/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/teacher/dashboard/profile", label: "My Profile", icon: User },
  { href: "/teacher/dashboard/bookings", label: "Bookings", icon: Calendar },
  { href: "/teacher/dashboard/messages", label: "Messages", icon: MessageSquare },
  { href: "/teacher/dashboard/reviews", label: "Reviews", icon: Star },
  { href: "/teacher/dashboard/settings", label: "Settings", icon: Settings },
];

const studentNavItems = [
  { href: "/student/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/student/dashboard/bookings", label: "My Bookings", icon: Calendar },
  { href: "/student/dashboard/saved", label: "Saved Teachers", icon: Heart },
  { href: "/student/dashboard/messages", label: "Messages", icon: MessageSquare },
  { href: "/student/dashboard/settings", label: "Settings", icon: Settings },
];

const adminNavItems = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/teachers", label: "Teachers", icon: BookOpen },
  { href: "/admin/subjects", label: "Subjects", icon: FileText },
  { href: "/admin/reports", label: "Reports", icon: BarChart },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

const DashboardSidebar = ({ type, user, logout }) => {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const navItems =
    type === "teacher"
      ? teacherNavItems
      : type === "student"
      ? studentNavItems
      : adminNavItems;

  return (
    <aside
      className={cn(
        "h-screen bg-sidebar border-r border-sidebar-border flex flex-col transition-all duration-300",
        collapsed ? "w-20" : "w-64"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-sidebar-border">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary">
            <GraduationCap className="h-5 w-5 text-sidebar-primary-foreground" />
          </div>
          {!collapsed && (
            <span className="text-lg font-bold text-sidebar-foreground">
              TutorFind
            </span>
          )}
        </Link>

        {/* Collapse Button */}
        <button onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? <Menu size={18} /> : <X size={18} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.href;
            const Icon = item.icon;

            return (
              <li key={item.href}>
                <Link
                  to={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {!collapsed && item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User Section */}
      <div className="border-t border-sidebar-border p-4">
        <div className="flex items-center gap-3 rounded-lg bg-sidebar-accent p-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sidebar-primary text-sidebar-primary-foreground">
            {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
          </div>

          {!collapsed && (
            <div className="flex-1 truncate">
              <p className="truncate text-sm font-medium text-sidebar-foreground">
                {user?.name || "User"}
              </p>
              <p className="truncate text-xs text-sidebar-foreground/70">
                {user?.email || ""}
              </p>
            </div>
          )}
        </div>

        <button
          className="mt-2 w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
          onClick={logout}
        >
          <LogOut className="h-4 w-4" />
          {!collapsed && "Log out"}
        </button>
      </div>
    </aside>
  );
};

export default DashboardSidebar;