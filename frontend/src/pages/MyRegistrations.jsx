
import { useState } from "react";
import { useRegistration } from "../context/RegistrationContext";
import { useEvents } from "../context/EventContext";
import EventCard from "../components/EventCard";

export default function MyRegistrations() {
  const { events } = useEvents();
  const { registrations, cancelRegistration } = useRegistration();

  const [cancellingId, setCancellingId] = useState(null);

  const registeredEvents = events.filter((event) =>
    registrations.includes(event._id)
  );

  const handleCancel = async (eventId) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this registration?"
    );

    if (!confirmCancel) return;

    try {
      setCancellingId(eventId);

      await cancelRegistration(eventId);

      alert("Registration cancelled successfully!");
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Failed to cancel registration"
      );
    } finally {
      setCancellingId(null);
    }
  };

  return (
    <section className="bg-gray-50 min-h-screen py-12 sm:py-16">

      <div className="max-w-7xl mx-auto px-6">

        {/* Page Header */}
        <div className="mb-10">

          <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold mb-5">
            <span className="w-2 h-2 rounded-full bg-orange-500"></span>
            Your Campus Activities
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">

            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
                My Registrations
              </h1>

              <p className="text-gray-500 mt-3 max-w-xl leading-7">
                Keep track of the campus events you've registered for.
                Your next campus experience starts here!
              </p>
            </div>

            <div className="bg-white border border-gray-100 shadow-sm rounded-2xl px-6 py-4 min-w-36">
              <p className="text-sm text-gray-500">
                Total Registrations
              </p>

              <p className="text-3xl font-bold text-orange-500 mt-1">
                {registeredEvents.length}
              </p>
            </div>

          </div>

        </div>

        {/* Events Section */}
        {registeredEvents.length > 0 ? (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">
                Your Registered Events
              </h2>

              <span className="text-sm text-gray-500">
                {registeredEvents.length}{" "}
                {registeredEvents.length === 1 ? "event" : "events"}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

              {registeredEvents.map((event) => (
                <div
                  key={event._id}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 p-3 hover:shadow-lg transition-shadow duration-300"
                >

                  <EventCard
                    _id={event._id}
                    title={event.title}
                    category={event.category}
                    date={event.date}
                    description={event.description}
                  />

                  <button
                    onClick={() => handleCancel(event._id)}
                    disabled={cancellingId === event._id}
                    className="mt-4 w-full flex items-center justify-center gap-2 bg-red-50 text-red-600 border border-red-100 py-3 rounded-xl font-semibold hover:bg-red-500 hover:text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {cancellingId === event._id ? (
                      <>
                        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></span>
                        Cancelling...
                      </>
                    ) : (
                      "Cancel Registration"
                    )}
                  </button>

                </div>
              ))}

            </div>
          </>
        ) : (

          /* Empty State */
          <div className="bg-white border border-gray-100 rounded-3xl shadow-sm px-6 py-16 text-center">

            <div className="w-20 h-20 mx-auto bg-orange-50 rounded-full flex items-center justify-center text-4xl mb-6">
              📅
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              No Registrations Yet
            </h2>

            <p className="text-gray-500 max-w-md mx-auto leading-7 mb-8">
              You haven't registered for any campus events yet.
              Explore upcoming events and find something exciting to join!
            </p>

            <a
              href="/events"
              className="inline-flex items-center justify-center bg-orange-500 hover:bg-orange-600 text-white font-semibold px-7 py-3 rounded-full transition-colors duration-200"
            >
              Explore Events →
            </a>

          </div>

        )}

      </div>

    </section>
  );
}
