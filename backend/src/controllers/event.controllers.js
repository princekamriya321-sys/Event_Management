import Event from "../models/event.model.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js";
import mongoose from "mongoose";
import Registration from "../models/registration.model.js";

const createEvent = asyncHandler(async (req, res) => {
  const { title, category, date, description, venue } = req.body;

  if (!title || !category || !date || !description || !venue) {
    throw new ApiError(400, "All fields are required");
  }

  const event = await Event.create({
    title,
    category,
    date,
    description,
    venue,
    createdBy: req.user._id,
  });

  return res
    .status(201)
    .json(new ApiResponse(201, event, "Event created successfully!"));
});

const getAllEvents = asyncHandler(async (req, res) => {
  const events = await Event.find();

  return res
    .status(200)
    .json(new ApiResponse(200, events, "Events fetched successfully!"));
});

const getEventById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid event ID");
  }
  const event = await Event.findById(id);

  if (!event) {
    throw new ApiError(404, "Event not found");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, event, "Event fetched successfully!"));
});

const updateEvent = asyncHandler(async (req, res) => {
  const { id } = req.params;

  // Validate event ID
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid event ID");
  }

  // Find event
  const event = await Event.findById(id);

  if (!event) {
    throw new ApiError(404, "Event not found");
  }

  // Check ownership
  if (req.user.role !== "Admin" && !event.createdBy?.equals(req.user._id)) {
    throw new ApiError(403, "You cannot edit someone else's event");
  }

  // Update event
  const { title, category, date, description, venue } = req.body;

  const updatedEvent = await Event.findByIdAndUpdate(
    id,
    {
      title,
      category,
      date,
      description,
      venue,
    },
    {
      returnDocument: "after",
      runValidators: true,
    },
  );

  return res
    .status(200)
    .json(new ApiResponse(200, updatedEvent, "Event updated successfully!"));
});

const deleteEvent = asyncHandler(async (req, res) => {
  const { id } = req.params;

  // 1. Validate event ID
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid event ID");
  }

  // 2. Find event
  const event = await Event.findById(id);

  if (!event) {
    throw new ApiError(404, "Event not found");
  }

  // 3. Check ownership
  if (req.user.role !== "Admin" && !event.createdBy?.equals(req.user._id)) {
    throw new ApiError(403, "You cannot delete someone else's event");
  }

  // 4. Delete event
  await Registration.deleteMany({ event: id });
  await event.deleteOne();

  return res
    .status(200)
    .json(new ApiResponse(200, event, "Event deleted successfully!"));
});

export { createEvent, getAllEvents, getEventById, updateEvent, deleteEvent };
