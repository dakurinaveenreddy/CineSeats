import express from "express";
import cors from "cors";
import "dotenv/config";
import { connectDB } from "./db.js";
import { clerkMiddleware } from "@clerk/express";
import { serve } from "inngest/express";
import { inngest, functions } from "./inngest/index.js";
import showRouter from "./routes/showRoutes.js";
import bookingRouter from "./routes/BookingRoutes.js";
import adminRouter from "./routes/adminRoutes.js";
import userRouter from "./routes/userRoutes.js";
import { stripeWebHooks } from "./controllers/stripeWebhooks.js";

const app = express();

// Stripe Webhooks Route
app.use(
  "/api/stripe",
  express.raw({ type: "application/json" }),
  stripeWebHooks,
);
//Middleware
app.use(cors());
app.use(express.json());
app.use(clerkMiddleware());

// Database
await connectDB();

//model

app.get("/", (req, res) => {
  res.send("Server is Live!");
});

app.use("/api/inngest", serve({ client: inngest, functions }));
app.use("/api/show", showRouter);
app.use("/api/booking", bookingRouter);
app.use("/api/admin", adminRouter);
app.use("/api/user", userRouter);

app.listen(process.env.PORT, () => {
  console.log(`Server listening at 3000`);
});
