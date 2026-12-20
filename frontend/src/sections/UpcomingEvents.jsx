import React from "react";
import EventCard from "../components/EventCard";
import { useEvents } from "../context/EventContext";

export default function UpcomingEvents({
  search = "",
  selectedCategory = "All",
}) {
  const { events } = useEvents();
  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      `${event.title} ${event.category} ${event.description}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || event.category === selectedCategory;

    return matchesCategory && matchesSearch;
  });
  return (
    <section className="bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Section Heading */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            {selectedCategory === "All"
              ? "All Campus Events"
              : `${selectedCategory} Events`}
          </h2>
          <p className="text-sm text-gray-400 mt-2">
            {filteredEvents.length === 1
              ? "1 event found"
              : `${filteredEvents.length} events found`}
          </p>

          <p className="text-gray-500">
            Don't miss out on what's happening around campus.
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.length > 0 ? (
            filteredEvents.map((event) => (
              <EventCard
               _id={event._id}
                key={event._id}
                title={event.title}
                category={event.category}
                date={event.date}
                description={event.description}
              />
            ))
          ) : (
            <p className="text-gray-500 col-span-full text-center py-10">
              No events found. Try another search!
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
