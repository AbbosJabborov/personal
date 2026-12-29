import { useEffect } from "react";
import { BrowserRouter, NavLink, Route, Routes, useLocation } from "react-router-dom";
import About from "./About";
import Home from "./Home";
import { moon, moonPath } from "./sky";
import { useNow } from "./useLive";
import Veil from "./Veil";
import "./portfolio.css";

function Moon({ now }) {
  const { phase, name } = moon(now);
  return (
    <svg className="moon" viewBox="-24 -24 48 48" width="48" height="48" role="img" aria-label={`Tonight's moon: ${name}`}>
      <title>{name}</title>
      <circle r="20" className="moon-dark" />
      <path d={moonPath(phase, 20)} className="moon-lit" transform={phase > 0.5 ? "scale(-1 1)" : undefined} />
    </svg>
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
    <>
      <div className="page">
        <header>
          <div>
            <h1>Abbos Jabborov</h1>
            <nav aria-label="Pages">
              <NavLink to="/" end>Home</NavLink>
              <NavLink to="/about">About me</NavLink>
            </nav>
          </div>
          <Moon now={now} />
        </header>
        <Routes>
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Home now={now} />} />
        </Routes>
      </div>
      <Veil />
    </>
  );
}

export default function Portfolio() {
  return (
    <BrowserRouter>
      <Site />
    </BrowserRouter>
  );
}
