// Usage: node make-admin.js your@email.com
import "dotenv/config";
import mongoose from "mongoose";
import User from "./models/User.js";

const email = process.argv[2]?.trim().toLowerCase();

if (!email) {
  console.log("Usage: node make-admin.js your@email.com");
} else {
  await mongoose.connect(process.env.MONGO_URI);
  const result = await User.updateOne({ email }, { role: "admin" });
  console.log(result.matchedCount ? `${email} is now an admin` : "No account with this email");
  await mongoose.disconnect();
}
