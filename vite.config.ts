import { defineConfig, type Connect } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import config from "./vercel.json" with { type: "json" };
import { generateBlog } from "./scripts/blog.tsx";
import { posts, postPath } from "./src/data/blog.ts";

// Serve the same entry HTML (including project metadata) in Vite and on Vercel.
const routes = new Map(config.rewrites.map(({ source, destination }) => [source, destination]));
for (const post of posts) routes.set(postPath(post), postPath(post) + ".html");
const portfolioPages: Connect.NextHandleFunction = (req, _res, next) => {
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
      name: "portfolio-pages",
      config() { generateBlog(routes); },
      transformIndexHtml() {
        return [{
          tag: "script",
          attrs: {
            id: "linquo",
            async: true,
            src: "https://admin.linquo.app/widget.js?id=0cf23668-bd6f-455a-b667-9995ef732465",
          },
          injectTo: "body",
        }];
      },
      configureServer(server) {
        server.middlewares.use(portfolioPages);
        server.watcher.on("change", file => {
          if (file.endsWith(".md") && path.dirname(file) === path.resolve("content/blog")) {
            generateBlog(routes);
          }
        });
      },
      configurePreviewServer(server) { server.middlewares.use(portfolioPages); },
    },
  ],
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, "./src") },
  },
  build: {
    rollupOptions: {
      input: ["index.html", ...Array.from(routes.values(), entry => entry.slice(1))],
    },
  },
});
