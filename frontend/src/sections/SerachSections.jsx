import React from "react";

export default function SearchSection({
  search,
  setSearch,
  selectedCategory,
  setSelectedCategory,
}) {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-3">
          Find Your Next Campus Event
        </h2>

        <p className="text-gray-500 mb-8">
          Discover workshops, competitions and activities happening around
          campus.
        </p>

        {/* Search Input */}
        <div className="flex items-center bg-white border border-gray-200 rounded-xl px-4 py-3 shadow-sm">
          <span className="text-gray-400 text-xl mr-3">🔍</span>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search events, workshops, competitions..."
            className="w-full outline-none text-gray-700"
          />
        </div>

        {/* Category Buttons */}
        <div className="flex flex-wrap gap-3 mt-6">
          <button
            onClick={() => setSelectedCategory("All")}
            className={`${
              selectedCategory === "All"
                ? "bg-orange-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-orange-100"
            } px-5 py-2 rounded-full transition`}
          >
            All Events
          </button>

          <button
            onClick={() => setSelectedCategory("Technical")}
            className={`${
              selectedCategory === "Technical"
                ? "bg-orange-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-orange-100"
            } px-5 py-2 rounded-full transition`}
          >
            Technical
          </button>

          <button
            onClick={() => setSelectedCategory("Cultural")}
            className={`${
              selectedCategory === "Cultural"
                ? "bg-orange-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-orange-100"
            } px-5 py-2 rounded-full transition`}
          >
            Cultural
          </button>

          <button
            onClick={() => setSelectedCategory("Workshop")}
            className={`${
              selectedCategory === "Workshop"
                ? "bg-orange-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-orange-100"
            } px-5 py-2 rounded-full transition`}
          >
            Workshops
          </button>

          <button
            onClick={() => setSelectedCategory("Competition")}
            className={`${
              selectedCategory === "Competition"
                ? "bg-orange-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-orange-100"
            } px-5 py-2 rounded-full transition`}
          >
            Competitions
          </button>
        </div>
      </div>
    </section>
  );
}
