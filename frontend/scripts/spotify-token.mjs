// One-time Spotify sign-in for the "listening" panel.
// 1. At https://developer.spotify.com/dashboard, add http://127.0.0.1:8888/callback
//    as a redirect URI on your app.
// 2. Put SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET in frontend/.env.local
// 3. Run: npm run spotify
// The refresh token is written to .env.local, which git ignores.
import { appendFileSync, readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { randomUUID } from "node:crypto";

const file = new URL("../.env.local", import.meta.url);
const redirect = "http://127.0.0.1:8888/callback";
let text = "";
try {
  text = readFileSync(file, "utf8");
} catch {
  // Reported just below.
}
const read = (name) => text.match(new RegExp(`^${name}=["']?([^"'\\r\\n]+)`, "m"))?.[1].trim();
const id = read("SPOTIFY_CLIENT_ID");
const secret = read("SPOTIFY_CLIENT_SECRET");
if (!id || !secret) {
  console.error("Add SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET to frontend/.env.local first.");
  process.exit(1);
}

const state = randomUUID();
const login = `https://accounts.spotify.com/authorize?${new URLSearchParams({
  client_id: id,
  response_type: "code",
  redirect_uri: redirect,
  scope: "user-read-currently-playing user-read-recently-played",
  state,
})}`;

createServer(async (req, res) => {
  const url = new URL(req.url, redirect);
  if (url.pathname !== "/callback") return res.writeHead(404).end();
  const code = url.searchParams.get("code");
  if (!code || url.searchParams.get("state") !== state) return res.writeHead(400).end("Sign-in failed. Run it again.");
  const answer = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${btoa(`${id}:${secret}`)}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ grant_type: "authorization_code", code, redirect_uri: redirect }),
  });
  const body = await answer.json();
  if (!body.refresh_token) {
    res.end("Spotify refused. See the terminal.");
    console.error(`Spotify refused: ${body.error_description ?? answer.status}`);
    process.exit(1);
  }
  const line = `SPOTIFY_REFRESH_TOKEN=${body.refresh_token}`;
  if (/^SPOTIFY_REFRESH_TOKEN=.*$/m.test(text)) {
    writeFileSync(file, text.replace(/^SPOTIFY_REFRESH_TOKEN=.*$/m, () => line));
  } else {
    appendFileSync(file, `${text && !text.endsWith("\n") ? "\n" : ""}${line}\n`);
  }
  res.end("Connected. You can close this tab.");
  console.log("Saved to frontend/.env.local. Restart the dev server to see it.");
  process.exit(0);
}).listen(8888, "127.0.0.1", () => console.log(`Open this and approve:\n\n${login}\n`));
