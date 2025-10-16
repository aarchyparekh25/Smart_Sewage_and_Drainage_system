import { useRef, useState, useEffect } from "react";
import { apiFetch } from "../lib/api.js";
import Header from "./Header.jsx";
import AlertCard from "./AlertCard.jsx";

function Dashboard() {
  const [mq4, setMq4] = useState(0);
  const [mq135, setMq135] = useState(0);
  const [alerts, setAlerts] = useState({ mq4: false, mq135: false });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const inFlight = useRef(false);

  async function fetchSensorData() {
    if (inFlight.current) return; // prevent overlapping requests
    inFlight.current = true;
    try {
      setError("");
      const res = await apiFetch("/sensor");
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      const data = await res.json();
      setMq4(Number(data?.mq4 ?? 0));
      setMq135(Number(data?.mq135 ?? 0));
      setAlerts({
        mq4: Boolean(data?.alerts?.mq4),
        mq135: Boolean(data?.alerts?.mq135),
      });
    } catch (err) {
      console.error("Error fetching sensor data:", err);
      setError("Unable to fetch sensor data. Retrying...");
    } finally {
      setLoading(false);
      inFlight.current = false;
    }
  }

  useEffect(() => {
    fetchSensorData();
    const interval = setInterval(fetchSensorData, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 text-gray-900 transition-colors duration-300 dark:from-neutral-950 dark:to-neutral-900 dark:text-neutral-100">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <Header />

        {loading ? (
          <div className="mt-10 flex items-center justify-center">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-[var(--accent)] border-t-transparent" />
            <span className="ml-3 text-sm opacity-80">Loading latest readings…</span>
          </div>
        ) : (
          <>
            {error && (
              <div className="mt-6 rounded-md border border-amber-300 bg-amber-50 p-3 text-amber-800 dark:border-amber-600 dark:bg-amber-950/40 dark:text-amber-200">
                {error}
              </div>
            )}

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="rise-in [animation-delay:80ms]"><AlertCard title="MQ-4 (Methane)" value={mq4} alert={alerts.mq4} /></div>
              <div className="rise-in [animation-delay:160ms]"><AlertCard title="MQ-135 (Toxic gases, NH3, CO2)" value={mq135} alert={alerts.mq135} /></div>
            </div>

            <div className="mt-10 text-xs opacity-70">
              Updates every ~1.5s | Values shown are latest readings from the sensor endpoint
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
