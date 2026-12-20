import React from "react";
import { Link } from "react-router-dom";
import categoryImages from "../data/categoryImages";

export default function EventCard({_id, title, category, date, description }) {
  return (
    <Link
      to={`/events/${_id}`}
      className="group block bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
    >
      {/* Event Image */}

      <div className="h-48 overflow-hidden bg-white">
        <img
          src={categoryImages[category] || categoryImages.Technical}
          alt={`${category} event`}
          className={`w-full h-full transition-transform duration-300 ${
            category === "Technical"
              ? "object-contain p-3"
              : "object-cover group-hover:scale-105"
          }`}
        />
      </div>

      {/* Event Information */}
      <div className="p-6">
        <span className="inline-block bg-orange-50 text-orange-600 text-xs font-semibold px-3 py-1 rounded-full mb-3">
          {category}
        </span>

        <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>

        <p className="text-gray-500 text-sm leading-6 mb-4">{description}</p>

        <div className="flex items-center justify-between border-t border-gray-100 pt-4 mt-5">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-orange-500"
            >
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M16 3v4M8 3v4M3 11h18" />
            </svg>

            <span>
              {new Date(date).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </span>
          </div>

          <span className="text-orange-500 text-sm font-semibold group-hover:translate-x-1 transition-transform duration-200">
            View Details →
          </span>
        </div>
      </div>
    </Link>
  );
}
