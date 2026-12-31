import stripe from "stripe";
import Booking from "../models/Booking.js";
export const stripeWebHooks = async (request, response) => {
  console.log("1");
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
      case "payment_intent.succeeded":
        {
          console.log("2");
          const paymentIntent = event.data.object;
          const sessionList = await stripeInstance.checkout.sessions.list({
            payment_intent: paymentIntent.id,
          });

          const session = sessionList.data[0];
          const { bookingId } = session.metadata;
          // console.log("bookingId", bookingId);
          const value = await Booking.findByIdAndUpdate(
            bookingId,
            {
              $set: {
                isPaid: true,
                paymentLink: "",
              },
            },
            { new: true },
          );

          console.log("1", value?._id);
          console.log("2", value?.isPaid);
          console.log("3", value);
        }

        break;

      default:
        console.log("Unhandled event type", event.type);
    }

    response.json({ received: true });
  } catch (error) {
    console.error("Webhook processing error", err);
    response.status(500).send("Internal Server Error");
  }
};
