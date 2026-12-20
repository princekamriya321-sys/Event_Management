import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/axios";

export default function EventRegistrations() {
  const { eventId } = useParams();
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    const fetchRegistrations = async () => {
      try {
        const response = await api.get(`/registrations/event/${eventId}`);

        setRegistrations(response.data.data);
      } catch (error) {
        console.log("Error fetching registrations:", error);
        setError("Failed to fetch registrations. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchRegistrations();
  }, [eventId]);
  return (
    <section className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-3xl font-bold text-gray-900">
          Event Registrations
        </h1>

        <p className="text-gray-600 mt-2">
          View all students registered for this event.
        </p>
        {loading ? (
          <p className="mt-8 text-gray-500">Loading registrations...</p>
        ) : error ? (
          <p className="mt-8 text-red-500">{error}</p>
        ) : (
          <>
            <p className="mt-8 text-gray-600 font-medium">
              Total Registrations:{" "}
              <span className="text-orange-600 font-bold">
                {registrations.length}
              </span>
            </p>

            {/* {Table} */}

            <div className="mt-10 bg-white rounded-xl shadow-sm overflow-hidden">
              <table className="w-full text-left text-gray-700">
                <thead className="bg-gray-100 text-gray-800">
                  <tr>
                    <th className="px-6 py-4">Student Name</th>
                    <th className="px-6 py-4">Admission Number</th>
                    <th className="px-6 py-4">Email</th>
                  </tr>
                </thead>

                <tbody>
                  {registrations.length === 0 ? (
                    <tr>
                      <td
                        colSpan="3"
                        className="text-center py-10 text-gray-500"
                      >
                        No students have registered for this event yet.
                      </td>
                    </tr>
                  ) : (
                    registrations.map((registration) => (
                      <tr
                        key={registration._id}
                        className="border-t border-gray-200"
                      >
                        <td className="px-6 py-4">
                          {registration.user.fullName}
                        </td>
                        <td className="px-6 py-4">
                          {registration.user.admissionNumber}
                        </td>
                        <td className="px-6 py-4">{registration.user.email}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
