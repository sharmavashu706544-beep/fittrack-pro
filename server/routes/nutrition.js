import { Router } from "express";
import protect from "../middleware/auth.js";
import DayLog from "../models/DayLog.js";
import foods from "../data/foods.js";

const router = Router();
router.use(protect);

const getDay = (user, date) =>
  DayLog.findOneAndUpdate(
    { user, date },
    { $setOnInsert: { user, date } },
    { upsert: true, returnDocument: "after" }
  );

const checkDate = (req, res, next) => {
  const date = req.query.date || req.body?.date;
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return res.status(400).json({ message: "Invalid date" });
  }
  req.date = date;
  next();
};

router.get("/foods", (req, res) => res.json({ foods }));

router.get("/day", checkDate, async (req, res) => {
  res.json({ day: await getDay(req.userId, req.date) });
});

router.post("/items", checkDate, async (req, res) => {
  const food = foods.find((f) => f.id === req.body.foodId);
  const quantity = Number(req.body.quantity);
  if (!food || !(quantity > 0 && quantity <= 20)) {
    return res.status(400).json({ message: "Choose a food and a quantity up to 20" });
  }
  const day = await getDay(req.userId, req.date);
  day.items.push({
    name: food.name,
    quantity,
    calories: food.calories * quantity,
    protein: food.protein * quantity,
  });
  await day.save();
  res.status(201).json({ day });
});

router.delete("/items/:id", checkDate, async (req, res) => {
  const day = await getDay(req.userId, req.date);
  day.items.pull(req.params.id);
  await day.save();
  res.json({ day });
});

router.post("/water", checkDate, async (req, res) => {
  const day = await getDay(req.userId, req.date);
  const change = req.body.change === -1 ? -1 : 1;
  day.water = Math.min(20, Math.max(0, day.water + change));
  await day.save();
  res.json({ day });
});

export default router;
