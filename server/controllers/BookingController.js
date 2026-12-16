import Booking from "../models/Booking.js";
import Show from "../models/Show.js";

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

export const createBooking = async () => {
  try {
    const { userId } = req.auth();
    const { showId, selectedSeats } = req.body;
    const { origin } = req.headers;

    //check if the seats is available for the selected show
    const isAvailable = await checkSeatsAvailability(showId, selectedSeats);
    if (!isAvailable) {
      return res.send({
        sucess: false,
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
    res.json({ success: true, message: "booked successfully" });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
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
