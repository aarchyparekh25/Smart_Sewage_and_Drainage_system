import { useTheme } from "./ui/themeprovider.jsx";

function Header() {
  const { theme, toggleTheme } = useTheme();
  return (
    <header className="rise-in rounded-xl border bg-white/70 p-4 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:border-neutral-800 dark:bg-neutral-900/60">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold tracking-tight">Sewage Gas Monitoring Dashboard</h1>
        <button
          onClick={toggleTheme}
          className="relative inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40 active:scale-[0.98] hover:shadow-md dark:border-neutral-700"
          aria-label="Toggle theme"
        >
          <span className={`transition-transform ${theme === 'dark' ? 'rotate-0 scale-100' : '-rotate-90 scale-0'} inline-block`}>🌙</span>
          <span className={`transition-transform ${theme === 'dark' ? '-rotate-90 scale-0' : 'rotate-0 scale-100'} inline-block`}>☀️</span>
          <span className="sr-only">Toggle theme</span>
        </button>
      </div>
    </header>
  );
}

export default Header;
