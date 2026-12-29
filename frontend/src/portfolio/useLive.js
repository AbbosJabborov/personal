import { useEffect, useState } from "react";

// undefined while loading, null if the source could not be reached.
export function useLive(url, pick, everyMs) {
  const [data, setData] = useState();
  useEffect(() => {
    let alive = true;
    const load = async () => {
      if (document.hidden) return;
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(res.status);
        const next = pick(await res.json());
        if (alive) setData(next);
      } catch {
        // Keep the last good answer if there is one.
        if (alive) setData((old) => old ?? null);
      }
    };
    load();
    const timer = setInterval(load, everyMs);
    document.addEventListener("visibilitychange", load);
    return () => {
      alive = false;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", load);
    };
  }, [url, pick, everyMs]);
  return data;
}

export function useNow() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(timer);
  }, []);
  return now;
}

export function ago(iso, now) {
  const minutes = Math.max(0, Math.round((now - new Date(iso)) / 60000));
  if (minutes < 2) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return hours === 1 ? "an hour ago" : `${hours} hours ago`;
  const days = Math.round(hours / 24);
  if (days < 31) return days === 1 ? "yesterday" : `${days} days ago`;
  return new Date(iso).toLocaleDateString("en-GB", { month: "short", year: "numeric" });
}
