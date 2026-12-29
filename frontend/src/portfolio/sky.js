// The moon in the header is drawn at its real phase, and the line beside it uses
// Budapest's clock and weather.

const LUNAR_MONTH = 29.530588853;
const KNOWN_NEW_MOON = Date.UTC(2000, 0, 6, 18, 14);
const NAMES = ["new moon", "waxing crescent", "first quarter", "waxing gibbous", "full moon", "waning gibbous", "last quarter", "waning crescent"];

export function moon(date) {
  const days = (date - KNOWN_NEW_MOON) / 86400000;
  const phase = (((days / LUNAR_MONTH) % 1) + 1) % 1;
  return { phase, name: NAMES[Math.round(phase * 8) % 8] };
}

export function moonPath(phase, r) {
  const p = phase > 0.5 ? 1 - phase : phase;
  const bulge = Math.abs(Math.cos(2 * Math.PI * p)) * r;
  return `M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${bulge} ${r} 0 0 ${p > 0.25 ? 1 : 0} 0 ${-r}Z`;
}

// WMO weather codes, as Open-Meteo returns them.
export function weatherWord(code) {
  if (code === 0) return "clear";
  if (code <= 2) return "partly cloudy";
  if (code === 3) return "overcast";
  if (code <= 48) return "foggy";
  if (code <= 57) return "drizzling";
  if (code <= 67) return "raining";
  if (code <= 77) return "snowing";
  if (code <= 82) return "raining";
  if (code <= 86) return "snowing";
  return "stormy";
}
