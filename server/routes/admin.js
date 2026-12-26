import { Router } from "express";
import { isValidObjectId } from "mongoose";
import protect from "../middleware/auth.js";
import adminOnly from "../middleware/admin.js";
import User from "../models/User.js";
import DayLog from "../models/DayLog.js";
import Plan from "../models/Plan.js";
import WeightLog from "../models/WeightLog.js";

const router = Router();
router.use(protect, adminOnly);

router.get("/overview", async (req, res) => {
  const [users, foodDays, plans, weights] = await Promise.all([
    User.find().select("name email role createdAt").sort({ createdAt: -1 }),
    DayLog.countDocuments(),
    Plan.countDocuments({ "exercises.0": { $exists: true } }),
    WeightLog.countDocuments(),
  ]);
  res.json({ users, stats: { users: users.length, foodDays, plans, weights } });
});

router.delete("/users/:id", async (req, res) => {
  const { id } = req.params;
  if (!isValidObjectId(id)) return res.status(400).json({ message: "Invalid user" });

  const user = await User.findById(id);
  if (!user) return res.status(404).json({ message: "User not found" });
  if (user.role === "admin") return res.status(400).json({ message: "An admin cannot be deleted" });

  await Promise.all([
    DayLog.deleteMany({ user: id }),
    Plan.deleteMany({ user: id }),
    WeightLog.deleteMany({ user: id }),
    user.deleteOne(),
  ]);
  res.json({ deleted: true });
});

export default router;
