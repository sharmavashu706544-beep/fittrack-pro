import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import protect from "../middleware/auth.js";
import User from "../models/User.js";
import Plan from "../models/Plan.js";
import foods from "../data/foods.js";
import { askAI, fail } from "../ai.js";

const router = Router();
router.use(protect);
const limiter = rateLimit({ windowMs: 60 * 60 * 1000, limit: 20 });

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const exerciseIds = ["pushup", "bench", "pulldown", "row", "squat", "lunge", "deadlift", "press", "raise", "curl", "dip", "plank", "crunch", "walk", "jack"];
const goals = { lose: -300, maintain: 0, gain: 300 };

const pick = (value, allowed) => {
  if (!allowed.includes(value)) throw fail(400, "Invalid choice");
  return value;
};

const getAdult = async (id) => {
  const user = await User.findById(id);
  if (!user?.age || user.age < 18) {
    throw fail(400, "AI Coach is for 18+. Save your correct age in Account.");
  }
  return user;
};

// Keeps only known days and known exercise ids
const cleanWeek = (week) =>
  days.map((day) => {
    const found = Array.isArray(week) ? week.find((d) => d?.day === day) : null;
    const ids = Array.isArray(found?.exercises) ? found.exercises : [];
    return { day, exercises: [...new Set(ids)].filter((id) => exerciseIds.includes(id)).slice(0, 8) };
  });

router.post("/workout", limiter, async (req, res) => {
  await getAdult(req.userId);
  const goal = pick(req.body?.goal, Object.keys(goals));
  const level = pick(req.body?.level, ["beginner", "intermediate"]);
  const place = pick(req.body?.place, ["home", "gym"]);
  const count = pick(Number(req.body?.count), [3, 4, 5]);

  const answer = await askAI(`Make a safe weekly workout plan for an adult.
Goal: ${goal} weight. Level: ${level}. Place: ${place}.
Exactly ${count} workout days; the other days are rest days with an empty list.
Use only these exercise ids: ${exerciseIds.join(", ")}.
bench, pulldown, row, deadlift, press, raise and curl need equipment; for home avoid bench, pulldown and deadlift.
Use 3 to 6 exercises per workout day.
Reply as JSON: {"week":[{"day":"Monday","exercises":["squat"]}]}`);

  const week = cleanWeek(answer.week);
  if (!week.some((d) => d.exercises.length)) throw fail(502, "AI plan was empty. Try again.");
  res.json({ week });
});

router.post("/workout/save", async (req, res) => {
  await getAdult(req.userId);
  for (const { day, exercises } of cleanWeek(req.body?.week)) {
    await Plan.findOneAndUpdate(
      { user: req.userId, day },
      { exercises: exercises.map((exerciseId) => ({ exerciseId })) },
      { upsert: true }
    );
  }
  res.json({ saved: true });
});

router.post("/diet", limiter, async (req, res) => {
  const user = await getAdult(req.userId);
  if (!user.height || !user.weight) throw fail(400, "Save height and weight in Account first.");

  const goal = pick(req.body?.goal, Object.keys(goals));
  const gender = pick(req.body?.gender, ["male", "female"]);
  const type = pick(req.body?.type, ["veg", "egg", "nonveg"]);
  const avoid = Array.isArray(req.body?.avoid) ? req.body.avoid : [];

  if (goal === "lose" && user.weight / (user.height / 100) ** 2 < 18.5) {
    throw fail(400, "Your BMI is already low, so no weight loss plan. Please talk to a doctor.");
  }

  // Calories are calculated here, not by the AI
  const bmr = 10 * user.weight + 6.25 * user.height - 5 * user.age + (gender === "male" ? 5 : -161);
  const target = Math.round(Math.max(bmr, bmr * 1.375 + goals[goal]));

  const banned = [...avoid, ...(type === "veg" ? ["egg", "chicken"] : type === "egg" ? ["chicken"] : [])];
  const allowed = foods.filter((food) => !banned.includes(food.id));
  if (allowed.length < 4) throw fail(400, "Too many foods removed.");

  const answer = await askAI(`Make a one day Indian meal plan of about ${target} kcal with enough protein.
Use only these foods (id: calories, protein per serving):
${allowed.map((f) => `${f.id}: ${f.calories} kcal, ${f.protein} g (${f.name})`).join("\n")}
Meals: Breakfast, Lunch, Snack, Dinner. Quantity is 0.5 to 4 servings.
Reply as JSON: {"meals":[{"meal":"Breakfast","items":[{"foodId":"poha","quantity":1}]}]}`);

  const meals = (Array.isArray(answer.meals) ? answer.meals : []).slice(0, 4).map((m) => ({
    meal: String(m?.meal || "Meal").slice(0, 20),
    items: (Array.isArray(m?.items) ? m.items : []).flatMap((item) => {
      const food = allowed.find((f) => f.id === item?.foodId);
      const quantity = Number(item?.quantity);
      if (!food || !(quantity > 0 && quantity <= 4)) return [];
      return [{ foodId: food.id, name: food.name, quantity, calories: Math.round(food.calories * quantity), protein: Math.round(food.protein * quantity) }];
    }),
  }));
  if (!meals.some((m) => m.items.length)) throw fail(502, "AI plan was empty. Try again.");
  res.json({ target, meals });
});

export default router;
