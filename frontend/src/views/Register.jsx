import { useState } from "react";
import { useAuth } from "../state/auth.js";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const { register, loading, error } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    const ok = await register(name, email, password);
    if (ok) navigate("/dashboard", { replace: true });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-100 text-gray-900 dark:from-neutral-950 dark:to-neutral-900 dark:text-neutral-100">
      <div className="mx-auto flex max-w-md flex-col px-6 py-16">
        <h1 className="text-center text-2xl font-semibold tracking-tight">Create your account</h1>
        <p className="mt-1 text-center text-sm opacity-70">Start monitoring with smart alerts and insights.</p>
        <form onSubmit={onSubmit} className="rise-in mt-6 rounded-2xl border bg-white/70 p-6 shadow-sm backdrop-blur dark:border-neutral-800 dark:bg-neutral-900/60">
          <label className="block text-sm font-medium opacity-80">Full name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} type="text" required className="mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none transition focus:ring-2 focus:ring-[var(--accent)] dark:border-neutral-700 dark:bg-neutral-900" />

          <label className="mt-4 block text-sm font-medium opacity-80">Email</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required className="mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none transition focus:ring-2 focus:ring-[var(--accent)] dark:border-neutral-700 dark:bg-neutral-900" />

          <label className="mt-4 block text-sm font-medium opacity-80">Password</label>
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required minLength={6} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none transition focus:ring-2 focus:ring-[var(--accent)] dark:border-neutral-700 dark:bg-neutral-900" />

          {error && <div className="mt-3 rounded-md border border-red-300 bg-red-50 p-2 text-sm text-red-700 dark:border-red-800/60 dark:bg-red-950/30 dark:text-red-300">{error}</div>}

          <button disabled={loading} type="submit" className="mt-5 w-full rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60">{loading ? "Creating…" : "Create account"}</button>

          <div className="mt-4 text-center text-sm opacity-80">
            Already have an account? <Link to="/login" className="text-[var(--accent)] underline-offset-2 hover:underline">Sign in</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Register;



