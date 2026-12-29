import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { lately } from "./worker/index.js";

// Answers /api/lately in development with the same code Cloudflare runs.
const latelyInDev = {
  name: "lately-in-dev",
  configureServer(server) {
    const env = loadEnv("development", server.config.root, "SPOTIFY_");
    server.middlewares.use("/api/lately", async (_req, res) => {
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify(await lately(env)));
    });
  },
};

// Puts the built CSS and JS inside index.html. During a deploy some servers still
// have the old version, and a page asking them for new files would come up broken.
const singleFile = {
  name: "single-file",
  apply: "build",
  enforce: "post",
  generateBundle(_options, bundle) {
    const page = bundle["index.html"];
    const take = (file, wrap) => (tag) => {
      const item = bundle[file];
      if (!item) return tag;
      delete bundle[file];
      return wrap(item);
    };
    page.source = page.source
      .replace(/<script type="module"[^>]*src="\/([^"]+)"[^>]*><\/script>/g, (tag, file) =>
        take(file, (js) => `<script type="module">${js.code.replace(/<\/script/gi, "<\\/script")}</script>`)(tag))
      .replace(/<link rel="stylesheet"[^>]*href="\/(assets\/[^"]+)"[^>]*>/g, (tag, file) =>
        take(file, (css) => `<style>${css.source}</style>`)(tag));
    const left = Object.keys(bundle).filter((file) => /\.(js|css)$/.test(file));
    if (left.length) this.error(`Not built into the page: ${left.join(", ")}`);
  },
};

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), latelyInDev, singleFile],
  base: "/",
  server: {
    proxy: {
      // Directs frontend "/api/..." requests to your local Docker backend
      "/api": {
        target: "http://localhost:8000",
        changeOrigin: true,
        secure: false,
      },
    },
    allowedHosts: [
      "unconverging-daxton-pedagogically.ngrok-free.dev",
      "localhost",
      "127.0.0.1",
    ],
  },
});
