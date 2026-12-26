import mongoose from "mongoose";

const planSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  day: { type: String, required: true },
  exercises: [{ exerciseId: String, doneOn: { type: String, default: "" } }],
});

planSchema.index({ user: 1, day: 1 }, { unique: true });

export default mongoose.model("Plan", planSchema);
