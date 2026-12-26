import { useEffect, useState } from "react";
import { api } from "../api.js";
import ProgressRing from "../components/ProgressRing.jsx";

const today = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD

function Nutrition() {
  const [foods, setFoods] = useState([]);
  const [day, setDay] = useState(null);
  const [foodId, setFoodId] = useState("roti");
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");
  const [goals, setGoals] = useState(() => {
    const saved = localStorage.getItem("goals");
    return saved ? JSON.parse(saved) : { calories: 2000, protein: 70, water: 8 };
  });

  const run = async (request) => {
    setError("");
    try {
      const data = await request;
      setDay(data.day);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    api("/nutrition/foods")
      .then((data) => setFoods(data.foods))
      .catch((err) => setError(err.message));
    run(api(`/nutrition/day?date=${today}`));
  }, []);

  const changeGoal = (key, value) => {
    const next = { ...goals, [key]: Number(value) };
    setGoals(next);
    localStorage.setItem("goals", JSON.stringify(next));
  };

  const addFood = (e) => {
    e.preventDefault();
    run(api("/nutrition/items", "POST", { date: today, foodId, quantity }));
  };

  if (!day) return <p className="py-20 text-center text-silver">{error || "Loading..."}</p>;

  const total = (key) => Math.round(day.items.reduce((sum, item) => sum + item[key], 0));
  const water = (change) => run(api("/nutrition/water", "POST", { date: today, change }));

  return (
    <section className="mx-auto max-w-4xl space-y-6 py-8">
      <h1 className="gold-text font-display text-3xl">Today's Nutrition</h1>
      {error && <p className="text-red-400">{error}</p>}

      <div className="grid gap-4 md:grid-cols-3">
        <ProgressRing value={total("calories")} goal={goals.calories} label="Calories" unit="kcal" color="#d4af37" />
        <ProgressRing value={total("protein")} goal={goals.protein} label="Protein" unit="g" color="#7cff8a" />
        <ProgressRing value={day.water} goal={goals.water} label="Water" unit="glasses" color="#7dd3fc" />
      </div>

      <div className="flex justify-center gap-3">
        <button className="glass px-5 py-2" onClick={() => water(-1)}>− Glass</button>
        <button className="btn-gold" onClick={() => water(1)}>+ Glass (250 ml)</button>
      </div>

      <form onSubmit={addFood} className="glass grid gap-3 p-5 sm:grid-cols-[1fr_100px_auto]">
        <select className="input" value={foodId} onChange={(e) => setFoodId(e.target.value)} aria-label="Food">
          {foods.map((food) => (
            <option key={food.id} value={food.id}>{food.name}</option>
          ))}
        </select>
        <input className="input" type="number" min="0.5" max="20" step="0.5" value={quantity} onChange={(e) => setQuantity(e.target.value)} aria-label="Quantity" required />
        <button className="btn-gold">Add</button>
      </form>

      <ul className="glass divide-y divide-white/10 p-5">
        {day.items.length === 0 && <li className="text-silver">No food added yet.</li>}
        {day.items.map((item) => (
          <li key={item._id} className="flex items-center justify-between gap-3 py-2">
            <span>{item.name} × {item.quantity}</span>
            <span className="text-sm text-silver">
              {Math.round(item.calories)} kcal, {Math.round(item.protein)} g
              <button className="ml-3 text-red-400" onClick={() => run(api(`/nutrition/items/${item._id}?date=${today}`, "DELETE"))}>
                Remove
              </button>
            </span>
          </li>
        ))}
      </ul>

      <div className="glass grid gap-3 p-5 sm:grid-cols-3">
        {Object.keys(goals).map((key) => (
          <label key={key} className="text-sm capitalize text-silver">
            {key} goal
            <input className="input mt-1" type="number" min="1" value={goals[key]} onChange={(e) => changeGoal(key, e.target.value)} />
          </label>
        ))}
      </div>
    </section>
  );
}

export default Nutrition;
