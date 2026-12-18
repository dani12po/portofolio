import { expect, test } from "@playwright/test";

const ROUTES = ["/", "/about", "/projects", "/contact"];

test("every route returns 200 with portfolio title and meta description", async ({ page }) => {
  for (const route of ROUTES) {
    const response = await page.goto(route, { waitUntil: "domcontentloaded" });
    expect(response?.status(), `${route} status`).toBe(200);
    await expect(page).toHaveTitle(/IMAM QOLANDANI/);
    const description = await page.locator('meta[name="description"]').getAttribute("content");
    expect(description, `${route} meta description`).toBeTruthy();
    expect(description!.length).toBeGreaterThan(40);
  }
});

test("no legacy XNK business branding anywhere in rendered pages", async ({ page }) => {
  for (const route of ROUTES) {
    await page.goto(route, { waitUntil: "networkidle" });
    const html = await page.content();
    expect(html, `${route} must not contain XNK branding`).not.toMatch(/xnk|personal trainer|xnkbooking/i);
    expect(html, `${route} must carry IMAM QOLANDANI identity`).toContain("IMAM QOLANDANI");
  }
});

test("project detail pages render with heading and architecture", async ({ page }) => {
  const slugs = [
    "quand-script",
    "zevora",
    "koramp",
    "gemhunter",
    "singkt",
    "shelby-drop",
    "nexlink",
    "giwa-bridge",
  ];
  for (const slug of slugs) {
    const response = await page.goto(`/projects/${slug}`, { waitUntil: "domcontentloaded" });
    expect(response?.status(), `${slug} status`).toBe(200);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.getByRole("heading", { name: /built/i })).toBeVisible();
    await expect(page.getByRole("heading", { name: /actually works/i })).toBeVisible();
  }
});

test("project external links point at verified repositories", async ({ page }) => {
  await page.goto("/projects");
  const hrefs = await page
    .locator('a[href*="github.com/dani12po"]')
    .evaluateAll((els) => els.map((el) => el.getAttribute("href")));
  expect(hrefs.length).toBeGreaterThanOrEqual(4);
  for (const href of hrefs) {
    const res = await page.request.head(href!, { maxRedirects: 3 });
    expect(res.status(), href!).toBeLessThan(400);
  }
});
