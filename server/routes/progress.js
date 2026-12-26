import { Router } from "express";
import { isValidObjectId } from "mongoose";
import protect from "../middleware/auth.js";
import WeightLog from "../models/WeightLog.js";

const router = Router();
router.use(protect);

const sendLogs = async (req, res) => {
  res.json({ logs: await WeightLog.find({ user: req.userId }).sort({ date: 1 }) });
};

router.get("/", sendLogs);

router.post("/", async (req, res) => {
  const { date } = req.body || {};
  const weight = Number(req.body?.weight);
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return res.status(400).json({ message: "Invalid date" });
  }
  if (!(weight >= 25 && weight <= 300)) {
    return res.status(400).json({ message: "Weight must be 25 to 300 kg" });
  }
  // One entry per day: saving again updates it
  await WeightLog.findOneAndUpdate({ user: req.userId, date }, { weight }, { upsert: true });
  await sendLogs(req, res);
});

router.delete("/:id", async (req, res) => {
  if (!isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid entry" });
  await WeightLog.deleteOne({ _id: req.params.id, user: req.userId });
  await sendLogs(req, res);
});

export default router;
