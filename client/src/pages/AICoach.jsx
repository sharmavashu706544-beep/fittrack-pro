import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { api } from "../api.js";
import exercises from "../data/exercises.js";

const avoidable = [["milk", "Milk"], ["curd", "Curd"], ["paneer", "Paneer"], ["peanuts", "Peanuts"], ["roti", "Roti (wheat)"]];

function Select({ label, value, onChange, options }) {
  return (
    <label className="block text-sm text-silver">
      {label}
      <select className="input mt-1" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map(([id, text]) => (
          <option key={id} value={id}>{text}</option>
        ))}
      </select>
    </label>
  );
}

function AICoach() {
  const [tab, setTab] = useState("workout");
  const [goal, setGoal] = useState("maintain");
  const [level, setLevel] = useState("beginner");
  const [place, setPlace] = useState("home");
  const [count, setCount] = useState("3");
  const [gender, setGender] = useState("male");
  const [type, setType] = useState("veg");
  const [avoid, setAvoid] = useState([]);
  const [week, setWeek] = useState(null);
  const [diet, setDiet] = useState(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const run = async (task) => {
    setBusy(true);
    setMessage("");
    try {
      await task();
    } catch (err) {
      setMessage(err.message);
    }
    setBusy(false);
  };

  const generate = () =>
    run(async () => {
      if (tab === "workout") {
        const data = await api("/ai/workout", "POST", { goal, level, place, count });
        setWeek(data.week);
      } else {
        setDiet(await api("/ai/diet", "POST", { goal, gender, type, avoid }));
      }
    });

  const saveWeek = () => {
    if (!window.confirm("This replaces your current weekly planner. Continue?")) return;
    run(async () => {
      await api("/ai/workout/save", "POST", { week });
      setMessage("Saved! Open the Planner page.");
    });
  };

  const eat = (meal) =>
    run(async () => {
      const date = new Date().toLocaleDateString("en-CA");
      for (const { foodId, quantity } of meal.items) {
        await api("/nutrition/items", "POST", { date, foodId, quantity });
      }
      setMessage(`${meal.meal} added to today's Nutrition.`);
    });

  const nameOf = (id) => exercises.find((e) => e.id === id)?.name;

  return (
    <section className="mx-auto max-w-3xl space-y-5 py-8">
      <h1 className="gold-text font-display text-3xl">AI Coach</h1>

      <div className="flex gap-2">
        {[["workout", "Workout Plan"], ["diet", "Diet Plan"]].map(([id, text]) => (
          <button key={id} onClick={() => { setTab(id); setMessage(""); }} className={tab === id ? "btn-gold" : "glass px-5 py-2 text-silver"}>
            {text}
          </button>
        ))}
      </div>

      <div className="glass grid gap-3 p-5 sm:grid-cols-2">
        <Select label="Goal" value={goal} onChange={setGoal} options={[["lose", "Lose weight"], ["maintain", "Maintain"], ["gain", "Gain muscle"]]} />
        {tab === "workout" ? (
          <>
            <Select label="Level" value={level} onChange={setLevel} options={[["beginner", "Beginner"], ["intermediate", "Intermediate"]]} />
            <Select label="Place" value={place} onChange={setPlace} options={[["home", "Home"], ["gym", "Gym"]]} />
            <Select label="Days per week" value={count} onChange={setCount} options={[["3", "3"], ["4", "4"], ["5", "5"]]} />
          </>
        ) : (
          <>
            <Select label="Gender" value={gender} onChange={setGender} options={[["male", "Male"], ["female", "Female"]]} />
            <Select label="Food type" value={type} onChange={setType} options={[["veg", "Vegetarian"], ["egg", "Veg + egg"], ["nonveg", "Non-veg"]]} />
            <fieldset className="text-sm text-silver sm:col-span-2">
              <legend>Do not include (allergy or dislike)</legend>
              <div className="mt-2 flex flex-wrap gap-4">
                {avoidable.map(([id, text]) => (
                  <label key={id} className="flex items-center gap-2">
                    <input type="checkbox" checked={avoid.includes(id)} onChange={() => { setAvoid(avoid.includes(id) ? avoid.filter((a) => a !== id) : [...avoid, id]); setDiet(null); }} />
                    {text}
                  </label>
                ))}
              </div>
            </fieldset>
          </>
        )}
        <button className="btn-gold sm:col-span-2" onClick={generate} disabled={busy}>
          {busy ? "AI is thinking..." : "✨ Generate with AI"}
        </button>
      </div>

      {message && (
        <p className="text-neon">
          {message} {message.includes("Account") && <Link to="/profile" className="underline">Open Account</Link>}
        </p>
      )}

      {tab === "workout" && week && (
        <motion.div className="glass space-y-3 p-5" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {week.map((d) => (
            <p key={d.day}>
              <span className="text-gold">{d.day}: </span>
              {d.exercises.length ? d.exercises.map(nameOf).join(", ") : "Rest"}
            </p>
          ))}
          <button className="btn-gold" onClick={saveWeek} disabled={busy}>Save to Planner</button>
        </motion.div>
      )}

      {tab === "diet" && diet && (
        <motion.div className="space-y-3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-silver">
            Target {diet.target} kcal · This plan{" "}
            {diet.meals.flatMap((m) => m.items).reduce((sum, i) => sum + i.calories, 0)} kcal ·{" "}
            {diet.meals.flatMap((m) => m.items).reduce((sum, i) => sum + i.protein, 0)} g protein
          </p>
          {diet.meals.map((meal) => (
            <div key={meal.meal} className="glass p-5">
              <h2 className="font-display text-lg text-gold">{meal.meal}</h2>
              {meal.items.map((item, i) => (
                <p key={i}>
                  {item.name} × {item.quantity} <span className="text-sm text-silver">({item.calories} kcal, {item.protein} g)</span>
                </p>
              ))}
              <button className="mt-2 text-sm text-neon" onClick={() => eat(meal)} disabled={busy}>+ I ate this</button>
            </div>
          ))}
        </motion.div>
      )}

      <p className="text-xs text-silver">
        For 18+. AI can make mistakes and this is not medical advice. If you have a health condition or food allergy, ask a doctor and check every item.
      </p>
    </section>
  );
}

export default AICoach;
