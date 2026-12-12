import express from "express";
import cors from "cors";
import "dotenv/config";
import { connectDB } from "./db.js";
import user from "./models/User.js";
import { clerkMiddleware } from "@clerk/express";
import { serve } from "inngest/express";
import { inngest, functions } from "./inngest/index.js";

const app = express();

//Middleware
app.use(express.json());
app.use(cors());
app.use(clerkMiddleware());

// Database
connectDB();

//model
user();

app.get("/", (req, res) => {
  res.send("Server is Live!");
});

app.use("/api/inngest", serve({ client: inngest, functions }));

export default app;

if (process.env.NODE_ENC !== "production") {
  app.listen(process.env.PORT, () => {
    console.log(`Server listening at 3000`);
  });
}
