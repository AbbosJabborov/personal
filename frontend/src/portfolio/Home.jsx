import { NOW } from "./content";
import Lately from "./Lately";

const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Home({ now }) {
  return (
    <>
      <main>
        <section className="now">
          <h2>Working on</h2>
          <video src={NOW.clip} poster={NOW.image} controls muted loop playsInline autoPlay={!calm} aria-label={`${NOW.title} gameplay`} />
          <h3 className="title">{NOW.title}</h3>
          <p>{NOW.line}</p>
          <p className="links"><a href={NOW.link.to}>{NOW.link.label}</a></p>
        </section>
      </main>
      <aside>
        <Lately now={now} />
      </aside>
    </>
  );
}
