import stripe from "stripe";
import Booking from "../models/Booking.js";
import { inngest } from "../inngest/index.js";
export const stripeWebHooks = async (request, response) => {
  const stripeInstance = new stripe(process.env.STRIPE_SECRET_KEY);
  const sig = request.headers["stripe-signature"];

  let event;

  try {
    event = stripeInstance.webhooks.constructEvent(
      request.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET,
    );
  } catch (error) {
    return response.status(400).send(`Webhook Error:${error.message}`);
  }

  try {
    switch (event.type) {
      case "payment_intent.succeeded": {
        const paymentIntent = event.data.object;
        const sessionList = await stripeInstance.checkout.sessions.list({
          payment_intent: paymentIntent.id,
        });

        const session = sessionList.data[0];
        const { bookingId } = session.metadata;
        console.log(bookingId);

        console.log("Database:", Booking.db.name);
        console.log("Collection:", Booking.collection.name);

        const existingBooking = await Booking.findById(bookingId);

        console.log("Existing booking:", existingBooking);

        const value = await Booking.findByIdAndUpdate(bookingId, {
          isPaid: true,
          paymentLink: "",
        });

        //send Confirmation Email
        await inngest.send({
          name: "app/show.booked",
          data: { bookingId },
        });

        break;
      }

      default:
        console.log("Unhandled event type", event.type);
    }

    response.json({ received: true });
  } catch (error) {
    console.error("Webhook processing error", error);
    response.status(500).send("Internal Server Error");
  }
};
