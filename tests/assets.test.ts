import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

function pngSize(path: string): { width: number; height: number } { const data = readFileSync(path); expect(data.subarray(1, 4).toString()).toBe("PNG"); return { width: data.readUInt32BE(16), height: data.readUInt32BE(20) }; }

describe("website image assets", () => {
  it("keeps the original App icon dimensions", () => { expect(pngSize("public/images/app-icon.png")).toEqual({ width: 1024, height: 1024 }); });
  it("keeps both approved App screenshots at Retina resolution", () => { expect(pngSize("public/images/live-matches.png")).toEqual({ width: 1206, height: 2622 }); expect(pngSize("public/images/ai.png")).toEqual({ width: 1206, height: 2622 }); });
  it("uses Apple's unmodified official App Store badge", () => { const badge = readFileSync("public/images/download-on-the-app-store.svg", "utf8"); expect(badge).toContain("<svg"); expect(badge).toContain("Download_on_the_App_Store_Badge"); });
});
