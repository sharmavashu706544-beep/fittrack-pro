import { useState } from "react";
import { motion } from "motion/react";
import ExerciseDemo from "../components/ExerciseDemo.jsx";
import exercises from "../data/exercises.js";

const muscles = ["All", ...new Set(exercises.map((e) => e.muscle))];

function Exercises() {
  const [search, setSearch] = useState("");
  const [muscle, setMuscle] = useState("All");
  const [openId, setOpenId] = useState(null);

  const list = exercises.filter(
    (e) =>
      (muscle === "All" || e.muscle === muscle) &&
      e.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <section className="mx-auto max-w-5xl space-y-6 py-8">
      <h1 className="gold-text font-display text-3xl">Exercise Library</h1>
      <input className="input" placeholder="Search exercise..." aria-label="Search exercise" value={search} onChange={(e) => setSearch(e.target.value)} />

      <div className="flex flex-wrap gap-2">
        {muscles.map((name) => (
          <button key={name} onClick={() => setMuscle(name)} className={name === muscle ? "btn-gold" : "glass px-5 py-2 text-silver"}>
            {name}
          </button>
        ))}
      </div>

      {list.length === 0 && <p className="text-silver">No exercise found.</p>}

      <div className="grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
        {list.map((exercise) => (
          <motion.article key={exercise.id} className="glass p-5" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h2 className="font-display text-lg text-gold">{exercise.name}</h2>
            <p className="text-sm text-neon">{exercise.muscle} · {exercise.sets}</p>
            <p className="mt-2 text-sm">{exercise.steps}</p>
            <button className="btn-gold mt-3" onClick={() => setOpenId(openId === exercise.id ? null : exercise.id)}>
              {openId === exercise.id ? "Band karein" : "▶ Kaise karein"}
            </button>
            {openId === exercise.id && <ExerciseDemo type={exercise.id} />}
          </motion.article>
        ))}
      </div>

      <p className="text-xs text-silver">The animation is a simple guide. Start light, and stop if you feel pain.</p>
    </section>
  );
}

export default Exercises;
