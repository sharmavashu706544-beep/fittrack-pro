import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { api } from "../api.js";
import CountUp from "../components/CountUp.jsx";
import { useAuth } from "../context/AuthContext.jsx";

function Admin() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const isAdmin = user?.role === "admin";

  const load = () =>
    api("/admin/overview")
      .then(setData)
      .catch((err) => setError(err.message));

  useEffect(() => {
    if (isAdmin) load();
  }, [isAdmin]);

  if (!isAdmin) return <Navigate to="/" replace />;
  if (!data) return <p className="py-20 text-center text-silver">{error || "Loading..."}</p>;

  const remove = async (target) => {
    if (!window.confirm(`Delete ${target.email} and all their data? This cannot be undone.`)) return;
    setError("");
    try {
      await api(`/admin/users/${target._id}`, "DELETE");
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  const text = search.trim().toLowerCase();
  const list = data.users.filter((u) => `${u.name} ${u.email}`.toLowerCase().includes(text));
  const cards = [
    ["Users", data.stats.users],
    ["Food log days", data.stats.foodDays],
    ["Planned days", data.stats.plans],
    ["Weight entries", data.stats.weights],
  ];

  return (
    <section className="mx-auto max-w-4xl space-y-5 py-8">
      <h1 className="gold-text font-display text-3xl">Admin Dashboard</h1>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {cards.map(([label, value]) => (
          <div key={label} className="glass p-4 text-center">
            <p className="font-display text-3xl text-gold"><CountUp value={value} /></p>
            <p className="text-sm text-silver">{label}</p>
          </div>
        ))}
      </div>

      {error && <p className="text-red-400">{error}</p>}
      <input className="input" placeholder="Search user..." aria-label="Search user" value={search} onChange={(e) => setSearch(e.target.value)} />

      <ul className="glass divide-y divide-white/10 p-5">
        {list.map((u) => (
          <li key={u._id} className="flex items-center justify-between gap-3 py-3">
            <div className="min-w-0">
              <p>{u.name} {u.role === "admin" && <span className="text-xs text-neon">ADMIN</span>}</p>
              <p className="truncate text-sm text-silver">{u.email} · {new Date(u.createdAt).toLocaleDateString("en-IN")}</p>
            </div>
            {u.role !== "admin" && (
              <button className="text-sm text-red-400" onClick={() => remove(u)}>Delete</button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Admin;
