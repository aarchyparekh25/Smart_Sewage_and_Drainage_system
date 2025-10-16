import { Link } from "react-router-dom";

function CTA() {
  return (
    <section className="mx-auto mt-20 max-w-6xl px-6">
      <div className="rise-in rounded-2xl border bg-gradient-to-r from-[var(--accent-soft)] to-transparent p-6 shadow-sm dark:border-neutral-800">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <div className="text-lg font-semibold">Ready to improve safety?</div>
            <div className="text-sm opacity-70">Start monitoring live gas readings today.</div>
          </div>
          <Link to="/login" className="rounded-full bg-[var(--accent)] px-5 py-2 text-sm font-medium text-white shadow-sm transition hover:shadow-md">Get started</Link>
        </div>
      </div>
    </section>
  );
}

export default CTA;


