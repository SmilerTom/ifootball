export interface SiteConfig { name: string; title: string; description: string; origin: URL; supportEmail: string; publisherName: string; appStoreUrl: URL | null; }

type Environment = Record<string, string | undefined>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function read(env: Environment, key: string): string { return env[key]?.trim() ?? ""; }

function parseUrl(value: string, key: string): URL { let url: URL; try { url = new URL(value); } catch { throw new Error(key + " must be an absolute HTTPS URL"); } if (url.protocol !== "https:") throw new Error(key + " must be an absolute HTTPS URL"); return url; }

export function sitePath(path: string, base = import.meta.env.BASE_URL): string { const segment = base.replace(/^\/+|\/+$/g, ""); return (segment ? "/" + segment : "") + (path.startsWith("/") ? path : "/" + path); }

export function createSiteConfig(env: Environment, production: boolean): SiteConfig {
  const originValue = read(env, "PUBLIC_SITE_ORIGIN"); const supportEmail = read(env, "PUBLIC_SUPPORT_EMAIL"); const publisherName = read(env, "PUBLIC_PUBLISHER_NAME"); const appStoreValue = read(env, "PUBLIC_APP_STORE_URL"); const legalApprovalId = read(env, "PUBLIC_LEGAL_APPROVAL_ID");
  if (production) { const required = [["PUBLIC_SITE_ORIGIN", originValue], ["PUBLIC_SUPPORT_EMAIL", supportEmail], ["PUBLIC_PUBLISHER_NAME", publisherName], ["PUBLIC_LEGAL_APPROVAL_ID", legalApprovalId]]; const missing = required.filter((entry) => !entry[1]).map((entry) => entry[0]); if (missing.length) throw new Error("Missing production configuration: " + missing.join(", ")); }
  if (supportEmail && !EMAIL_PATTERN.test(supportEmail)) throw new Error("PUBLIC_SUPPORT_EMAIL must be a valid email address");
  let origin: URL; try { origin = new URL(originValue || "http://localhost:4321"); } catch { throw new Error("PUBLIC_SITE_ORIGIN must be an absolute URL"); }
  if (production && origin.protocol !== "https:") throw new Error("PUBLIC_SITE_ORIGIN must use HTTPS in production");
  return { name: "i足球", title: "i足球｜实时比分与AI赛事分析", description: "关注实时比分、比赛事件、赔率趋势与AI赛事预警。", origin, supportEmail, publisherName: publisherName || "i足球", appStoreUrl: appStoreValue ? parseUrl(appStoreValue, "PUBLIC_APP_STORE_URL") : null };
}

export const siteConfig = createSiteConfig(import.meta.env as unknown as Environment, import.meta.env.PROD);
