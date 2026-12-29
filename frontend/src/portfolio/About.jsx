import { useState } from "react";
import { AWARDS, GAMES, JOBS, LINKS, TOOLS } from "./content";

function Email() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${LINKS.email}`;
    }
  };
  return (
    <span className="email">
      <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
      <button type="button" onClick={copy} aria-live="polite">{copied ? "Copied" : "Copy"}</button>
    </span>
  );
}

function Game({ game, open, onToggle }) {
  const panel = `${game.id}-details`;
  return (
    <li className={open ? "game open" : "game"}>
      <h3>
        <button type="button" aria-expanded={open} aria-controls={panel} onClick={onToggle}>
          {game.thumb && !open && <img src={game.thumb} alt="" width="96" height="54" />}
          <span className="names">
            <span className="title">{game.title}</span>
            <span className="kind">{game.kind}</span>
          </span>
          <svg className="chevron" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2 4l4 4 4-4" /></svg>
        </button>
      </h3>
      {open && (
        <div className={game.image ? "details pictured" : "details"} id={panel}>
          {game.clip ? (
            <video src={game.clip} poster={game.image} controls muted loop playsInline aria-label={`${game.title} gameplay`} />
          ) : (
            game.image && <img className="still" src={game.image} alt={`${game.title} artwork`} />
          )}
          <div>
            <ul>{game.built.map((b) => <li key={b}>{b}</li>)}</ul>
            <p className="links"><a href={game.link.to}>{game.link.label}</a></p>
          </div>
        </div>
      )}
    </li>
  );
}

export default function About() {
  const [open, setOpen] = useState(null);
  return (
    <>
      <div className="intro">
        <p>Gameplay engineer in Budapest. Looking for a studio role, remote in Europe or hybrid here.</p>
        <div className="contact">
          <a className="cv" href={LINKS.cv}>CV</a>
          <Email />
          <a href={LINKS.linkedin}>LinkedIn</a>
          <a href={LINKS.github}>GitHub</a>
          <a href={LINKS.itch}>itch.io</a>
        </div>
      </div>
      <main>
        <section>
          <h2>Games</h2>
          <ul>
            {GAMES.map((g) => (
              <Game key={g.id} game={g} open={open === g.id} onToggle={() => setOpen(open === g.id ? null : g.id)} />
            ))}
          </ul>
        </section>
      </main>
      <aside>
        <section>
          <h2>Work</h2>
          <dl>{JOBS.map(([place, role, when]) => <div key={place}><dt>{place}</dt><dd>{role}</dd><dd>{when}</dd></div>)}</dl>
        </section>
        <section>
          <h2>Awards</h2>
          <dl>{AWARDS.map(([what, where]) => <div key={where}><dt>{what}</dt><dd>{where}</dd></div>)}</dl>
        </section>
        <section>
          <h2>Tools</h2>
          <ul className="quiet">{TOOLS.map((t) => <li key={t}>{t}</li>)}</ul>
        </section>
      </aside>
    </>
  );
}
