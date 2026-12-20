import { Router } from "express";
import {
  registerForEvent,
  getMyRegistrations,
  cancelRegistration,
  getOrganizerStats,
  getEventRegistrations,
} from "../controllers/registration.controllers.js";

import verifyJWT from "../middlewares/auth.middleware.js";
import authorizeRoles from "../middlewares/role.middleware.js";

const router = Router();

// Register for an event
router.post(
  "/:eventId",
  verifyJWT,
  authorizeRoles("Student"),
  registerForEvent,
);

// Get logged-in user's registrations
router.get("/my-registrations", verifyJWT, authorizeRoles("Student"),getMyRegistrations);

//Delete the registered event
router.delete("/:eventId", verifyJWT,  authorizeRoles("Student"),cancelRegistration);

router.get(
  "/organizer-stats",
  verifyJWT,
  authorizeRoles("Organizer", "Admin"),
  getOrganizerStats,
);

router.get(
  "/event/:eventId",
  verifyJWT,
  authorizeRoles("Organizer", "Admin"),
  getEventRegistrations,
);

export default router;
