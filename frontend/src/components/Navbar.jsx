
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { user, setUser } = useAuth();
  const navigate = useNavigate();

  const navLinkStyle =
    "hover:text-orange-500 transition-colors duration-200";

  const mobileLinkStyle =
    "hover:text-orange-500 hover:translate-x-1 transition-all duration-200";

  const canCreateEvent =
    user && ["Organizer", "Admin"].includes(user.role);

  const canViewRegistrations = user?.role === "Student";

  const handleLogout = async () => {
    try {
      await api.post("/users/logout");

      setUser(null);
      setMenuOpen(false);

      navigate("/");
    } catch (error) {
      console.log("Logout error:", error);
      alert(error.response?.data?.message || "Logout failed");
    }
  };

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2.5 group"
        >
          <div className="w-8 h-8 rounded-lg bg-orange-500 text-white font-bold flex items-center justify-center text-lg group-hover:bg-orange-600 transition-colors duration-200">
            C
          </div>

          <span className="text-xl font-bold text-gray-900">
            Campus{" "}
            <span className="text-orange-500">Events</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <Link to="/events" className={navLinkStyle}>
            Events
          </Link>

          {canViewRegistrations && (
            <Link to="/my-registrations" className={navLinkStyle}>
              My Registrations
            </Link>
          )}

          {canCreateEvent && (
            <Link to="/organizer/dashboard" className={navLinkStyle}>
              Dashboard
            </Link>
          )}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-6">
          {!user ? (
            <>
              <Link
                to="/login"
                className="text-sm font-semibold text-gray-900 hover:text-orange-500 transition-colors"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="text-sm font-semibold text-gray-900 hover:text-orange-500 transition-colors"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <>
              <span className="text-sm font-semibold text-gray-700">
                Hi, {user.fullName}
              </span>

              <button
                onClick={handleLogout}
                className="text-sm font-semibold text-red-500 hover:text-red-600 transition-colors cursor-pointer"
              >
                Logout
              </button>
            </>
          )}

          {canCreateEvent && (
            <Link
              to="/create-event"
              className="bg-orange-500 hover:bg-orange-600 hover:shadow-md hover:-translate-y-0.5 text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-sm transition-all duration-200"
            >
              Create Event
            </Link>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-gray-700 text-2xl hover:text-orange-500 cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="md:hidden px-6 pb-5 flex flex-col gap-4 text-sm font-medium text-gray-600">

          <Link
            to="/events"
            className={mobileLinkStyle}
            onClick={() => setMenuOpen(false)}
          >
            Events
          </Link>

          {canViewRegistrations && (
            <Link
              to="/my-registrations"
              className={mobileLinkStyle}
              onClick={() => setMenuOpen(false)}
            >
              My Registrations
            </Link>
          )}

          {canCreateEvent && (
            <Link
              to="/organizer/dashboard"
              className={mobileLinkStyle}
              onClick={() => setMenuOpen(false)}
            >
              Dashboard
            </Link>
          )}

          <hr className="border-gray-200" />

          {!user ? (
            <>
              <Link
                to="/login"
                className={mobileLinkStyle}
                onClick={() => setMenuOpen(false)}
              >
                Login
              </Link>

              <Link
                to="/signup"
                className={mobileLinkStyle}
                onClick={() => setMenuOpen(false)}
              >
                Sign Up
              </Link>
            </>
          ) : (
            <>
              <span className="font-semibold text-gray-700">
                Hi, {user.fullName}
              </span>

              <button
                onClick={handleLogout}
                className="text-left font-semibold text-red-500 hover:text-red-600 transition-colors cursor-pointer"
              >
                Logout
              </button>
            </>
          )}

          {canCreateEvent && (
            <Link
              to="/create-event"
              onClick={() => setMenuOpen(false)}
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-5 py-2.5 rounded-full transition-all duration-200"
            >
              Create Event
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
