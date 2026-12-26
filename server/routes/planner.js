import { Router } from "express";
import protect from "../middleware/auth.js";
import Plan from "../models/Plan.js";

const router = Router();
router.use(protect);

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

router.param("day", (req, res, next, day) => {
  if (!days.includes(day)) return res.status(400).json({ message: "Invalid day" });
  next();
});

const getPlan = (user, day) =>
  Plan.findOneAndUpdate(
    { user, day },
    { $setOnInsert: { user, day } },
    { upsert: true, returnDocument: "after" }
  );

router.get("/", async (req, res) => {
  res.json({ plans: await Plan.find({ user: req.userId }) });
});

router.post("/:day", async (req, res) => {
  const { exerciseId } = req.body || {};
  if (typeof exerciseId !== "string" || !/^[a-z]{2,20}$/.test(exerciseId)) {
    return res.status(400).json({ message: "Choose an exercise" });
  }
  const plan = await getPlan(req.userId, req.params.day);
  if (plan.exercises.some((item) => item.exerciseId === exerciseId)) {
    return res.status(409).json({ message: "Already added on this day" });
  }
  plan.exercises.push({ exerciseId });
  await plan.save();
  res.status(201).json({ plan });
});

router.patch("/:day/:itemId", async (req, res) => {
  const { date } = req.body || {};
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return res.status(400).json({ message: "Invalid date" });
  }
  const plan = await getPlan(req.userId, req.params.day);
  const item = plan.exercises.id(req.params.itemId);
  if (!item) return res.status(404).json({ message: "Exercise not found" });
  item.doneOn = item.doneOn === date ? "" : date;
  await plan.save();
  res.json({ plan });
});

router.delete("/:day/:itemId", async (req, res) => {
  const plan = await getPlan(req.userId, req.params.day);
  plan.exercises.pull(req.params.itemId);
  await plan.save();
  res.json({ plan });
});

export default router;
