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

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), latelyInDev],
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
