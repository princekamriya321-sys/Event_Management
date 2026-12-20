import { createContext, useState, useContext, useEffect } from "react";
import api from "../api/axios";
import { useAuth } from "./AuthContext";
export const RegistrationContext = createContext();

export function RegistrationProvider({ children }) {
    const { user, loading } = useAuth();
  const [registrations, setRegistrations] = useState([]);

  useEffect(() => {
  const fetchRegistrations = async () => {
    try {
      const response = await api.get("/registrations/my-registrations");

      const registeredEventIds = response.data.data.map(
        (registration) => registration.event._id
      );

      setRegistrations(registeredEventIds);
    } catch (error) {
      console.log("Error fetching registrations:", error);
    }
  };

  if (!loading && user) {
    fetchRegistrations();
  }

  if (!loading && !user) {
    setRegistrations([]);
  }
}, [user, loading]);
 
const registerForEvent = async (eventId) => {
  try {
    const response = await api.post(`/registrations/${eventId}`);

    setRegistrations((prev) => [...prev, eventId]);

    return response.data;
  } catch (error) {
    console.log("Registration error:", error);
    throw error;
  }
};

const cancelRegistration = async (eventId) => {
    try {
        const response = await api.delete(`/registrations/${eventId}`);
        setRegistrations((prev) =>
      prev.filter((id) => id !== eventId));
    return response.data;
    } catch (error) {
    console.log("Cancellation error:", error);
    throw error;
    }
};

  return (
    <RegistrationContext.Provider
  value={{ registrations, setRegistrations, registerForEvent ,cancelRegistration}}
>
  {children}
</RegistrationContext.Provider>
  );
}

export function useRegistration() {
  return useContext(RegistrationContext);
}