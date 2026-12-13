import { Inngest } from "inngest";
import user from "../models/User.js";
import { Error } from "mongoose";

// Create a client to sen and receive events
export const inngest = new Inngest({ id: "movie-ticket-booking" });

//Inngest Functions to save user data to a database

const syncUserCreation = inngest.createFunction(
  { id: "sync-user-from-clerk", triggers: [{ event: "clerk/user.created" }] },

  async ({ event }) => {
    const userData = event.data.data ?? event.data;

    console.log("EVENT DATA:", JSON.stringify(event.data, null, 2));
    console.log("USER DATA:", JSON.stringify(userData, null, 2));
    console.log("EMAIL ADDRESSES:", userData.email_addresses);
    const { id, first_name, last_name, email_addresses, image_url } = userData;
    const email = email_addresses?.[0]?.email_address;
    if (!email) {
      throw new Error("no email address is found");
    }
    const newUser = {
      _id: id,
      email: email,
      name: first_name + "-" + last_name,
      image: image_url,
    };
    await user.create(newUser);
  },
);

// Inngest Function to delete user from database

const syncUserDeletion = inngest.createFunction(
  { id: "delete-user-with-clerk", triggers: [{ event: "clerk/user.deleted" }] },

  async ({ event }) => {
    const { id } = event.data;
    await user.findByIdAndDelete(id);
  },
);

//inngest Function to updated user data in database
const syncUserUpdation = inngest.createFunction(
  { id: "update-user-with-clerk", triggers: [{ event: "clerk/user.updated" }] },

  async ({ event }) => {
    const { id, first_name, last_name, email_addresses, image_url } =
      event.data;
    const userData = {
      _id: id,
      email: email_addresses[0].email_address,
      name: first_name + "-" + last_name,
      image: image_url,
    };

    await user.findByIdAndUpdate(id, userData);
  },
);

export const functions = [syncUserCreation, syncUserDeletion, syncUserUpdation];
