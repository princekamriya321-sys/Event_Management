
import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Footer() {
  const { user } = useAuth();

  const canViewRegistrations = user?.role === "Student";

  const canManageEvents =
    user && ["Organizer", "Admin"].includes(user.role);

  const footerLinkStyle =
    "hover:text-orange-500 transition-colors duration-200";

  return (
    <footer className="bg-gray-900 text-gray-300">

      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand Section */}
          <div>
            <Link to="/" className="text-2xl font-bold text-white">
              Campus <span className="text-orange-500">Events</span>
            </Link>

            <p className="mt-4 text-sm text-gray-400 leading-7">
              Discover, explore and participate in exciting
              campus events at IIT (ISM) Dhanbad.
              Stay connected with everything happening
              around your campus.
            </p>
          </div>

          {/* Explore Section */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              Explore
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/events" className={footerLinkStyle}>
                  All Events
                </Link>
              </li>

              {canViewRegistrations && (
                <li>
                  <Link
                    to="/my-registrations"
                    className={footerLinkStyle}
                  >
                    My Registrations
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Organizer Section */}
          {canManageEvents && (
            <div>
              <h3 className="text-white font-semibold text-lg mb-5">
                For Organizers
              </h3>

              <ul className="space-y-3 text-sm">
                <li>
                  <Link
                    to="/create-event"
                    className={footerLinkStyle}
                  >
                    Create an Event
                  </Link>
                </li>

                <li>
                  <Link
                    to="/organizer/dashboard"
                    className={footerLinkStyle}
                  >
                    Manage Events
                  </Link>
                </li>
              </ul>
            </div>
          )}

          {/* Contact Section */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              Get in Touch
            </h3>

            <p className="text-sm text-gray-400 leading-7">
              Have questions or suggestions?
              We'd love to hear from you.
            </p>

            <p className="mt-4 text-sm text-orange-500">
              IIT (ISM) Dhanbad
            </p>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 mt-12 pt-6">

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

            <p className="text-sm text-gray-500 text-center">
              © {new Date().getFullYear()} Campus Events.
              All rights reserved.
            </p>

            <p className="text-sm text-gray-500 text-center">
              Made for the IIT (ISM) Dhanbad community.
            </p>

          </div>

        </div>

      </div>
    </footer>
  );
}
