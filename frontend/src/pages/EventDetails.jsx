import { useParams } from "react-router-dom";
import { useEvents } from "../context/EventContext";
import { useRegistration } from "../context/RegistrationContext";
import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import categoryImages from "../data/categoryImages";
import { useAuth } from "../context/AuthContext";

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { events, setEvents } = useEvents();
  const { registrations, registerForEvent } = useRegistration();
  const { user } = useAuth();

  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({});
  const [isUpdating, setIsUpdating] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const canRegister = user?.role === "Student";

  const isRegistered = registrations.includes(id);

  const selectedEvent = events.find((event) => event._id === id);

  if (!selectedEvent) {
    return <div>Event not found.</div>;
  }
  const canManageEvent = user && 
  (user.role === "Admin" || 
   user.role === "Organizer" &&
      String(selectedEvent.createdBy?._id || selectedEvent.createdBy) === String(user._id)
  );

  const eventImage =
    categoryImages[selectedEvent.category] || categoryImages.Technical;

  async function handleDelete() {
    try {
      const confirmDelete = window.confirm(
        "Are you sure you want to delete this event?",
      );
      if (!confirmDelete) return;
      await api.delete(`/events/${id}`);
      setEvents((prev) => prev.filter((event) => event._id !== id));
      navigate("/events");
    } catch (error) {
      console.log("Error deleting event:", error);
      alert(error.response?.data?.message || "Failed to delete event");
    }
  }

  async function handleRegistration() {
    try {
      setIsRegistering(true);

      await registerForEvent(id);

      alert("Registered successfully!");
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
    } finally {
      setIsRegistering(false);
    }
  }

  async function handleUpdate(e) {
    e.preventDefault();

    try {
      setIsUpdating(true);

      const response = await api.put(`/events/${id}`, editForm);

      const updatedEvent = response.data.data;

      setEvents((prev) =>
        prev.map((event) => (event._id === id ? updatedEvent : event)),
      );

      setIsEditing(false);

      alert("Event updated successfully!");
    } catch (error) {
      console.log("Error updating event:", error);
      alert(error.response?.data?.message || "Failed to update event");
    } finally {
      setIsUpdating(false);
    }
  }

  const inputStyle =
    "w-full bg-white text-gray-800 border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500";

  return (
    <section className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-6">
        {/* Event Image Banner */}
        <div className="relative w-full h-[350px] md:h-[480px] rounded-2xl mb-8 overflow-hidden bg-gray-200">
          <div
            className="absolute inset-0 scale-110 blur-2xl opacity-70"
            style={{
              backgroundImage: `url(${eventImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />

          <img
            src={eventImage}
            alt={`${selectedEvent.category} event`}
            className="relative z-10 w-full h-full object-contain"
          />
        </div>

        {/* Event Header */}
        <div className="bg-white rounded-2xl shadow-sm p-8">
          {isEditing ? (
            /* Edit Form */
            <form onSubmit={handleUpdate} className="space-y-5">
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Event Title
                </label>
                <input
                  type="text"
                  value={editForm.title}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      title: e.target.value,
                    })
                  }
                  required
                  className={inputStyle}
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Category
                </label>
                <select
                  value={editForm.category}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      category: e.target.value,
                    })
                  }
                  required
                  className={inputStyle}
                >
                  <option value="Technical">Technical</option>
                  <option value="Cultural">Cultural</option>
                  <option value="Workshop">Workshop</option>
                  <option value="Competition">Competition</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Event Date
                </label>
                <input
                  type="date"
                  value={editForm.date}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      date: e.target.value,
                    })
                  }
                  required
                  className={inputStyle}
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Description
                </label>
                <textarea
                  rows="4"
                  value={editForm.description}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      description: e.target.value,
                    })
                  }
                  required
                  className={`${inputStyle} resize-none`}
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Event Venue
                </label>
                <input
                  type="text"
                  value={editForm.venue}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      venue: e.target.value,
                    })
                  }
                  required
                  className={inputStyle}
                />
              </div>

              {/* Form Buttons */}
              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={isUpdating}
                  className="bg-orange-500 text-white px-5 py-2 rounded-lg hover:bg-orange-600 disabled:opacity-50"
                >
                  {isUpdating ? "Saving..." : "Save Changes"}
                </button>

                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="bg-gray-200 text-gray-800 px-5 py-2 rounded-lg hover:bg-gray-300"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            /* Event Details */
            <>
              <p className="text-orange-500 font-semibold mb-3">
                {selectedEvent.category}
              </p>

              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {selectedEvent.title}
              </h1>

              <p className="text-gray-500">{selectedEvent.description}</p>

              {/* Event Date */}
              <div className="mt-6 flex items-center gap-3">
                <span className="text-2xl">📅</span>

                <div>
                  <p className="text-sm text-gray-400">Event Date</p>
                  <p className="font-semibold text-gray-800">
                    {new Date(selectedEvent.date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>

              {/* Event Venue */}
              {selectedEvent.venue && (
                <div className="mt-6 flex items-center gap-3">
                  <span className="text-2xl">📍</span>

                  <div>
                    <p className="text-sm text-gray-400">Event Venue</p>
                    <p className="font-semibold text-gray-800">
                      {selectedEvent.venue}
                    </p>
                  </div>
                </div>
              )}

          {canManageEvent && (
  <>
    {/* Edit Button */}
    <button
      onClick={() => {
        setEditForm({
          title: selectedEvent.title,
          category: selectedEvent.category,
          date: selectedEvent.date.split("T")[0],
          description: selectedEvent.description,
          venue: selectedEvent.venue,
        });

        setIsEditing(true);
      }}
      className="mt-6 bg-gray-800 text-white px-5 py-2 rounded-lg hover:bg-gray-700"
    >
      Edit Event
    </button>

    {/* Delete Button */}
    <button
      onClick={handleDelete}
      className="mt-6 ml-3 bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600"
    >
      Delete Event
    </button>
  </>
)}
            </>
          )}
        </div>

        {/* Register Button */}
        {!isEditing && canRegister && (
          <div className="mt-8">
            <button
              onClick={handleRegistration}
              disabled={isRegistered || isRegistering}
              className={`px-6 py-3 rounded-lg transition ${
                isRegistered
                  ? "bg-gray-400 text-white cursor-not-allowed"
                  : "bg-orange-500 text-white hover:bg-orange-600"
              }`}
            >
              {isRegistering
                ? "Registering..."
                : isRegistered
                  ? "Registered ✓"
                  : "Register for Event"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
