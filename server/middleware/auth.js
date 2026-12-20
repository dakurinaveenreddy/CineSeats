import { clerkClient } from "@clerk/express";

export const protectAdmin = async (req, res, next) => {
  try {
    const { userId } = req.auth();

    console.log("User ID:", userId);

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "User not authenticated",
      });
    }

    const user = await clerkClient.users.getUser(userId);
    console.log("User fetched:", userId);
    if (user.privateMetadata.role !== "admin") {
      return res
        .status(403)
        .json({ success: false, message: "not authorized" });
    }
    next();
  } catch (error) {
    console.log("hello");
    return res.status(500).json({ success: false, message: "not authorized" });
  }
};
