
import React from "react";
import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
    <section className="bg-white flex-1 flex items-center overflow-hidden">

      <div className="w-full max-w-7xl mx-auto px-6 py-16 md:py-24">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* Left Content */}
          <div>

            <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
              IIT (ISM) DHANBAD
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight tracking-tight mb-6">
              Discover What's
              <span className="text-orange-500"> Happening </span>
              on Campus.
            </h1>

            <p className="text-gray-500 text-base sm:text-lg leading-8 mb-9 max-w-xl">
              Your campus, your community, your experiences.
              Explore exciting events, workshops, competitions
              and activities happening at IIT (ISM) Dhanbad.
            </p>

            <div className="flex flex-wrap items-center gap-4">

              <Link
                to="/events"
                className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-7 py-3.5 rounded-full font-semibold shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                Explore Events
                <span>→</span>
              </Link>

              <span className="text-sm text-gray-500">
                Discover. Participate. Connect.
              </span>

            </div>

            {/* Small Highlights */}
            <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-gray-100">

              <div>
                <p className="text-2xl font-bold text-gray-900">
                  Campus
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Focused Community
                </p>
              </div>

              <div>
                <p className="text-2xl font-bold text-gray-900">
                  Events
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Explore Opportunities
                </p>
              </div>

              <div>
                <p className="text-2xl font-bold text-gray-900">
                  Connect
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Build Experiences
                </p>
              </div>

            </div>

          </div>

          {/* Right Content */}
          <div className="relative">

            {/* Background Decoration */}
            <div className="absolute -top-8 -right-8 w-40 h-40 bg-orange-100 rounded-full blur-2xl opacity-70"></div>
            <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-amber-100 rounded-full blur-2xl opacity-70"></div>

            <div className="relative bg-orange-50 rounded-[2rem] p-5 sm:p-8 border border-orange-100">

              {/* Top Label */}
              <div className="flex items-center justify-between mb-8">
                <span className="text-sm font-semibold text-orange-600">
                  CAMPUS LIFE
                </span>

                <span className="text-2xl">
                  🎓
                </span>
              </div>

              {/* Featured Card */}
              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100">

                <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center text-3xl mb-6">
                  🎉
                </div>

                <p className="text-orange-500 text-xs font-bold tracking-widest mb-3">
                  DISCOVER CAMPUS EVENTS
                </p>

                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                  Something Exciting Is Happening!
                </h2>

                <p className="text-gray-500 leading-7 mb-7">
                  From technical workshops to cultural festivals,
                  find opportunities to learn, compete and connect
                  with the campus community.
                </p>

                <div className="border-t border-gray-100 pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                  <span className="text-sm text-gray-500 font-medium">
                    IIT (ISM) Dhanbad
                  </span>

                  <Link
                    to="/events"
                    className="text-orange-500 font-semibold text-sm hover:text-orange-600 transition-colors"
                  >
                    View All Events →
                  </Link>

                </div>

              </div>

              {/* Bottom Note */}
              <p className="text-center text-sm text-orange-700 font-medium mt-6">
                Be a part of what's happening on campus.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
