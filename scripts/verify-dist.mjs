import { access, readFile } from "node:fs/promises";

const required = ["dist/index.html", "dist/support/index.html", "dist/privacy/index.html", "dist/terms/index.html", "dist/account-deletion/index.html", "dist/404.html", "dist/robots.txt", "dist/sitemap.xml", "dist/images/app-icon.png", "dist/images/live-matches.png", "dist/images/ai.png", "dist/images/download-on-the-app-store.svg"];

for (const path of required) await access(path);

const htmlPaths = required.filter((path) => path.endsWith(".html"));
const html = (await Promise.all(htmlPaths.map((path) => readFile(path, "utf8")))).join("\n");
const forbidden = ["http://localhost:4321", "客服邮箱将在正式发布前配置", "support@example.com", "i足球测试发行方"];

for (const value of forbidden) { if (html.includes(value)) throw new Error("Production artifact contains forbidden value: " + value); }

const baseSegment = (process.env.PUBLIC_BASE_PATH ?? "").replace(/^\/+|\/+$/g, "");
if (baseSegment) { const prefix = "/" + baseSegment; const publicPaths = [...html.matchAll(/(?:href|src)="(\/[^"]*)"/g)].map((match) => match[1]); const invalidPath = publicPaths.find((path) => path !== prefix && !path.startsWith(prefix + "/")); if (invalidPath) throw new Error("Production artifact contains a path outside " + prefix + ": " + invalidPath); }

console.log("Production artifact verified: " + required.length + " required files");
