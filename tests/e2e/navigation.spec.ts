import { expect, test } from "@playwright/test";

const NAV = [
  { label: "Home", url: "/" },
  { label: "About", url: "/about" },
  { label: "Projects", url: "/projects" },
  { label: "Contact", url: "/contact" },
];

test.describe("desktop/tablet navigation", () => {
  test("header links navigate to every route", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name === "mobile", "mobile uses the menu overlay");

    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Primary" });
    for (const item of NAV) {
      await nav.getByRole("link", { name: item.label }).first().click();
      await expect(page).toHaveURL(new RegExp(`${item.url}$`));
      await expect(page.locator("h1").first()).toBeVisible();
    }
  });

  test("logo returns home", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name === "mobile", "mobile uses the menu overlay");
    await page.goto("/projects");
    await page.getByRole("link", { name: /IMAM QOLANDANI — home/i }).click();
    await expect(page).toHaveURL(/\/$/);
  });
});

test.describe("mobile navigation", () => {
  test("hamburger opens menu, link navigates and closes it", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "mobile", "mobile project only");

    await page.goto("/");
    const toggle = page.getByRole("button", { name: /menu/i });
    await expect(toggle).toBeVisible();
    await toggle.click();

    const menu = page.getByRole("dialog", { name: "Menu" });
    await expect(menu).toBeVisible();
    await menu.getByRole("link", { name: /Projects/ }).click();
    await expect(page).toHaveURL(/\/projects$/);
    await expect(menu).toBeHidden();
  });
});
