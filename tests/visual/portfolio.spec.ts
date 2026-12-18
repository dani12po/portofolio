import { expect, test, type Page } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const PAGES = [
  { name: "home", url: "/", heading: /IMAM/i },
  { name: "about", url: "/about", heading: /About/i },
  { name: "projects", url: "/projects", heading: /Projects/i },
  { name: "contact", url: "/contact", heading: /Have an Idea/i },
] as const;

const shotsDir = path.join(__dirname, "..", "..", "artifacts", "visual-qa");
fs.mkdirSync(shotsDir, { recursive: true });

interface PageAudit {
  consoleErrors: string[];
  pageErrors: string[];
  failedLocalRequests: string[];
  badLocalResponses: string[];
}

function attachAudit(page: Page): PageAudit {
  const audit: PageAudit = {
    consoleErrors: [],
    pageErrors: [],
    failedLocalRequests: [],
    badLocalResponses: [],
  };
  page.on("console", (msg) => {
    if (msg.type() === "error") audit.consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => audit.pageErrors.push(err.message));
  page.on("requestfailed", (req) => {
    if (!req.url().startsWith("http://localhost:3100")) return;
    const errorText = req.failure()?.errorText ?? "";
    // Browsers routinely abort speculative media preloads (ERR_ABORTED);
    // the hero poster fallback covers playback, so this is not an app failure.
    if (req.resourceType() === "media" && errorText.includes("ERR_ABORTED")) return;
    audit.failedLocalRequests.push(`${req.method()} ${req.url()} ${errorText}`);
  });
  page.on("response", (res) => {
    if (res.url().startsWith("http://localhost:3100") && res.status() >= 400) {
      audit.badLocalResponses.push(`${res.status()} ${res.url()}`);
    }
  });
  return audit;
}

/** Scroll through the page so scroll-triggered reveals fire before capture. */
async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    const step = Math.max(300, Math.floor(window.innerHeight / 2));
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 180));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(600);
}

for (const p of PAGES) {
  test(`visual: ${p.name} renders cleanly`, async ({ page }, testInfo) => {
    const audit = attachAudit(page);

    const response = await page.goto(p.url, { waitUntil: "networkidle" });
    expect(response, "navigation response").not.toBeNull();
    expect(response!.status(), "HTTP status").toBe(200);

    await expect(page.locator("h1").first()).toBeVisible();
    await expect(page.getByRole("contentinfo")).toBeVisible();

    // No horizontal overflow at this viewport.
    const overflow = await page.evaluate(() => {
      const el = document.documentElement;
      return { scrollWidth: el.scrollWidth, innerWidth: window.innerWidth };
    });
    expect(
      overflow.scrollWidth,
      `horizontal overflow: ${overflow.scrollWidth} > ${overflow.innerWidth}`,
    ).toBeLessThanOrEqual(overflow.innerWidth + 1);

    // Scroll first so lazy images load, then require every image decoded.
    await scrollThrough(page);
    await page.waitForFunction(
      () =>
        Array.from(document.images).every((img) => img.complete && img.naturalWidth > 0),
      undefined,
      { timeout: 30_000 },
    );
    const brokenImages = await page.evaluate(() =>
      Array.from(document.images)
        .filter((img) => !(img.complete && img.naturalWidth > 0))
        .map((img) => img.currentSrc || img.src),
    );
    expect(brokenImages, "broken images").toEqual([]);

    if (p.name === "home") {
      await expect(page.locator("h1")).toBeVisible();
      if (testInfo.project.name === "mobile") {
        // Mobile gets the static poster only: no video bytes downloaded.
        await expect(page.locator("video")).toHaveCount(0);
        const posterImg = page.locator('img[src*="hero-poster"]').first();
        await expect(posterImg).toBeVisible();
      } else {
        const video = page.locator("video").first();
        await expect(video).toHaveCount(1);
        const sources = await video.locator("source").evaluateAll((els) =>
          els.map((el) => ({ src: el.getAttribute("src"), type: el.getAttribute("type") })),
        );
        expect(sources.map((s) => s.src)).toEqual(["/videos/hero.webm", "/videos/hero.mp4"]);
        const poster = await video.getAttribute("poster");
        expect(poster, "video poster fallback").toBeTruthy();
        const videoState = await video.evaluate((el: HTMLVideoElement) => ({
          muted: el.muted,
          posterOk: el.poster !== "",
        }));
        expect(videoState.muted).toBe(true);
        expect(videoState.posterOk).toBe(true);
      }
    }

    // Prove scroll reveals actually animate to visible under normal scrolling...
    const lastHeading = page.locator("h2").last();
    await lastHeading.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        lastHeading.evaluate((el) => {
          const reveal = el.parentElement?.parentElement ?? el;
          return getComputedStyle(reveal).opacity;
        }),
      )
      .toBe("1");
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(400);

    // ...then freeze the settled state so the full-page capture (which resizes
    // the viewport and re-triggers IntersectionObserver) records the true layout.
    await page.addStyleTag({
      content:
        "*,*::before,*::after{animation:none!important;transition:none!important;opacity:1!important;transform:none!important}",
    });
    await page.waitForTimeout(300);

    const shotPath = path.join(shotsDir, `${p.name}-${testInfo.project.name}.png`);
    await page.screenshot({ path: shotPath, fullPage: true });
    const stat = fs.statSync(shotPath);
    expect(stat.size, `screenshot ${shotPath} too small`).toBeGreaterThan(10_000);

    expect(audit.pageErrors, "uncaught page errors").toEqual([]);
    expect(audit.consoleErrors, "console errors").toEqual([]);
    expect(audit.failedLocalRequests, "failed local requests").toEqual([]);
    expect(audit.badLocalResponses, "4xx/5xx local responses").toEqual([]);
  });
}
