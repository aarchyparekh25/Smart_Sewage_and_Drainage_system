import { Link } from "react-router-dom";

function Nav() {
  return (
    <nav className="rise-in mx-auto flex max-w-6xl items-center justify-between rounded-2xl border bg-white/70 px-6 py-3 shadow-sm backdrop-blur dark:border-neutral-800 dark:bg-neutral-900/60">
      <div className="text-sm font-semibold tracking-tight">Sewage Gas Monitoring</div>
      <div className="hidden gap-6 text-sm opacity-80 sm:flex">
        <a href="#features" className="hover:opacity-100">Features</a>
        <a href="#how" className="hover:opacity-100">How it works</a>
        <a href="#testimonials" className="hover:opacity-100">Testimonials</a>
      </div>
      <div className="flex items-center gap-2">
        <Link to="/login" className="rounded-full border px-4 py-1.5 text-sm transition hover:shadow-sm dark:border-neutral-700">Log in</Link>
        <Link to="/register" className="rounded-full bg-[var(--accent)] px-4 py-1.5 text-sm font-medium text-white shadow-sm transition hover:shadow-md">Get started</Link>
      </div>
    </nav>
  );
}

export default Nav;


