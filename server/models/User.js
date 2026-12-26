import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 50 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    age: { type: Number, min: 13, max: 100 },
    height: { type: Number, min: 100, max: 250 },
    weight: { type: Number, min: 25, max: 300 },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
