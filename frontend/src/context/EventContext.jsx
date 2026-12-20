import { createContext, useContext, useState, useEffect } from "react";
import api from "../api/axios";

const EventContext = createContext();

export function EventProvider({ children }) {
  const [events, setEvents] = useState([]);

  useEffect(()=>{
   const fetchEvents = async ()=>{
    try {
      const response = await api.get("/events");
      setEvents(response.data.data);  
    } catch (error) {
        console.log("Error fetching events:", error);
    }
   }
   fetchEvents();
  },[]);
  return (
    <EventContext.Provider value={{ events, setEvents }}>
      {children}
    </EventContext.Provider>
  );
}

export function useEvents() {
  return useContext(EventContext);
}