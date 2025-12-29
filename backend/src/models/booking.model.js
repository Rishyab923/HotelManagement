import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  name: { type: String, required: true },
  roomType: { type: String, required: true },
  days: { type: Number, required: true },
  totalCost: { type: Number, required: true }
});

export const Booking = mongoose.model("Booking", bookingSchema);
