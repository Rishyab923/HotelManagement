import express from "express";
import { Booking } from "../models/booking.model.js";


const router = express.Router();

/* CREATE */
router.post("/", async (req, res) => {
  const { name, roomType, days } = req.body;

  if (!name || !roomType || !days) {
    return res.status(400).json({ message: "All fields are required" });
  }

  let pricePerDay = roomType === "Deluxe" ? 3000 : 1500;
  let totalCost = pricePerDay * days;

  const booking = new Booking({ name, roomType, days, totalCost });
  await booking.save();

  res.status(201).json(booking);
});

/* READ */
router.get("/", async (req, res) => {
  const bookings = await Booking.find();
  res.json(bookings);
});

/* UPDATE */
router.put("/:id", async (req, res) => {
  const { name, roomType, days } = req.body;

  let pricePerDay = roomType === "Deluxe" ? 3000 : 1500;
  let totalCost = pricePerDay * days;

  const updated = await Booking.findByIdAndUpdate(
    req.params.id,
    { name, roomType, days, totalCost },
    { new: true }
  );

  res.json(updated);
});

/* DELETE */
router.delete("/:id", async (req, res) => {
  await Booking.findByIdAndDelete(req.params.id);
  res.json({ message: "Booking deleted" });
});

export default router;
