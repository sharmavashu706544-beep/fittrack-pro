import { useEffect, useState } from "react";
import { api } from "../api.js";
import WeightChart from "../components/WeightChart.jsx";

const today = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD

function Progress() {
  const [logs, setLogs] = useState(null);
  const [date, setDate] = useState(today);
  const [weight, setWeight] = useState("");
  const [error, setError] = useState("");

  const run = async (path, method, body) => {
    setError("");
    try {
      const data = await api(path, method, body);
      setLogs(data.logs);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    run("/progress");
  }, []);

  if (!logs) return <p className="py-20 text-center text-silver">{error || "Loading..."}</p>;

  const first = logs[0]?.weight;
  const latest = logs[logs.length - 1]?.weight;
  const change = logs.length ? latest - first : 0;

  return (
    <section className="mx-auto max-w-3xl space-y-5 py-8">
      <h1 className="gold-text font-display text-3xl">Your Progress</h1>

      <form
        className="glass grid gap-3 p-5 sm:grid-cols-3"
        onSubmit={(e) => {
          e.preventDefault();
          run("/progress", "POST", { date, weight });
          setWeight("");
        }}
      >
        <input className="input" type="date" max={today} value={date} onChange={(e) => setDate(e.target.value)} aria-label="Date" required />
        <input className="input" type="number" step="0.1" min="25" max="300" placeholder="Weight (kg)" value={weight} onChange={(e) => setWeight(e.target.value)} aria-label="Weight in kg" required />
        <button className="btn-gold">Save</button>
      </form>

      {error && <p className="text-red-400">{error}</p>}

      {logs.length === 0 ? (
        <p className="text-silver">Add your first weight entry to see the graph.</p>
      ) : (
        <>
          <div className="grid grid-cols-3 gap-3 text-center">
            {[["Start", `${first} kg`], ["Now", `${latest} kg`], ["Change", `${change > 0 ? "+" : ""}${change.toFixed(1)} kg`]].map(([label, value]) => (
              <div key={label} className="glass p-4">
                <p className="text-sm text-silver">{label}</p>
                <p className="font-display text-xl text-gold">{value}</p>
              </div>
            ))}
          </div>

          <div className="glass p-4">
            <WeightChart logs={logs} />
          </div>

          <ul className="glass divide-y divide-white/10 p-5">
            {[...logs].reverse().map((log) => (
              <li key={log._id} className="flex items-center justify-between py-2">
                <span>{log.date}</span>
                <span>
                  {log.weight} kg
                  <button className="ml-4 text-sm text-red-400" onClick={() => run(`/progress/${log._id}`, "DELETE")}>
                    Remove
                  </button>
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

export default Progress;
