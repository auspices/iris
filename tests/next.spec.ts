import { test, expect } from "@playwright/test";

test("archive layout is present with JS disabled", async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  await page.goto("/");
  await expect(page.getByRole("table")).toBeVisible();
  await expect(page.locator("dl#information dd > dl dd")).toHaveText([
    "210 × 297",
    "21 × 29.7",
  ]);
  await expect(page.getByRole("searchbox", { name: "Search" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Works" })).toHaveCSS(
    "font-size",
    "14px",
  );
  const links = page.getByRole("navigation").locator("[data-grid]");
  await expect(links).toHaveCSS("display", "grid");
  await page.setViewportSize({ width: 375, height: 760 });
  await expect(links).toHaveCSS("flex-direction", "column");
  await expect(links).toHaveCSS("display", "flex");
  await page.getByRole("searchbox").fill("2024");
  const find = page.getByRole("button", { name: "Find" });
  await expect(find.locator("svg")).toBeVisible();
  await find.click();
  await expect(page.getByRole("row")).toHaveCount(2);
  await expect(page.getByRole("table")).toContainText("Proof");
  await page.close();
});

test("Radix islands hydrate within a server page", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.goto("/");
  const button = page.getByRole("button", { name: "Details" });
  await button.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(button).toBeFocused();
  await page.getByRole("combobox").click();
  await expect(page.getByRole("option", { name: "PNG" })).toHaveCSS(
    "font-size",
    "14px",
  );
  await page.getByRole("option", { name: "PNG" }).click();
  await expect(page.getByRole("combobox")).toHaveText("PNG");
  expect(errors).toEqual([]);
});

test("a client action can use the toaster around server-rendered content", async ({
  page,
}) => {
  await page.goto("/");
  const bookmark = page.getByRole("button", { name: "Bookmark", exact: true });
  await bookmark.click();
  await expect(bookmark).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(bookmark).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator(".iris-toast")).toHaveCount(0);
});
