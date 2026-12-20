import Registration from "../models/registration.model.js";
import Event from "../models/event.model.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js";
import mongoose from "mongoose";

const registerForEvent = asyncHandler(async (req, res) => {

    // 1. Get event ID
    const { eventId } = req.params;

    // 2. Validate event ID
    if (!mongoose.Types.ObjectId.isValid(eventId)) {
        throw new ApiError(400, "Invalid event ID");
    }

    // 3. Get logged-in user ID
    const userId = req.user._id;

    // 4. Check whether event exists
    const event = await Event.findById(eventId);

    if (!event) {
        throw new ApiError(404, "Event not found");
    }

    // 5. Check duplicate registration
    const existingRegistration = await Registration.findOne({
        user: userId,
        event: eventId
    });

    if (existingRegistration) {
        throw new ApiError(409, "You are already registered for this event");
    }

    // 6. Save registration
    const registration = await Registration.create({
        user: userId,
        event: eventId
    });

    // 7. Send response
    return res.status(201).json(
        new ApiResponse(
            201,
            registration,
            "Registered for event successfully"
        )
    );
});

const getMyRegistrations = asyncHandler(async (req, res) => {

    const userId = req.user._id;

    const registrations = await Registration.find({
        user: userId
    }).populate("event");

    return res.status(200).json(
        new ApiResponse(
            200,
            registrations,
            "Your registrations fetched successfully"
        )
    );
});

const cancelRegistration = asyncHandler(async (req, res) => {
  const { eventId } = req.params;
  const userId = req.user._id;
    if (!mongoose.Types.ObjectId.isValid(eventId)) {
    throw new ApiError(400, "Invalid event ID");
  }
    const registration = await Registration.findOne({
    user: userId,
    event: eventId
  });

  if (!registration) {
    throw new ApiError(404, "Registration not found");
  }
   await registration.deleteOne();
    return res.status(200).json(
    new ApiResponse(
      200,
      {},
      "Registration cancelled successfully"
    )
  );

});

const getOrganizerStats = asyncHandler(async(req,res) =>{
    //events made by this particular organizer
    const events = await Event.find({createdBy: req.user._id}).select("_id");

    //event id of all this events that are of this organizer
    const eventIds = events.map((event) => event._id);

     // Group registrations by event
    const eventRegistrationCounts = await Registration.aggregate([
        {
            $match: {
                event: { $in: eventIds }
            }
        },
        {
            $group: {
                _id: "$event",
                count: { $sum: 1 }
            }
        }
    ]);

      // Calculate total registrations
    const totalRegistrations = eventRegistrationCounts.reduce(
        (total, item) => total + item.count,
        0
    );

    return res.status(200).json(
        new ApiResponse(
            200,
            {
                totalRegistrations,
                eventRegistrationCounts
            },
            "Organizer statistics fetched successfully"
        )
    );
});

const getEventRegistrations = asyncHandler(async (req, res) => {
  // Get event ID from URL
  const { eventId } = req.params;

  // Validate event ID
  if (!mongoose.Types.ObjectId.isValid(eventId)) {
    throw new ApiError(400, "Invalid event ID");
  }
const event = await Event.findById(eventId);

if (!event) {
  throw new ApiError(404, "Event not found");
}
if (
  req.user.role !== "Admin" &&
  !event.createdBy?.equals(req.user._id)
) {
  throw new ApiError(
    403,
    "You are not authorized to view registrations for this event"
  );
}
const registrations = await Registration.find({
  event: eventId
}).populate("user", "fullName admissionNumber email");

return res.status(200).json(
  new ApiResponse(
    200,
    registrations,
    "Event registrations fetched successfully"
  )
);
});

export { registerForEvent,getMyRegistrations,cancelRegistration,getOrganizerStats,getEventRegistrations };