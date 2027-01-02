import { inngest } from "../inngest/index.js";
import Booking from "../models/Booking.js";
import Show from "../models/Show.js";
import stripe from "stripe";
const checkSeatsAvailability = async (showId, selectedSeats) => {
  try {
    const showDate = await Show.findById(showId);
    if (!showDate) {
      return false;
    }

    const occupiedSeats = showDate.occupiedSeats;
    const isAnySeatTaken = selectedSeats.some((seat) => occupiedSeats[seat]);
    return !isAnySeatTaken;
  } catch (error) {
    console.log(error.message);
    return false;
  }
};

export const createBooking = async (req, res) => {
  try {
    const { userId } = req.auth();
    console.log("booking USER ID:", userId);
    const { showId, selectedSeats } = req.body;
    const { origin } = req.headers;

    //check if the seats is available for the selected show
    const isAvailable = await checkSeatsAvailability(showId, selectedSeats);
    if (!isAvailable) {
      return res.json({
        success: false,
        message: "Selected Seats are not available",
      });
    }
    //Get the show details
    const showData = await Show.findById(showId).populate("movie");

    //Create a new  Booking
    const booking = await Booking.create({
      user: userId,
      show: showId,
      amount: showData.showPrice * selectedSeats.length,
      bookedSeats: selectedSeats,
    });
    selectedSeats.map((seats) => {
      showData.occupiedSeats[seats] = userId;
    });

    showData.markModified("occupiedSeats");
    await showData.save();

    //Stripe Gatewy Initilaize

    const stripeInstance = new stripe(process.env.STRIPE_SECRET_KEY);
    // Creating line items to for Stripe

    const line_items = [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: showData.movie.title,
          },
          unit_amount: Math.floor(booking.amount) * 100,
        },
        quantity: 1,
      },
    ];

    const session = await stripeInstance.checkout.sessions.create({
      success_url: `${origin}/loading/my-bookings`,
      cancel_url: `${origin}/my-bookings`,
      line_items: line_items,
      mode: "payment",
      metadata: {
        bookingId: booking._id.toString(),
      },
      expires_at: Math.floor(Date.now() / 1000) + 30 * 60, // expires in 30 minutes
    });

    booking.paymentLink = session.url;
    await booking.save();

    // Run Inngest Scheduler Function to check payment status after 10 minutes
    await inngest.send({
      name: "app/checkpayment",
      data: { bookingId: booking._id.toString() },
    });

    return res.json({ success: true, url: session.url });
  } catch (error) {
    console.log(error.message);
    return res.json({ success: false, message: error.message });
  }
};

export const getOccupiedSeats = async (req, res) => {
  try {
    const { showId } = req.params;
    const showData = await Show.findById(showId);
    const OccupiedSeats = Object.keys(showData.occupiedSeats);
    res.json({ success: true, OccupiedSeats });
  } catch {
    res.json({ success: false, message: error.message });
  }
};
