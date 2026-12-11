import mongoose from "mongoose";

export const connectDB = () => {
  mongoose
    .connect(`${process.env.MONGODB_URL}/quickshow`)
    .then(() => {
      console.log("mongodb connected");
    })
    .catch((error) => {
      console.log("mongodb not connected");
    });
};
