function Testimonials() {
  const quotes = [
    { name: "City Operations Lead", text: "We reduced maintenance incidents by reacting to alerts in minutes." },
    { name: "Safety Officer", text: "The live dashboard and email alerts are game changers for field teams." },
  ];
  return (
    <section id="testimonials" className="mx-auto mt-20 max-w-6xl px-6">
      <h2 className="text-center text-2xl font-semibold tracking-tight">Trusted by municipalities</h2>
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {quotes.map((q, i) => (
          <figure key={q.name} className="rise-in rounded-xl border bg-white/70 p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900/60" style={{ animationDelay: `${i * 80}ms` }}>
            <blockquote className="text-sm opacity-80">“{q.text}”</blockquote>
            <figcaption className="mt-2 text-xs opacity-60">{q.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;


