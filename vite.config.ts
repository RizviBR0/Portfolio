import { defineConfig, type Connect } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import config from "./vercel.json" with { type: "json" };

// Serve the same entry HTML (including project metadata) in Vite and on Vercel.
const routes = new Map(config.rewrites.map(({ source, destination }) => [source, destination]));
const projectPages: Connect.NextHandleFunction = (req, _res, next) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  const entry = routes.get(url.pathname.replace(/\/$/, ""));
  if (entry) req.url = entry + url.search;
  next();
};

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "portfolio-project-pages",
      configureServer(server) { server.middlewares.use(projectPages); },
      configurePreviewServer(server) { server.middlewares.use(projectPages); },
    },
  ],
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, "./src") },
  },
  build: {
    rollupOptions: {
      input: ["index.html", ...config.rewrites.map(({ destination }) => destination.slice(1))],
    },
  },
});
