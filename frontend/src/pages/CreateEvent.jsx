import React, { useState } from "react";
import { useEvents } from "../context/EventContext";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function CreateEvent() {
    const navigate = useNavigate();
    const {events,setEvents} = useEvents();
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    date: "",
    description: "",
    venue: "",
  });

 async function handleSubmit(e) {
  e.preventDefault();

  try {
     const response = await api.post("/events/create", formData);
      const createdEvent = response.data.data;
     setEvents((prev) => [...prev, createdEvent]);
     setFormData({
      title: "",
      category: "",
      date: "",
      description: "",
      venue: "",
    });

    navigate(`/events/${createdEvent._id}`);

  } catch (error) {
    console.log("Error creating event:", error);
    alert(error.response?.data?.message || "Failed to create event");
  }
  const newEvent = {
    id: _id,
    ...formData,
  };

  setEvents((prev) => [...prev, newEvent]);

  // Reset form
  setFormData({
    title: "",
    category: "",
    date: "",
    description: "",
    venue: "",
  });

  // Navigate to newly created event
  navigate(`/events/${newEvent.id}`);
}

  return (
    <section className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-6">

        {/* Page Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            Create a Campus Event
          </h1>
          <p className="text-gray-500">
            Fill in the details below to publish your event.
          </p>
        </div>

        {/* Event Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-2xl shadow-sm"
        >

          {/* Event Title */}
          <div className="mb-6">
            <label className="block text-gray-700 font-medium mb-2">
              Event Title
            </label>
            <input
              type="text"
              placeholder="Enter event title"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              required
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-700 placeholder:text-gray-400 outline-none focus:border-orange-500"
            />
          </div>

          {/* Category */}
          <div className="mb-6">
            <label className="block text-gray-700 font-medium mb-2">
              Category
            </label>
            <select
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
              required
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-700 outline-none focus:border-orange-500 cursor-pointer"
            >
              <option value="" disabled>
                Select Category
              </option>
              <option value="Technical">Technical</option>
              <option value="Cultural">Cultural</option>
              <option value="Workshop">Workshop</option>
              <option value="Competition">Competition</option>
            </select>
          </div>

          {/* Event Date */}
          <div className="mb-6">
            <label className="block text-gray-700 font-medium mb-2">
              Event Date
            </label>
            <input
              type="date"
              value={formData.date}
              min={new Date().toISOString().split("T")[0]}
              onChange={(e) =>
                setFormData({ ...formData, date: e.target.value })
              }
              required
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-700 outline-none focus:border-orange-500 cursor-pointer"
            />
          </div>

          {/* Description */}
          <div className="mb-6">
            <label className="block text-gray-700 font-medium mb-2">
              Description
            </label>
            <textarea
              rows="4"
              placeholder="Describe your event..."
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              required
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-700 placeholder:text-gray-400 outline-none focus:border-orange-500 resize-none"
            />
          </div>

          {/* Event Venue */}
          <div className="mb-6">
            <label className="block text-gray-700 font-medium mb-2">
              Event Venue
            </label>
            <input
              type="text"
              placeholder="Enter event venue"
              value={formData.venue}
              onChange={(e) =>
                setFormData({ ...formData, venue: e.target.value })
              }
              required
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-700 placeholder:text-gray-400 outline-none focus:border-orange-500"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition-colors duration-200"
          >
            Create Event
          </button>

        </form>
      </div>
    </section>
  );
}
