import mongoose from "mongoose";

const dayLogSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  date: { type: String, required: true },
  water: { type: Number, default: 0 },
  items: [{ name: String, quantity: Number, calories: Number, protein: Number }],
});

dayLogSchema.index({ user: 1, date: 1 }, { unique: true });

export default mongoose.model("DayLog", dayLogSchema);
