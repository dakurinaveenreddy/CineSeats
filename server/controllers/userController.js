import { populate } from "dotenv";
import Booking from "../models/Booking.js";
import { clerkClient } from "@clerk/express";

// API controller Gunction to get user Bookings
export const getUserBookings = async (req, res) => {
  try {
    const user = req.auth().userId;
    const bookings = await Booking.find({ user })
      .populate({ path: "show", populate: { path: "movie" } })
      .sort({ createdAt: -1 });
    res.json({ success: true, bookings });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: error.message });
  }
};

// API Controller Function to ADD Favorite Movie in Clerk User Metadata

export const addFavorite = async (req, res) => {
  try {
    const { movieId } = req.body;
    const userId = req.auth().userId;
    const user = await clerkClient.users.getUser(userId)
    if(!user)
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: error.message });
  }
};
