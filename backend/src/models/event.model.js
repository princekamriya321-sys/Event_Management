import mongoose from "mongoose";
import { Schema } from "mongoose";
import User from "./user.model.js";

const eventSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    date: {
        type: Date,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    venue: {
        type: String,
        required: true
    },
    createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
}
});

const Event = mongoose.model("Event",eventSchema);

export default Event;