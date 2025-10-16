import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="mx-auto mt-14 max-w-6xl px-6 text-center">
      <h1 className="rise-in text-4xl font-semibold tracking-tight sm:text-5xl">Safer Sewage & Drainage with Real‑time Gas Monitoring</h1>
      <p className="fade-in mx-auto mt-4 max-w-2xl text-base opacity-80">Detect methane and toxic gases early, alert responsible authorities instantly, and keep workers and citizens safe.</p>
      <div className="fade-in mt-8 flex items-center justify-center gap-3">
        <Link to="/login" className="rounded-full bg-[var(--accent)] px-5 py-2 text-sm font-medium text-white shadow-sm transition hover:shadow-md">Start monitoring</Link>
        <a href="#features" className="rounded-full border px-5 py-2 text-sm font-medium transition hover:shadow-sm dark:border-neutral-700">See features</a>
      </div>
    </section>
  );
}

export default Hero;


