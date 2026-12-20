import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import MainLayout from "./MainLayout";
import EventDetails from "./pages/EventDetails";
import Events from "./pages/Events";
import MyRegistrations from "./pages/MyRegistrations";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import CreateEvent from "./pages/CreateEvent";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleProtectedRoute from "./components/RoleProtectedRoute";
import OrganizerDashboard from "./pages/OrganizerDashboard";
import EventRegistrations from "./pages/EventRegistrations";

function App() {
  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:id" element={<EventDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/my-registrations" element={<MyRegistrations />} />
          </Route>

          {/* Organizer/Admin only */}
          <Route
            element={
              <RoleProtectedRoute allowedRoles={["Organizer", "Admin"]} />
            }
          >
            <Route path="/create-event" element={<CreateEvent />} />
          </Route>
          <Route
            element={
              <RoleProtectedRoute allowedRoles={["Organizer", "Admin"]} />
            }
          >
            <Route
              path="/organizer/dashboard"
              element={<OrganizerDashboard />}
            />
            <Route
  path="/organizer/events/:eventId/registrations"
  element={<EventRegistrations />}
/>
          </Route>

        </Route>
      </Routes>
    </>
  );
}

export default App;
