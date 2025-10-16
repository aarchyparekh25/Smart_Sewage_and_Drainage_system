function HowItWorks() {
  const steps = [
    { step: 1, title: "Install sensors", desc: "Deploy MQ sensors in target sewage/drainage lines." },
    { step: 2, title: "Connect gateway", desc: "Stream readings to the platform securely." },
    { step: 3, title: "Monitor & alert", desc: "Dashboard updates, plus automated email notifications." },
  ];
  return (
    <section id="how" className="mx-auto mt-20 max-w-6xl px-6">
      <h2 className="text-center text-2xl font-semibold tracking-tight">How it works</h2>
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {steps.map((s, i) => (
          <div key={s.step} className="rise-in rounded-xl border bg-white/70 p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900/60" style={{ animationDelay: `${i * 80}ms` }}>
            <div className="text-sm font-semibold">Step {s.step}</div>
            <div className="mt-1 text-sm opacity-80">{s.title}</div>
            <div className="mt-1 text-sm opacity-70">{s.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HowItWorks;


