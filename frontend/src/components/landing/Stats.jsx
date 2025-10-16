function Stats() {
  const stats = [
    { label: "Installations", value: "120+" },
    { label: "Alerts handled", value: "2.4k" },
    { label: "Avg. response time", value: "<3m" },
  ];
  return (
    <section className="mx-auto mt-20 max-w-6xl px-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((s, i) => (
          <div key={s.label} className="rise-in rounded-xl border bg-white/70 p-5 text-center shadow-sm dark:border-neutral-800 dark:bg-neutral-900/60" style={{ animationDelay: `${i * 80}ms` }}>
            <div className="text-2xl font-semibold">{s.value}</div>
            <div className="text-xs opacity-70">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stats;


