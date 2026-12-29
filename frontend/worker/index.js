// Runs on Cloudflare next to the static site. Everything except /api/* is served
// straight from the build. Steam needs no key. Spotify needs three secrets:
// SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN.

const STEAM_ID = "clevercap";
const HIDE_GAMES = []; // names here never appear on the site, e.g. ["Balatro"]

const memory = new Map();

// Keeps the last good answer for a day, so a source being down doesn't empty the page.
async function remember(name, seconds, load) {
  const key = `https://cache.claive.uz/v1/${name}`;
  const store = globalThis.caches?.default;
  const saved = store ? await store.match(key).then((r) => r?.json()) : memory.get(key);
  if (saved && Date.now() - saved.at < seconds * 1000) return saved.data;
  try {
    const entry = { at: Date.now(), data: await load() };
    if (store) {
      await store.put(key, new Response(JSON.stringify(entry), { headers: { "Cache-Control": "max-age=86400" } }));
    } else {
      memory.set(key, entry);
    }
    return entry.data;
  } catch (error) {
    console.error(`${name}: ${error.message}`);
    return saved?.data ?? null;
  }
}

const decode = (s) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/[™®]/g, "")
    .trim();

export function parseSteam(html) {
  const find = (re, from = html) => from.match(re)?.[1];
  const count = (label) => {
    const n = find(new RegExp(`count_link_label">${label}</span>[\\s\\S]*?profile_count_link_total">\\s*([\\d,]+)`));
    return n ? Number(n.replace(/,/g, "")) : null;
  };
  const games = html
    .split('class="recent_game"')
    .slice(1)
    .map((block) => {
      const done = block.match(/(\d+) \/ (\d+) Achievements/);
      return {
        id: find(/steamcommunity\.com\/app\/(\d+)/, block),
        name: decode(find(/class="game_name"><a[^>]*>([^<]+)</, block) ?? ""),
        image: find(/class="game_capsule" src="(https:\/\/[^"]+\.steamstatic\.com\/[^"]+)"/, block),
        hours: find(/([\d.,]+) hrs on record/, block) ?? null,
        last: find(/last played on ([^<\t\n]+)/, block)?.trim() ?? null,
        achievements: done ? [Number(done[1]), Number(done[2])] : null,
      };
    })
    .filter((g) => g.id && g.name && !HIDE_GAMES.includes(g.name));
  const level = find(/friendPlayerLevelNum">(\d+)/);
  if (!level && !games.length) throw new Error("profile page not readable");
  const playing = decode(find(/class="profile_in_game_name">([^<]+)</) ?? "");
  return {
    url: `https://steamcommunity.com/id/${STEAM_ID}`,
    level: level ? Number(level) : null,
    owned: count("Games"),
    playing: playing && !HIDE_GAMES.includes(playing) ? playing : null,
    games,
  };
}

async function steam() {
  const res = await fetch(`https://steamcommunity.com/id/${STEAM_ID}/?l=english`, {
    headers: { "Accept-Language": "en" },
  });
  if (!res.ok) throw new Error(`Steam answered ${res.status}`);
  return parseSteam(await res.text());
}

const track = (item, at = null) => ({
  title: item.name,
  artist: (item.artists ?? []).map((a) => a.name).join(", "),
  image: item.album?.images?.at(-1)?.url ?? null,
  url: item.external_urls?.spotify ?? null,
  at,
});

async function spotify(env) {
  const auth = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${btoa(`${env.SPOTIFY_CLIENT_ID}:${env.SPOTIFY_CLIENT_SECRET}`)}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: env.SPOTIFY_REFRESH_TOKEN }),
  });
  if (!auth.ok) throw new Error(`Spotify sign-in answered ${auth.status}`);
  const headers = { Authorization: `Bearer ${(await auth.json()).access_token}` };
  const get = async (path) => {
    const res = await fetch(`https://api.spotify.com/v1/me/player/${path}`, { headers });
    if (res.status === 204) return null;
    if (!res.ok) throw new Error(`Spotify ${path} answered ${res.status}`);
    return res.json();
  };
  // Either half can fail on its own; only give up if both do.
  const [nowResult, recentResult] = await Promise.allSettled([get("currently-playing"), get("recently-played?limit=10")]);
  if (nowResult.status === "rejected" && recentResult.status === "rejected") throw nowResult.reason;
  const now = nowResult.value;
  const recent = recentResult.value;
  const current = now?.is_playing && now.item ? track(now.item) : null;
  const seen = new Set([current?.url]);
  const tracks = (recent?.items ?? [])
    .map((i) => track(i.track, i.played_at))
    .filter((t) => !seen.has(t.url) && seen.add(t.url))
    .slice(0, 3);
  return { current, tracks };
}

export async function lately(env) {
  const [steamData, music] = await Promise.all([
    remember("steam", 600, steam),
    env.SPOTIFY_REFRESH_TOKEN ? remember("spotify", 60, () => spotify(env)) : null,
  ]);
  return { steam: steamData, music };
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/lately") {
      return Response.json(await lately(env), { headers: { "Cache-Control": "public, max-age=60" } });
    }
    if (pathname.startsWith("/api/")) return new Response("Not found", { status: 404 });
    return env.ASSETS.fetch(request);
  },
};
