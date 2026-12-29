import { ago, useLive } from "./useLive";

const same = (x) => x;
const lastPush = (events) => {
  const push = events.find((e) => e.type === "PushEvent");
  return push ? { name: push.repo.name.split("/")[1], at: push.created_at } : null;
};

function Track({ track, note }) {
  return (
    <li className="item">
      {track.image && <img src={track.image} alt="" width="40" height="40" />}
      <div>
        <a href={track.url}>{track.title}</a>
        <p>{track.artist}{note && `, ${note}`}</p>
      </div>
    </li>
  );
}

export default function Lately({ now }) {
  const data = useLive("/api/lately", same, 60000);
  // undefined while loading, null if Steam gave nothing.
  const steam = data === undefined ? undefined : (data?.steam ?? null);
  const music = data?.music;

  return (
    <>
      {steam !== null && (
        <section>
          <h2>Playing</h2>
          {!steam && <p className="quiet hold">Asking Steam…</p>}
          {steam?.playing && <p className="live">In {steam.playing} right now</p>}
          <ul className="items">
            {steam?.games.map((g) => (
              <li className="item" key={g.id}>
                {g.image && <img src={g.image} alt="" width="92" height="35" />}
                <div>
                  <a href={`https://store.steampowered.com/app/${g.id}`}>{g.name}</a>
                  {g.hours && <p>{g.hours} hours</p>}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {(music?.current || music?.tracks.length > 0 || (import.meta.env.DEV && data)) && (
        <section>
          <h2>Listening</h2>
          {music ? (
            <>
              {music.current && <p className="live">Playing right now</p>}
              <ul className="items">
                {music.current && <Track track={music.current} />}
                {music.tracks.slice(0, music.current ? 2 : 3).map((t) => (
                  <Track key={t.url ?? t.at} track={t} note={ago(t.at, now)} />
                ))}
              </ul>
            </>
          ) : (
            <p className="quiet">No answer from Spotify, or it isn't connected. Visitors don't see this section when that happens.</p>
          )}
        </section>
      )}
    </>
  );
}

export function Building({ now }) {
  const push = useLive("https://api.github.com/users/AbbosJabborov/events/public?per_page=50", lastPush, 600000);
  if (!push) return null;
  return (
    <section>
      <h2>Building</h2>
      <p>{push.name}</p>
      <p className="quiet">{ago(push.at, now)}</p>
    </section>
  );
}
