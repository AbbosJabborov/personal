import { useEffect } from "react";
import { BrowserRouter, NavLink, Route, Routes, useLocation } from "react-router-dom";
import About from "./About";
import Home from "./Home";
import { moon, moonPath, weatherWord } from "./sky";
import { useLive, useNow } from "./useLive";
import "./portfolio.css";

const WEATHER =
  "https://api.open-meteo.com/v1/forecast?latitude=47.4979&longitude=19.0402&current=temperature_2m,weather_code";
const current = (d) => d.current;

function Sky({ now }) {
  const weather = useLive(WEATHER, current, 900000);
  const { phase, name } = moon(now);
  const time = now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Budapest" });
  return (
    <div className="sky">
      <svg viewBox="-24 -24 48 48" width="48" height="48" role="img" aria-label={`Tonight's moon: ${name}`}>
        <title>{name}</title>
        <circle r="20" className="moon-dark" />
        <path d={moonPath(phase, 20)} className="moon-lit" transform={phase > 0.5 ? "scale(-1 1)" : undefined} />
      </svg>
      <p>
        {time} in Budapest
        {weather && <span>{Math.round(weather.temperature_2m)}° and {weatherWord(weather.weather_code)}</span>}
      </p>
    </div>
  );
}

function Site() {
  const now = useNow();
  const { pathname } = useLocation();
  const about = pathname.startsWith("/about");
  useEffect(() => {
    document.title = about ? "About me, Abbos Jabborov" : "Abbos Jabborov, gameplay engineer";
    window.scrollTo(0, 0);
  }, [about]);

  return (
    <div className="page">
      <header>
        <div>
          <h1>Abbos Jabborov</h1>
          <nav aria-label="Pages">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/about">About me</NavLink>
          </nav>
        </div>
        <Sky now={now} />
      </header>
      <Routes>
        <Route path="/about" element={<About />} />
        <Route path="*" element={<Home now={now} />} />
      </Routes>
    </div>
  );
}

export default function Portfolio() {
  return (
    <BrowserRouter>
      <Site />
    </BrowserRouter>
  );
}
