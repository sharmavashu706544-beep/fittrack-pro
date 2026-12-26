import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { api } from "../api.js";
import ProgressRing from "../components/ProgressRing.jsx";
import WeightChart from "../components/WeightChart.jsx";
import exercises from "../data/exercises.js";
import { useAuth } from "../context/AuthContext.jsx";

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const readGoals = () => {
  const fallback = { calories: 2000, protein: 70, water: 8 };
  try {
    return { ...fallback, ...JSON.parse(localStorage.getItem("goals")) };
  } catch {
    return fallback;
  }
};

function Card({ title, to, link, delay, children }) {
  return (
    <motion.div className="glass p-5" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }} whileHover={{ y: -4 }}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="font-display text-lg text-gold">{title}</h2>
        <Link to={to} className="text-sm text-neon">{link}</Link>
      </div>
      {children}
    </motion.div>
  );
}

function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const goals = readGoals();

  const now = new Date();
  const date = now.toLocaleDateString("en-CA"); // YYYY-MM-DD
  const dayName = days[now.getDay()];

  useEffect(() => {
    Promise.all([api(`/nutrition/day?date=${date}`), api("/planner"), api("/progress")])
      .then(([nutrition, planner, progress]) =>
        setData({ day: nutrition.day, plans: planner.plans, logs: progress.logs })
      )
      .catch((err) => setError(err.message));
  }, [date]);

  if (!data) return <p className="py-20 text-center text-silver">{error || "Loading..."}</p>;

  const total = (key) => Math.round(data.day.items.reduce((sum, item) => sum + item[key], 0));
  const workout = data.plans.find((plan) => plan.day === dayName)?.exercises || [];
  const done = workout.filter((item) => item.doneOn === date).length;
  const complete = workout.length > 0 && done === workout.length;

  return (
    <section className="mx-auto max-w-5xl space-y-5 py-8">
      <div>
        <h1 className="gold-text font-display text-3xl">Hello, {user.name}</h1>
        <p className="text-silver">{now.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <ProgressRing value={total("calories")} goal={goals.calories} label="Calories" unit="kcal" color="#d4af37" />
        <ProgressRing value={total("protein")} goal={goals.protein} label="Protein" unit="g" color="#7cff8a" />
        <ProgressRing value={data.day.water} goal={goals.water} label="Water" unit="glasses" color="#7dd3fc" />
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-2">
        <Card title="Today's Workout" to="/planner" link="Open Planner" delay={0.1}>
          {workout.length === 0 ? (
            <p className="text-silver">Rest day. Nothing planned.</p>
          ) : (
            <>
              <p className="mb-2 text-silver">{done} of {workout.length} complete</p>
              <div className="mb-3 h-3 overflow-hidden rounded-full bg-white/10">
                <motion.div className="h-full bg-neon" initial={{ width: 0 }} animate={{ width: `${(done / workout.length) * 100}%` }} transition={{ duration: 1 }} />
              </div>
              {workout.map((item) => (
                <p key={item._id} className={item.doneOn === date ? "text-silver line-through" : ""}>
                  {exercises.find((e) => e.id === item.exerciseId)?.name}
                </p>
              ))}
              {complete && (
                <motion.p className="mt-3 text-center text-xl text-gold" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }}>
                  🏆 Workout Complete!
                </motion.p>
              )}
            </>
          )}
        </Card>

        <Card title="Weight" to="/progress" link="Add weight" delay={0.2}>
          {data.logs.length ? (
            <>
              <p className="mb-2 text-silver">Latest: {data.logs[data.logs.length - 1].weight} kg</p>
              <WeightChart logs={data.logs.slice(-14)} />
            </>
          ) : (
            <p className="text-silver">No weight saved yet.</p>
          )}
        </Card>
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        <Link to="/nutrition" className="btn-gold">+ Add Food / Water</Link>
        <Link to="/ai" className="glass px-7 py-3">✨ AI Coach</Link>
      </div>
    </section>
  );
}

export default Dashboard;
