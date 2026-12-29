import Clip from "./Clip";
import { NOW } from "./content";
import Lately, { Building } from "./Lately";
import Social from "./Social";

export default function Home({ now }) {
  return (
    <>
      <main>
        <section>
          <h2>Working on</h2>
          <div className="now">
            <Clip src={NOW.clip} poster={NOW.image} title={NOW.title} />
            <div>
              <h3 className="title">{NOW.title}</h3>
              <p className="quiet">{NOW.line}</p>
            </div>
          </div>
        </section>
        <div className="pair">
          <section>
            <h2>Social</h2>
            <Social />
          </section>
          <Building now={now} />
        </div>
      </main>
      <aside>
        <Lately now={now} />
      </aside>
    </>
  );
}
