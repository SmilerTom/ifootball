import type { APIRoute } from "astro";
import { siteConfig, sitePath } from "../config/site";

const routes = ["/", "/support", "/privacy", "/terms", "/account-deletion"];

export const GET: APIRoute = () => { const entries = routes.map((route) => "  <url><loc>" + new URL(sitePath(route), siteConfig.origin).href + "</loc></url>").join("\n"); const xml = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n" + "<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n" + entries + "\n</urlset>\n"; return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } }); };
