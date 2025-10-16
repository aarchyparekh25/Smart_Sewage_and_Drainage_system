function Features() {
  const items = [
    { title: "Live readings", desc: "Instant MQ-4 and MQ-135 values updated every 1.5s.", icon: "📈" },
    { title: "Smart alerts", desc: "Threshold-based alerts for methane and toxic gases.", icon: "🚨" },
    { title: "Authority logins", desc: "Secure portal for authorized personnel.", icon: "🔐" },
    { title: "Email notifications", desc: "Automatic emails to responsible authorities.", icon: "✉️" },
  ];
  return (
    <section id="features" className="mx-auto mt-20 max-w-6xl px-6">
      <h2 className="text-center text-2xl font-semibold tracking-tight">Features</h2>
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((f, i) => (
          <div key={f.title} className="rise-in group rounded-xl border bg-white/70 p-5 shadow-sm transition-all hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900/60" style={{ animationDelay: `${i * 80}ms` }}>
            <div className="text-2xl">{f.icon}</div>
            <div className="mt-2 text-sm font-semibold">{f.title}</div>
            <div className="mt-1 text-sm opacity-80">{f.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;


