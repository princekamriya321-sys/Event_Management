import { Router } from "express";

import {
    createEvent,
    getAllEvents,
    getEventById,
    updateEvent,
    deleteEvent
} from "../controllers/event.controllers.js";

import verifyJWT from "../middlewares/auth.middleware.js";
import authorizeRoles from "../middlewares/role.middleware.js";

const router = Router();

// Public routes
router.get("/", getAllEvents);
router.get("/:id", getEventById);

// Organizer and Admin routes
router.post(
    "/create",
    verifyJWT,
    authorizeRoles("Organizer", "Admin"),
    createEvent
);

router.put(
    "/:id",
    verifyJWT,
    authorizeRoles("Organizer", "Admin"),
    updateEvent
);

router.delete(
    "/:id",
    verifyJWT,
    authorizeRoles("Organizer", "Admin"),
    deleteEvent
);

export default router;
