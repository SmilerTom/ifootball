import { expect, test } from "@playwright/test";

const pages = [{ path: "/support", heading: "技术支持" }, { path: "/privacy", heading: "隐私政策" }, { path: "/terms", heading: "服务条款" }, { path: "/account-deletion", heading: "账号删除说明" }];

for (const pageCase of pages) { test(pageCase.path + " is public and branded", async ({ page }) => { const response = await page.goto(pageCase.path); expect(response?.status()).toBe(200); await expect(page.getByRole("heading", { level: 1, name: pageCase.heading })).toBeVisible(); await expect(page.getByRole("link", { name: "i足球首页" })).toBeVisible(); }); }

test("support exposes direct contact without collecting form data", async ({ page }) => { await page.goto("/support"); await expect(page.locator("#main-content").getByRole("link", { name: "support@example.com" })).toHaveAttribute("href", "mailto:support@example.com"); await expect(page.locator("form")).toHaveCount(0); });

test("legal pages cover privacy, purchases, and account deletion", async ({ page }) => { await page.goto("/privacy"); await expect(page.getByRole("heading", { level: 2, name: "一、我们如何收集和使用信息" })).toBeVisible(); await expect(page.getByText("蚂蚁足球", { exact: false })).toHaveCount(0); await page.goto("/terms"); await expect(page.getByText("会员与内购", { exact: false })).toBeVisible(); await expect(page.getByText("服务暂停与终止", { exact: false })).toBeVisible(); await expect(page.getByText("争议处理", { exact: false })).toBeVisible(); await page.goto("/account-deletion"); await expect(page.getByText("账户 → 设置 → 注销账号")).toBeVisible(); await expect(page.getByText("提交成功后，App 会立即显示注销成功确认", { exact: false })).toBeVisible(); await expect(page.getByRole("link", { name: "管理 Apple 订阅" })).toHaveAttribute("href", "https://apps.apple.com/account/subscriptions"); });
