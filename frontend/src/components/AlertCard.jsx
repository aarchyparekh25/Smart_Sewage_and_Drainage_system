import PropTypes from "prop-types";

function AlertCard({ title, value, alert }) {
  const isAlert = Boolean(alert);
  const displayValue = Number.isFinite(Number(value)) ? Number(value) : 0;
  return (
    <div
      className={`group relative overflow-hidden rounded-xl border p-5 shadow-sm transition-all duration-300 hover-lift ${
        isAlert
          ? "border-red-300 bg-red-50 hover:shadow-red-200 dark:border-red-800/60 dark:bg-red-950/30"
          : "border-emerald-300 bg-emerald-50 hover:shadow-emerald-200 dark:border-emerald-800/60 dark:bg-emerald-950/30"
      }`}
    >
      <div className={`pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 ${isAlert ? 'group-hover:opacity-20 bg-gradient-to-br from-red-200/60 to-transparent dark:from-red-800/20' : 'group-hover:opacity-20 bg-gradient-to-br from-emerald-200/60 to-transparent dark:from-emerald-800/20'}`} />
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium opacity-80">{title}</h3>
        <span
          className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs transition-colors ${
            isAlert
              ? "bg-red-600 text-white dark:bg-red-500"
              : "bg-[var(--accent)] text-white"
          }`}
        >
          {isAlert ? "HIGH" : "NORMAL"}
        </span>
      </div>
      <div className="mt-2 text-3xl font-semibold tracking-tight">
        {displayValue}
        <span className="ml-1 text-sm font-normal opacity-60">ppm</span>
      </div>
      {isAlert && (
        <p className="mt-2 text-sm text-red-700 dark:text-red-300">⚠ Elevated level detected. Ensure ventilation and safety procedures.</p>
      )}
    </div>
  );
}

export default AlertCard;

AlertCard.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
  alert: PropTypes.oneOfType([PropTypes.bool, PropTypes.number, PropTypes.string]),
};
