import type { APIRoute } from "astro";
import { siteConfig, sitePath } from "../config/site";

export const GET: APIRoute = () => { const sitemap = new URL(sitePath("/sitemap.xml"), siteConfig.origin); return new Response("User-agent: *\nAllow: " + sitePath("/") + "\nSitemap: " + sitemap.href + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } }); };
