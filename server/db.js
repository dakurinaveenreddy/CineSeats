import mongoose from "mongoose";

export const connectDB = async () => {
  await mongoose
    .connect(process.env.MONGODB_URL)
    .then(() => {
      console.log("mongodb connected");
    })
    .catch((error) => {
      console.log("mongodb not connected", error);
    });
};
