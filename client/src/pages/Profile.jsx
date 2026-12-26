import { useState } from "react";
import { api } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";

const fields = [
  { name: "name", label: "Name", type: "text" },
  { name: "age", label: "Age (years)", type: "number" },
  { name: "height", label: "Height (cm)", type: "number" },
  { name: "weight", label: "Weight (kg)", type: "number" },
];

function Profile() {
  const { user, setUser, logout } = useAuth();
  const [form, setForm] = useState({
    name: user.name,
    age: user.age || "",
    height: user.height || "",
    weight: user.weight || "",
  });
  const [message, setMessage] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      const data = await api("/auth/profile", "PUT", form);
      setUser(data.user);
      setMessage("Profile saved");
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <section className="flex min-h-[85vh] items-center justify-center">
      <form onSubmit={submit} className="glass w-full max-w-md space-y-4 p-8">
        <h1 className="gold-text font-display text-3xl">Your Profile</h1>
        <p className="text-silver">{user.email}</p>
        {fields.map((field) => (
          <label key={field.name} className="block text-sm text-silver">
            {field.label}
            <input
              className="input mt-1"
              type={field.type}
              step="any"
              value={form[field.name]}
              onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
              required={field.name === "name"}
            />
          </label>
        ))}
        {message && <p className="text-neon">{message}</p>}
        <button className="btn-gold w-full">Save</button>
        <button type="button" onClick={logout} className="w-full text-silver">Log out</button>
      </form>
    </section>
  );
}

export default Profile;
