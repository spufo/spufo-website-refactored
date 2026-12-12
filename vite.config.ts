import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import sitemap from "vite-plugin-sitemap";
import { copyFile, mkdir } from "node:fs/promises";
import { join, resolve } from "node:path";

import { twojoPages } from "./src/components/twojo/routes";
import { siteLinks } from "./src/siteLinks";

const routes = [
  siteLinks.spufo.home,
  siteLinks.spufo.appPrivacy,
  ...twojoPages.map(({ path }) => path),
  siteLinks.spufo.privacy,
  "/datenschutz",
  siteLinks.spufo.imprint,
  "/contact",
];

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: "static-route-entrypoints",
      apply: "build",
      async closeBundle() {
        const output = resolve("dist");
        const entry = join(output, "index.html");
        await Promise.all(
          routes.map(async (route) => {
            const directory = join(output, route.slice(1));
            await mkdir(directory, { recursive: true });
            await copyFile(entry, join(directory, "index.html"));
          }),
        );
        await copyFile(entry, join(output, "404.html"));
      },
    },
    sitemap({
      hostname: "https://twojo.ch",
      dynamicRoutes: routes,
      readable: true,
      exclude: ["/404"],
    }),
  ],
  base: "/",
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": ["react", "react-dom", "react-router-dom"],
        },
      },
    },
  },
});
