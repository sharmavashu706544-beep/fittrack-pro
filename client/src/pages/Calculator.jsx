import { useState } from "react";
import CountUp from "../components/CountUp.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const activities = [
  { value: 1.2, label: "Sedentary (no exercise)" },
  { value: 1.375, label: "Light (1-3 days a week)" },
  { value: 1.55, label: "Moderate (3-5 days a week)" },
  { value: 1.725, label: "Active (6-7 days a week)" },
];

const goals = {
  lose: { label: "Lose weight", calories: -400, protein: 1.6 },
  maintain: { label: "Maintain", calories: 0, protein: 1.2 },
  gain: { label: "Gain muscle", calories: 300, protein: 1.6 },
};

// Cut-offs used for Indian / Asian adults
const bmiLabel = (bmi) => {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 23) return "Normal";
  if (bmi < 25) return "Overweight";
  return "Obese";
};

function calculate({ gender, age, height, weight, activity, goal }) {
  const bmi = weight / (height / 100) ** 2;
  // Mifflin-St Jeor formula
  const bmr = 10 * weight + 6.25 * height - 5 * age + (gender === "male" ? 5 : -161);
  const maintenance = bmr * activity;
  const calories = Math.max(bmr, maintenance + goals[goal].calories);
  return { bmi, maintenance, calories, protein: weight * goals[goal].protein };
}

function Calculator() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    gender: "male",
    age: user?.age || "",
    height: user?.height || "",
    weight: user?.weight || "",
    activity: "1.375",
    goal: "maintain",
  });
  const [result, setResult] = useState(null);

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setResult(null);
  };

  const submit = (e) => {
    e.preventDefault();
    setResult(
      calculate({
        ...form,
        age: Number(form.age),
        height: Number(form.height),
        weight: Number(form.weight),
        activity: Number(form.activity),
      })
    );
  };

  const numberInput = (name, label, min, max) => (
    <label className="block text-sm text-silver">
      {label}
      <input className="input mt-1" type="number" step="any" name={name} min={min} max={max} value={form[name]} onChange={change} required />
    </label>
  );

  return (
    <section className="mx-auto grid max-w-4xl gap-6 py-8 md:grid-cols-2">
      <form onSubmit={submit} className="glass space-y-4 p-6">
        <h1 className="gold-text font-display text-3xl">Calculator</h1>
        <label className="block text-sm text-silver">
          Gender
          <select className="input mt-1" name="gender" value={form.gender} onChange={change}>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </label>
        {numberInput("age", "Age (18+)", 18, 100)}
        {numberInput("height", "Height (cm)", 100, 250)}
        {numberInput("weight", "Weight (kg)", 25, 300)}
        <label className="block text-sm text-silver">
          Activity
          <select className="input mt-1" name="activity" value={form.activity} onChange={change}>
            {activities.map((a) => (
              <option key={a.value} value={a.value}>{a.label}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm text-silver">
          Goal
          <select className="input mt-1" name="goal" value={form.goal} onChange={change}>
            {Object.entries(goals).map(([key, goal]) => (
              <option key={key} value={key}>{goal.label}</option>
            ))}
          </select>
        </label>
        <button className="btn-gold w-full">Calculate</button>
      </form>

      <div className="glass flex flex-col justify-center gap-6 p-6 text-center">
        {result ? (
          <>
            <div>
              <p className="text-silver">BMI ({bmiLabel(Math.round(result.bmi * 10) / 10)})</p>
              <p className="font-display text-4xl text-gold"><CountUp value={result.bmi} decimals={1} /></p>
            </div>
            <div>
              <p className="text-silver">Maintenance calories</p>
              <p className="font-display text-3xl"><CountUp value={result.maintenance} /> kcal</p>
            </div>
            <div>
              <p className="text-silver">Daily calorie target</p>
              <p className="font-display text-4xl text-neon"><CountUp value={result.calories} /> kcal</p>
            </div>
            <div>
              <p className="text-silver">Daily protein</p>
              <p className="font-display text-3xl text-gold"><CountUp value={result.protein} /> g</p>
            </div>
            <p className="text-xs text-silver">These are estimates, not medical advice.</p>
          </>
        ) : (
          <p className="text-silver">Fill in your details to see results.</p>
        )}
      </div>
    </section>
  );
}

export default Calculator;
