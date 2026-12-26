import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { api } from "../api.js";
import exercises from "../data/exercises.js";
import ExerciseDemo from "../components/ExerciseDemo.jsx";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

function Planner() {
  const now = new Date();
  const todayName = days[(now.getDay() + 6) % 7];
  const todayDate = now.toLocaleDateString("en-CA"); // YYYY-MM-DD

  const [plans, setPlans] = useState(null);
  const [day, setDay] = useState(todayName);
  const [exerciseId, setExerciseId] = useState(exercises[0].id);
  const [openId, setOpenId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/planner")
      .then((data) => setPlans(Object.fromEntries(data.plans.map((p) => [p.day, p.exercises]))))
      .catch((err) => setError(err.message));
  }, []);

  if (!plans) return <p className="py-20 text-center text-silver">{error || "Loading..."}</p>;

  const run = async (path, method, body) => {
    setError("");
    try {
      const { plan } = await api(path, method, body);
      setPlans((old) => ({ ...old, [plan.day]: plan.exercises }));
    } catch (err) {
      setError(err.message);
    }
  };

  const list = plans[day] || [];
  const isToday = day === todayName;
  const done = isToday ? list.filter((item) => item.doneOn === todayDate).length : 0;
  const complete = isToday && list.length > 0 && done === list.length;

  return (
    <section className="mx-auto max-w-3xl space-y-5 py-8">
      <h1 className="gold-text font-display text-3xl">Weekly Planner</h1>

      <div className="flex flex-wrap gap-2">
        {days.map((name) => (
          <button key={name} onClick={() => { setDay(name); setOpenId(null); setError(""); }} className={name === day ? "btn-gold" : "glass px-4 py-2 text-silver"}>
            {name.slice(0, 3)}
          </button>
        ))}
      </div>

      <form
        className="glass flex flex-col gap-3 p-4 sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          run(`/planner/${day}`, "POST", { exerciseId });
        }}
      >
        <select className="input" value={exerciseId} onChange={(e) => setExerciseId(e.target.value)} aria-label="Exercise">
          {exercises.map((e) => (
            <option key={e.id} value={e.id}>{e.name} ({e.muscle})</option>
          ))}
        </select>
        <button className="btn-gold whitespace-nowrap">Add to {day.slice(0, 3)}</button>
      </form>

      {error && <p className="text-red-400">{error}</p>}

      {isToday && list.length > 0 && (
        <div>
          <p className="mb-2 text-silver">{done} of {list.length} complete</p>
          <div className="h-3 overflow-hidden rounded-full bg-white/10">
            <motion.div className="h-full bg-neon" initial={{ width: 0 }} animate={{ width: `${(done / list.length) * 100}%` }} />
          </div>
        </div>
      )}

      <AnimatePresence>
        {complete && (
          <motion.div
            className="glass p-6 text-center"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ type: "spring" }}
          >
            <p className="text-5xl">🏆</p>
            <p className="gold-text font-display text-2xl">Workout Complete!</p>
          </motion.div>
        )}
      </AnimatePresence>

      {list.length === 0 && <p className="text-silver">No exercise planned. Add one, or keep it as a rest day.</p>}

      <ul className="space-y-3">
        {list.map((item) => {
          const exercise = exercises.find((e) => e.id === item.exerciseId);
          if (!exercise) return null;
          const checked = isToday && item.doneOn === todayDate;

          return (
            <motion.li key={item._id} layout className="glass p-4">
              <div className="flex items-center gap-3">
                {isToday && (
                  <motion.button
                    whileTap={{ scale: 0.8 }}
                    onClick={() => run(`/planner/${day}/${item._id}`, "PATCH", { date: todayDate })}
                    aria-label={`Mark ${exercise.name} complete`}
                    aria-pressed={checked}
                    className={`h-9 w-9 shrink-0 rounded-full border-2 border-neon font-bold ${checked ? "bg-neon text-black" : ""}`}
                  >
                    {checked ? "✓" : ""}
                  </motion.button>
                )}
                <div className="min-w-0 flex-1">
                  <p className={checked ? "text-silver line-through" : ""}>{exercise.name}</p>
                  <p className="text-sm text-silver">{exercise.sets}</p>
                </div>
                <button className="text-sm text-neon" onClick={() => setOpenId(openId === item._id ? null : item._id)}>
                  {openId === item._id ? "Band" : "▶ Dekho"}
                </button>
                <button className="text-sm text-red-400" onClick={() => run(`/planner/${day}/${item._id}`, "DELETE")}>
                  Remove
                </button>
              </div>
              {openId === item._id && <ExerciseDemo type={exercise.id} />}
            </motion.li>
          );
        })}
      </ul>

      {!isToday && <p className="text-xs text-silver">You can tick exercises only on today's day.</p>}
    </section>
  );
}

export default Planner;
