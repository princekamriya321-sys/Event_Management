import { useEvents } from "../context/EventContext";
import { useAuth } from "../context/AuthContext";
import { useState, useEffect } from "react";
import api from "../api/axios";
import { Link, useNavigate } from "react-router-dom";

export default function OrganizerDashboard() {
  const navigate = useNavigate();
  const { events } = useEvents();
  const { user } = useAuth();
  const [totalRegistrations, setTotalRegistrations] = useState(0);
  const [eventRegistrationCounts, setEventRegistrationCounts] = useState([]);

  //To get the totalregistrations
  useEffect(() => {
    const fetchOrganizerStats = async () => {
      try {
        const response = await api.get("/registrations/organizer-stats");

        setTotalRegistrations(response.data.data.totalRegistrations);
        setEventRegistrationCounts(response.data.data.eventRegistrationCounts);
      } catch (error) {
        console.log("Error fetching organizer stats:", error);
      }
    };

    fetchOrganizerStats();
  }, []);

  // console.log("Total Registrations:", totalRegistrations);
  const myEvents = events.filter((event) => {
    const creatorId = event.createdBy?._id || event.createdBy;

    return String(creatorId) === String(user?._id);
  });

  const totalEvents = myEvents.length;

  const upcomingEvents = myEvents.filter(
    (event) => new Date(event.date) >= new Date(),
  ).length;
  // console.log("My Events:", myEvents);
  //   console.log("Total Events:", totalEvents);
  // console.log("Upcoming Events:", upcomingEvents);

  return (
    <section className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-3xl font-bold text-gray-900">
          Organizer Dashboard
        </h1>

        <p className="text-gray-600 mt-2">
          Manage your events and track registrations.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {/* Total Events */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-orange-100">
            <p className="text-gray-700 font-medium">Total Events</p>
            <h2 className="text-3xl font-bold mt-2 text-orange-600">
              {totalEvents}
            </h2>
          </div>

          {/* Upcoming Events */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-orange-100">
            <p className="text-gray-700 font-medium">Upcoming Events</p>
            <h2 className="text-3xl font-bold mt-2 text-orange-600">
              {upcomingEvents}
            </h2>
          </div>

          {/* Total Registrations */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-orange-100">
            <p className="text-gray-700 font-medium">Total Registrations</p>
            <h2 className="text-3xl font-bold mt-2 text-orange-600">
              {totalRegistrations}
            </h2>
          </div>
        </div>
        <div className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">My Events</h2>

            <Link
              to="/create-event"
              className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg font-semibold transition"
            >
              + Create Event
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myEvents.map((event) => {
              const registrationCount =
                eventRegistrationCounts.find(
                  (item) => String(item._id) === String(event._id),
                )?.count || 0;

              return (
                <div
                  key={event._id}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
                >
                  <h3 className="text-lg font-bold text-gray-900">
                    {event.title}
                  </h3>

                  <p className="text-gray-600 mt-2">{event.category}</p>

                  <p className="text-gray-500 text-sm mt-3">
                    {new Date(event.date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>

                  <p className="text-gray-600 mt-4 font-medium">
                    Registrations:
                    <span className="text-orange-600 font-bold ml-1">
                      {registrationCount}
                    </span>
                  </p>
                  <button
                    onClick={() =>
                      navigate(`/organizer/events/${event._id}/registrations`)
                    }
                    className="mt-4 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-medium"
                  >
                    View Registrations
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
