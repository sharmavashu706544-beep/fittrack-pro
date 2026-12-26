import mongoose from "mongoose";

const weightSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  date: { type: String, required: true },
  weight: { type: Number, required: true, min: 25, max: 300 },
});

weightSchema.index({ user: 1, date: 1 }, { unique: true });

export default mongoose.model("WeightLog", weightSchema);
