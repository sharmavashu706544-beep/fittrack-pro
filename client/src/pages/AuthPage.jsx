import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

function AuthPage({ mode }) {
  const isRegister = mode === "register";
  const { user, authenticate } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/profile" replace />;

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await authenticate(mode, form);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <section className="flex min-h-[85vh] items-center justify-center">
      <form onSubmit={submit} className="glass w-full max-w-md space-y-4 p-8">
        <h1 className="gold-text font-display text-3xl">{isRegister ? "Join FitTrack" : "Welcome Back"}</h1>
        {isRegister && (
          <input className="input" name="name" placeholder="Name" value={form.name} onChange={change} required />
        )}
        <input className="input" type="email" name="email" placeholder="Email" value={form.email} onChange={change} required />
        <input className="input" type="password" name="password" placeholder="Password (min 8)" minLength={8} value={form.password} onChange={change} required />
        {error && <p className="text-red-400">{error}</p>}
        <button className="btn-gold w-full" disabled={busy}>
          {busy ? "Please wait..." : isRegister ? "Create Account" : "Log In"}
        </button>
        <Link className="block text-center text-silver" to={isRegister ? "/login" : "/register"}>
          {isRegister ? "Already have an account? Log in" : "New here? Register"}
        </Link>
      </form>
    </section>
  );
}

export default AuthPage;
