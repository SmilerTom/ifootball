import { defineConfig } from "astro/config";

export default defineConfig({ site: process.env.PUBLIC_SITE_ORIGIN || "http://localhost:4321", output: "static", trailingSlash: "never", build: { format: "directory" } });
