import { readFileSync } from "node:fs";
import { test, expect, type Page } from "@playwright/test";
import * as Iris from "../src";

async function story(page: Page, id: string) {
  await page.goto("/iframe.html?viewMode=story&id=" + id);
  await expect(page.locator("#storybook-root > *").first()).toBeVisible();
}

test("keepMounted hides a disclosure without discarding edits", async ({
  page,
}) => {
  await story(page, "components-sections--disclosure-content");
  const toggle = page.getByRole("button", { name: "Edition info" });
  const field = page.getByLabel("Edition size");
  await field.fill("30");
  await toggle.click();
  await expect(field).toHaveCount(1);
  await expect(field).toBeHidden();
  await expect(page.getByRole("textbox")).toHaveCount(0);
  await toggle.click();
  await expect(field).toBeVisible();
  await expect(field).toHaveValue("30");
});

test("small inherits archive typography and responsive shared borders", async ({
  page,
}) => {
  await story(page, "iris-sizing--archive");
  const link = page.getByRole("link", { name: "Works" });
  await expect(link).toHaveCSS("font-size", "14px");
  await expect(link).toHaveCSS("padding", "4px 8px");
  await expect(page.getByRole("searchbox")).toHaveCSS("font-size", "14px");
  await expect(page.getByText("Exhibitions", { exact: true }).last()).toHaveCSS(
    "font-size",
    "16px",
  );
  const second = page.getByRole("link", { name: "Exhibitions" });
  await expect(second).toHaveCSS("margin-left", "-1px");
  await page.setViewportSize({ width: 375, height: 810 });
  await expect(second).toHaveCSS("margin-left", "0px");
  await expect(second).toHaveCSS("margin-top", "-1px");
  await expect(link).toHaveCSS("font-size", "12px");
});

test("definition lists keep native pairs aligned and nest structured rows", async ({
  page,
}) => {
  await story(page, "components-layout--definition-list");
  const flat = page.locator("dl.iris-definitions").first();
  await expect(flat.locator(":scope > dt")).toHaveText([
    "Title",
    "Medium",
    "Year",
    "Dimensions",
  ]);
  const starts = await flat
    .locator(":scope > dd")
    .evaluateAll((nodes) => nodes.map((n) => n.getBoundingClientRect().left));
  expect(new Set(starts).size).toBe(1);
  const nested = flat.locator("dd > dl");
  await expect(nested.locator("dd")).toHaveText(["21 × 29.7", "8.27 × 11.69"]);
  for (const width of [960, 320]) {
    await page.setViewportSize({ width, height: 720 });
    const outer = (await flat.boundingBox())!;
    const term = (await flat
      .getByText("Dimensions", { exact: true })
      .boundingBox())!;
    const inner = (await nested.boundingBox())!;
    expect(inner.x).toBe(term.x + term.width - 1);
    expect(inner.y).toBe(term.y - 1);
    expect(inner.x + inner.width).toBe(outer.x + outer.width);
    expect(inner.y + inner.height).toBe(outer.y + outer.height);
  }

  await story(page, "layout--nested-definitions");
  const list = page.locator('dl[aria-label="Work details"]');
  await expect(list.locator(":scope > div > dt")).toHaveText([
    "Title",
    "Artist",
    "Dimensions",
    "Proofs",
    "Actions",
  ]);
  await expect(list.locator("dd > dl dt")).toHaveText(["cm", "in"]);
  await expect(list.getByText("0", { exact: true })).toBeVisible();
  const link = list.getByRole("link", { name: "Alex Lee" });
  await expect(link).toHaveAttribute("href", "#artist");
  await link.focus();
  await page.keyboard.press("Tab");
  await expect(list.getByRole("button", { name: "Save" })).toBeFocused();

  for (const width of [960, 320]) {
    await page.setViewportSize({ width, height: 720 });
    await expect(link).toHaveCSS("font-size", width === 960 ? "14px" : "12px");
    const rows = await list.locator(":scope > div").evaluateAll((elements) =>
      elements.map((row) => {
        const [term, value] = row.children;
        const rect = value.getBoundingClientRect();
        const inner = value.firstElementChild?.getBoundingClientRect();
        return {
          overlap: term.getBoundingClientRect().right - rect.left,
          top: rect.top,
          bottom: rect.bottom,
          right: rect.right,
          flush:
            !inner ||
            (inner.left === rect.left &&
              inner.right === rect.right &&
              inner.top === rect.top &&
              inner.bottom === rect.bottom),
        };
      }),
    );
    rows.forEach((row, i) => {
      expect(row.overlap).toBe(1);
      expect(row.flush).toBe(true);
      expect(row.right).toBe(rows[0].right);
      if (i) expect(row.top).toBe(rows[i - 1].bottom - 1);
    });
  }
  await link.evaluate((a) => {
    a.textContent = "x".repeat(120);
  });
  expect(await list.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(
    true,
  );
});

test("labeled selects fit narrow rows and submit the selected value", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 640 });
  await story(page, "components-choices--select-field");
  const trigger = page.getByRole("combobox", { name: "Visibility" });
  const label = page.getByText("Visibility", { exact: true });
  await expect(trigger).toHaveAccessibleDescription("Choose a visibility.");
  await expect(trigger).toHaveAttribute("aria-invalid", "true");
  const row = await label.evaluate((el) => {
    const range = document.createRange();
    range.selectNodeContents(el);
    const parent = el.parentElement!;
    return {
      lines: range.getClientRects().length,
      width: parent.clientWidth,
      content: parent.scrollWidth,
      label: el.clientWidth,
    };
  });
  expect(row.lines).toBe(1);
  expect(row.content).toBe(row.width);
  expect(row.label).toBeLessThanOrEqual(row.width / 2);
  await label.click();
  await page.getByRole("option", { name: "Public" }).click();
  await expect(trigger).toBeFocused();
  await expect(trigger).not.toHaveAttribute("aria-invalid", "true");
  await expect(page.getByRole("alert")).toHaveCount(0);
  expect(
    await page
      .locator("#storybook-root form")
      .evaluate((form) => new FormData(form as HTMLFormElement).get("state")),
  ).toBe("public");
});

test("joined fields share a divider and leave hints full width", async ({
  page,
}) => {
  await story(page, "theme--field-widths");
  const labels = page.locator(".iris-field .iris-label");
  await expect(labels).toHaveCount(3);
  for (const width of [960, 320, 280]) {
    await page.setViewportSize({ width, height: 720 });
    const rows = await labels.evaluateAll((elements) =>
      elements.map((label) => {
        const row = label.parentElement!.getBoundingClientRect();
        const control = label.nextElementSibling!.getBoundingClientRect();
        const rect = label.getBoundingClientRect();
        const range = document.createRange();
        range.selectNodeContents(label);
        return {
          divider: control.left,
          overlap: rect.right - control.left,
          lines: range.getClientRects().length,
          rowWidth: row.width,
          rightGap: row.right - control.right,
        };
      }),
    );
    for (const row of rows) {
      expect(row.divider).toBe(rows[0].divider);
      expect(row.overlap).toBe(1);
      expect(row.lines).toBe(1);
      expect(row.rightGap).toBe(0);
    }
    const hint = await page.getByText("Visible to editors only.").boundingBox();
    expect(hint!.width).toBe(rows[0].rowWidth);
  }

  // An unbroken label must wrap within its half of the narrowest row.
  const long = await labels.first().evaluate((label) => {
    label.textContent = "AnUnusuallyLongUnbrokenLabel";
    return {
      width: label.getBoundingClientRect().width,
      row: label.parentElement!.clientWidth,
      overflow: label.scrollWidth - label.clientWidth,
    };
  });
  expect(long.width).toBe(long.row / 2);
  expect(long.overflow).toBe(0);
});

test("labeled text areas associate the hint and focus the native control", async ({
  page,
}) => {
  await story(page, "components-inputs--text-area-field");
  const notes = page.getByRole("textbox", { name: "Notes" });
  await page.getByText("Notes", { exact: true }).click();
  await expect(notes).toBeFocused();
  await expect(notes).toHaveAccessibleDescription("Visible to editors only.");
  await expect(notes).toHaveAttribute("rows", "4");
  await notes.fill("New note");
  await expect(notes).toHaveValue("New note");
});

function joinedRects(page: Page) {
  return page.locator("[data-grid] > *").evaluateAll((items) =>
    items.map((item) => {
      const { top, right, bottom, left, width } = item.getBoundingClientRect();
      return { top, right, bottom, left, width };
    }),
  );
}

test("joined form tracks share a pixel across inputs, units and nested actions", async ({
  page,
}) => {
  await story(page, "layout-joined--dimensions-form");
  const [heading, width, first, mm, height, second, units, actions] =
    await joinedRects(page);
  expect(width.left).toBe(heading.left);
  expect(width.top).toBe(heading.bottom - 1);
  expect(first.left).toBe(width.right - 1);
  expect(first.right).toBe(mm.left + 1);
  expect(mm.right).toBe(heading.right);
  expect(height.right).toBe(width.right);
  expect(second.top).toBe(first.bottom - 1);
  expect(units.left).toBe(mm.left);
  expect(actions.top).toBe(second.bottom - 1);
  expect(actions.width).toBe(heading.width);
  await page.getByText("Width", { exact: true }).click();
  await expect(page.getByLabel("Width")).toBeFocused();
  await page.getByRole("button", { name: "Rotate" }).click();
  await expect(page.getByLabel("Width")).toHaveValue("297");
});

test("a merged preview stays flush with live sliders on a narrow grid", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await story(page, "layout-joined--control-panel");
  const [preview, brightness, contrast, invert, reset] =
    await joinedRects(page);
  expect(preview.top).toBe(brightness.top);
  expect(preview.bottom).toBe(reset.bottom);
  expect(preview.width).toBe(brightness.width);
  expect(preview.right).toBe(brightness.left + 1);
  expect(contrast.top).toBe(brightness.bottom - 1);
  expect(invert.top).toBe(contrast.bottom - 1);
  expect(invert.right).toBe(reset.left + 1);
  expect(reset.right).toBe(brightness.right);
  const slider = page.getByRole("slider", { name: "Brightness" });
  await slider.press("ArrowRight");
  await expect(slider).toHaveAttribute("aria-valuenow", "101");
  await page.getByRole("button", { name: "Reset" }).click();
  await expect(slider).toHaveAttribute("aria-valuenow", "100");
});

test("responsive Joined stacks spans in source order without losing edits", async ({
  page,
}) => {
  await story(page, "layout-joined--responsive-edition");
  const [edition, title, year, buttons, caption] = await joinedRects(page);
  expect(title.width - 1).toBeCloseTo(2 * (year.width - 1), 1);
  expect(buttons.left).toBe(title.left);
  expect(buttons.right).toBe(year.right);
  expect(edition.bottom).toBe(buttons.bottom);
  expect(caption.top).toBe(edition.bottom - 1);
  await page.getByLabel("Title").fill("Field");
  await page.getByRole("button", { name: "Next" }).click();
  await page.setViewportSize({ width: 375, height: 760 });
  const rows = await joinedRects(page);
  for (const [i, row] of rows.entries()) {
    expect(row.width).toBe(rows[0].width);
    if (i) expect(row.top).toBe(rows[i - 1].bottom - 1);
  }
  await expect(page.getByText("Field, 2026 · 4/12")).toBeVisible();
});

test("Theme covers every variable in the shipped CSS", async ({
  page,
  request,
}) => {
  const css = readFileSync(
    new URL("../dist/styles.css", import.meta.url),
    "utf8",
  );
  const tokens = new Set(css.match(/--iris-[\w-]+/g));
  const { entries } = await (await request.get("/index.json")).json();
  let visible = "";
  for (const id of Object.keys(entries).filter((id) =>
    id.startsWith("theme--"),
  )) {
    await story(page, id);
    visible += await page.locator("#storybook-root").innerText();
  }
  expect(new Set(visible.match(/--iris-[\w-]+/g))).toEqual(tokens);
});

test("neutral tags follow the surface and category colors stay tied to the label", async ({
  page,
}) => {
  await story(page, "theme--tag-colors");
  const light = page.locator('[data-iris-theme="light"]');
  const dark = page.locator('[data-iris-theme="dark"]');
  await expect(light.getByText("Draft")).toHaveCSS(
    "background-color",
    "rgb(225, 225, 225)",
  );
  await expect(dark.getByText("Draft")).toHaveCSS(
    "background-color",
    "rgb(63, 63, 63)",
  );
  const field = page.getByLabel("Category");
  for (const [label, background, text] of [
    ["Drawing", "rgb(62, 203, 254)", "rgb(0, 0, 0)"],
    ["Photography", "rgb(13, 97, 125)", "rgb(255, 255, 255)"],
  ]) {
    await field.fill(label);
    for (const surface of [light, dark]) {
      await expect(surface.getByText(label)).toHaveCSS(
        "background-color",
        background,
      );
      await expect(surface.getByText(label)).toHaveCSS("color", text);
    }
  }
});

test("Theme layer changes reach both the dialog and toast", async ({
  page,
}) => {
  await story(page, "theme--overlay-layers");
  await page.getByRole("button", { name: "2000" }).click();
  await page.getByRole("button", { name: /Open dialog/ }).click();
  await expect(page.getByRole("dialog")).toHaveCSS("z-index", "2000");
  await page.getByRole("button", { name: /Show toast/ }).click();
  await expect(page.locator(".iris-toast")).toBeVisible();
  await expect(page.locator(".iris-toasts")).toHaveCSS("z-index", "2001");
});

test("all sizes style both trigger and portaled options", async ({ page }) => {
  await story(page, "iris-sizing--scale");
  for (const [size, px] of Object.entries({
    xsmall: 12,
    small: 14,
    medium: 16,
    large: 18,
  })) {
    const trigger = page.getByRole("combobox", {
      name: size + " format",
      exact: true,
    });
    await expect(trigger).toHaveCSS("font-size", px + "px");
    const text = trigger.locator("span").first();
    expect(
      await text.evaluate((el) => el.scrollWidth <= el.clientWidth),
      size,
    ).toBe(true);
    await trigger.click();
    const heights = await page
      .getByRole("option")
      .evaluateAll((items) => items.map((item) => item.clientHeight));
    expect(new Set(heights).size, size).toBe(1);
    await expect(page.getByRole("option", { name: "SVG" })).toHaveCSS(
      "font-size",
      px + "px",
    );
    await page.keyboard.press("Escape");
  }
});

test("form controls submit native values and support keyboard selection", async ({
  page,
}) => {
  await story(page, "forms--choices");
  const trigger = page.getByRole("combobox", { name: "Format" });
  await trigger.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("option", { name: "TIFF" })).toBeDisabled();
  await expect(page.getByRole("option", { name: "SVG" })).toBeFocused();
  await page.keyboard.press("End");
  await expect(page.getByRole("option", { name: "PDF" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(trigger).toHaveText("PDF");
  await page.getByRole("checkbox").click();
  await page.getByRole("switch").click();
  await page.getByRole("radio", { name: "A5" }).click();
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(page.locator("output")).toHaveText(
    '{"format":"pdf","grid":"on","invert":"on","size":"a5"}',
  );
});

test("field labels and error messages identify the input", async ({ page }) => {
  await story(page, "forms--fields");
  const email = page.getByRole("textbox", { name: "Email" });
  await page.getByText("Email", { exact: true }).click();
  await expect(email).toBeFocused();
  await expect(email).toHaveAccessibleDescription(
    "Enter a complete email address.",
  );
  await expect(email).toHaveAttribute("aria-invalid", "true");
  const field = (await email.boundingBox())!;
  const error = (await page.getByRole("alert").boundingBox())!;
  expect(error.y).toBe(field.y + field.height - 1);
  expect(error.x + error.width).toBe(field.x + field.width);
});

test("validation shares borders with the field and submit action until corrected", async ({
  page,
}) => {
  await story(page, "components-forms--form");
  const input = page.getByRole("textbox", { name: "Email" });
  const submit = page.getByRole("button", { name: "Subscribe" });
  await submit.click();
  await expect(input).toBeFocused();
  await expect(input).toHaveAccessibleDescription("Enter an email address.");
  for (const width of [1200, 320]) {
    await page.setViewportSize({ width, height: 620 });
    const field = (await input.boundingBox())!;
    const message = (await page
      .getByText("Enter an email address.")
      .boundingBox())!;
    const button = (await submit.boundingBox())!;
    expect(message.x).toBe(button.x);
    expect(message.width).toBe(button.width);
    expect(message.y).toBe(field.y + field.height - 1);
    expect(button.y).toBe(message.y + message.height - 1);
  }
  await input.fill("studio@");
  await input.press("Enter");
  await expect(input).toHaveAccessibleDescription("Use a complete address.");
  await input.fill("studio@example.com");
  await input.press("Enter");
  await expect(page.locator(".iris-validation")).toHaveCount(0);
  await expect(page.locator("output")).toHaveText(
    "Subscribed studio@example.com",
  );
});

test("dialog traps focus, closes on Escape and restores focus", async ({
  page,
}) => {
  await story(page, "iris--overview");
  const button = page.getByRole("button", { name: "Dialog" });
  await button.click();
  const field = page.getByRole("dialog").getByRole("textbox");
  const dialog = page.getByRole("dialog");
  const rows = await dialog
    .locator("h2, p, .iris-field, [data-equal]")
    .evaluateAll((elements) =>
      elements.map((element) => element.getBoundingClientRect().toJSON()),
    );
  const frame = (await dialog.boundingBox())!;
  expect(rows).toHaveLength(4);
  expect(rows[0].top).toBeCloseTo(frame.y);
  for (const [index, row] of rows.entries()) {
    expect(row.width).toBeCloseTo(frame.width);
    if (index) expect(row.top).toBeCloseTo(rows[index - 1].bottom - 1);
  }
  expect(rows[3].bottom).toBeCloseTo(frame.y + frame.height);
  await expect(field).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(page.getByRole("button", { name: "Rename" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(button).toBeFocused();
  await button.click();
  await field.fill("Study");
  await field.press("Enter");
  await expect(page.getByText("Renamed to Study")).toBeVisible();
});

test("keyboard opens nested menus and switches tabs", async ({ page }) => {
  await story(page, "iris--overview");
  await page.getByRole("tab", { name: "Drawing" }).press("ArrowRight");
  await expect(page.getByRole("tabpanel")).toHaveText(/Edition of 25/);
  await page.getByRole("button", { name: "Menu" }).press("Enter");
  await expect(page.getByRole("menuitem", { name: "Duplicate" })).toBeFocused();
  await page.keyboard.press("End");
  await expect(page.getByRole("menuitem", { name: "Rotate" })).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(
    page.getByRole("menuitem", { name: "90°", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByText("Rotated 90°")).toBeVisible();
});

test("mobile layout and dark theme include portals", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 760 });
  await story(page, "iris--overview");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    375,
  );
  await page.getByText("Dark", { exact: true }).click();
  await page.getByRole("combobox").click();
  await expect(page.getByRole("listbox")).toHaveCSS(
    "background-color",
    "rgb(0, 0, 0)",
  );
});

test("plotter sliders change the exported drawing", async ({ page }) => {
  await story(page, "iris--plotter");
  await page.getByRole("slider", { name: "Copies" }).press("ArrowRight");
  await expect(page.locator("#print ellipse")).toHaveCount(49);
  await page.getByRole("button", { name: "Export…" }).click();
  const svg = await page
    .getByRole("link", { name: "Save SVG" })
    .getAttribute("href");
  expect(decodeURIComponent(svg!).match(/<ellipse/g)).toHaveLength(49);
});

test("the catalog opens on Overview and keeps documented story links working", async ({
  request,
}) => {
  const { entries } = await (await request.get("/index.json")).json();
  const stories = Object.values<{ title: string; id: string }>(entries);
  expect(stories[0].id).toBe("iris--overview");
  const groups = stories.map(({ title }) => title.split("/")[0]);
  expect([...new Set(groups)]).toEqual([
    "Foundations",
    "Components",
    "Patterns",
    "Examples",
  ]);
  for (const file of ["README.md", "COMPONENTS.md"]) {
    for (const [, id] of readFileSync(file, "utf8").matchAll(
      /\?path=\/story\/([\w-]+)/g,
    )) {
      expect(entries[id], file + " links to " + id).toBeDefined();
    }
  }
});

test("every public component and hook has an individual example", async ({
  request,
}) => {
  const { entries } = await (await request.get("/index.json")).json();
  const stories = Object.values<{ title: string; exportName: string }>(entries)
    .filter((entry) => entry.title.startsWith("Components/"))
    .map((entry) =>
      entry.exportName === "UseToast" ? "useToast" : entry.exportName,
    );
  expect(stories.sort()).toEqual(Object.keys(Iris).sort());
});

test("the Code panel shows imports, state and usage", async ({ page }) => {
  await page.goto("/?path=/story/components-actions--button");
  await page.getByRole("tab", { name: "Code", exact: true }).click();
  const source = page.locator("pre").filter({ hasText: "@auspices/iris" });
  await expect(source).toContainText("useState(0)");
  await expect(source).toContainText("<Iris.Button");
});

test("the mobile Code drawer keeps the example when reopened", async ({
  page,
}) => {
  await page.setViewportSize({ width: 590, height: 850 });
  await page.goto("/?path=/story/components-layout--joined");
  await expect(
    page
      .frameLocator("#storybook-preview-iframe")
      .getByRole("textbox", { name: "Title" }),
  ).toBeVisible();
  for (let i = 0; i < 2; i++) {
    await page.getByRole("button", { name: "Open addon panel" }).click();
    await page.getByRole("tab", { name: "Code", exact: true }).click();
    const panel = page.getByRole("tabpanel", { name: "Code" });
    await expect(panel).toContainText("@auspices/iris");
    await expect(panel).toContainText("<Iris.Joined");
    await page.getByRole("button", { name: "Close addon panel" }).click();
  }
});

test("ScrollArea shares its stationary outline with the scrolling rows", async ({
  page,
}) => {
  await story(page, "components-layout--scroll-area");
  const area = page.locator(".iris-scroll");
  const viewport = area.locator(".iris-viewport");
  await expect(area).toHaveCSS("border-width", "1px");
  const frame = (await area.boundingBox())!;
  expect(await viewport.boundingBox()).toEqual(frame);
  const rows = area.locator(".iris-cell");
  const first = (await rows.first().boundingBox())!;
  expect(first.y).toBe(frame.y);
  expect(first.x).toBe(frame.x);
  expect(first.width).toBe(frame.width);
  await viewport.evaluate((el) => (el.scrollTop = 100));
  expect((await rows.first().boundingBox())!.y).toBeLessThan(frame.y);
  expect(await area.boundingBox()).toEqual(frame);
  await viewport.evaluate((el) => (el.scrollTop = el.scrollHeight));
  const last = (await rows.last().boundingBox())!;
  expect(last.y + last.height).toBeCloseTo(frame.y + frame.height, 0);
});

test("table actions reach the edges of header and body cells", async ({
  page,
}) => {
  await story(page, "components-layout--table-button");
  const header = page.getByRole("columnheader").first();
  const corner = { position: { x: 2, y: 2 } };
  await header.click(corner);
  await expect(header).toHaveAttribute("aria-sort", "descending");
  const first = page.getByRole("cell").first();
  const bounds = (await first.boundingBox())!;
  await first.click({
    position: { x: bounds.width - 3, y: bounds.height - 3 },
  });
  await expect(first.getByRole("button")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await page.keyboard.press("Shift+Tab");
  await expect(header.getByRole("button")).toBeFocused();
  await expect(header).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Space");
  await expect(header).toHaveAttribute("aria-sort", "ascending");
  await story(page, "components-layout--table-link");
  await page.getByRole("columnheader").first().click(corner);
  await expect(page).toHaveURL(/#editions$/);
  await page.getByRole("cell").first().click(corner);
  await expect(page).toHaveURL(/#transit$/);
});

test("edition inventory filters, sorts, totals and opens work details", async ({
  page,
}) => {
  await story(page, "examples--complex-table");
  const table = page.getByRole("table", { name: "Edition inventory" });
  const totals = table.locator("tfoot");
  await table
    .getByRole("columnheader", { name: "Year" })
    .click({ position: { x: 3, y: 3 } });
  await expect(table.locator("tbody tr").first()).toContainText("Two Orbits");
  await table
    .locator("tbody tr")
    .first()
    .locator("td")
    .nth(1)
    .click({ position: { x: 3, y: 3 } });
  await expect(page.getByRole("searchbox")).toHaveValue("Etching");
  await page.getByRole("button", { name: "Reset" }).click();
  await expect(totals.locator("td")).toHaveText(["202", "141", "61"]);
  await table.getByRole("button", { name: "Available" }).click();
  await expect(table.locator("tbody tr").first()).toContainText("Cut Corner");
  await table.getByRole("button", { name: "Available" }).click();
  await expect(table.locator("tbody tr").first()).toContainText("Transit");
  await page.getByRole("combobox").click();
  await page.getByRole("option", { name: "Sold out" }).click();
  await expect(totals.locator("td")).toHaveText(["42", "42", "0"]);
  const search = page.getByRole("searchbox");
  await search.fill("litho");
  await expect(table.locator("tbody tr")).toHaveCount(1);
  await table.getByRole("button", { name: "Small Hours" }).click();
  await expect(page.getByRole("dialog")).toContainText("180 × 240 mm");
  await page.getByRole("button", { name: "Close" }).click();
  await search.fill("absent");
  await expect(table).toContainText("No matching editions");
  await page.getByRole("button", { name: "Reset" }).click();
  await expect(table.locator("tbody tr")).toHaveCount(8);
});

test("every story renders at phone width", async ({ page, request }) => {
  test.setTimeout(90000);
  const { entries } = await (await request.get("/index.json")).json();
  const ids = Object.keys(entries);
  expect(ids).toContain("iris-sizing--scale");
  expect(ids).toContain("forms--choices");
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.setViewportSize({ width: 375, height: 760 });
  for (const id of ids) {
    await story(page, id);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      id,
    ).toBe(375);
  }
  expect(errors).toEqual([]);
});

test("sliders fill the cell, respond across the entire track and keep keyboard control", async ({
  page,
}) => {
  await story(page, "iris--overview");
  const track = page.locator(".iris-slider");
  const rect = (await track.boundingBox())!;
  await track.click({ position: { x: rect.width / 4, y: 3 } });
  const thumb = page.getByRole("slider", { name: "Opacity" });
  await expect(thumb).toHaveAttribute("aria-valuenow", "25");
  await expect(page.getByRole("progressbar")).toHaveAttribute("value", "25");
  await expect(page.locator(".iris-range")).toHaveCSS(
    "background-color",
    "rgb(0, 0, 0)",
  );
  expect((await page.locator(".iris-range").boundingBox())!.height).toBeCloseTo(
    rect.height - 2,
    0,
  );
  await expect(thumb).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await thumb.press("End");
  await expect(thumb).toHaveAttribute("aria-valuenow", "100");
  await thumb.press("Home");
  await expect(thumb).toHaveAttribute("aria-valuenow", "0");
});

test("menus match the compact rounded pane and support radio selection", async ({
  page,
}) => {
  await story(page, "composition--panels");
  await page.getByRole("button", { name: "Format" }).click();
  const menu = page.getByRole("menu");
  await expect(menu).toHaveCSS("border-radius", "4px");
  await expect(menu).toHaveCSS("font-size", "14px");
  const option = page.getByRole("menuitemradio", { name: "SVG" });
  await option.hover();
  await expect(option).toHaveCSS("background-color", "rgb(225, 225, 225)");
  await option.click();
  await expect(page.locator("output")).toContainText("SVG");
});

test("toasts queue, update, undo, dismiss and clear", async ({ page }) => {
  await story(page, "feedback--toast-queue");
  const press = (name: string) =>
    page.getByRole("button", { name, exact: true }).click();
  await press("Start upload");
  await expect(
    page.getByText("Uploading drawing…", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("status").filter({ hasText: "Notification Uploading" }),
  ).toHaveCount(1);
  await press("Finish upload");
  await expect(
    page.getByText("Upload complete", { exact: true }),
  ).toBeVisible();
  await press("Save");
  await press("Error");
  await press("Remove drawing");
  await expect(page.locator(".iris-toast")).toHaveCount(3);
  await expect(page.getByText("Drawing removed", { exact: true })).toHaveCount(
    0,
  );
  await page
    .getByRole("button", { name: "Dismiss", exact: true })
    .first()
    .click();
  await expect(
    page.getByText("Drawing removed", { exact: true }),
  ).toBeVisible();
  await press("Undo");
  await expect(page.locator("output")).toHaveText("1 drawing");
  await press("Dismiss all");
  await expect(page.locator(".iris-toast")).toHaveCount(0);
});

test("floating handles highlight on hover and while the menu is open", async ({
  page,
}) => {
  await story(page, "components-menus--menu-trigger");
  const handle = page.getByRole("button", { name: "File actions" });
  const highlight = () =>
    page
      .locator(".iris-floating-button")
      .evaluate(
        (element) => getComputedStyle(element, "::before").backgroundColor,
      );
  await expect(handle).toHaveCSS("width", "31px");
  await expect(handle).toHaveCSS("height", "21px");
  await expect(handle).toHaveCSS("border-radius", "4px");
  await handle.hover();
  expect(await highlight()).toBe("rgb(225, 225, 225)");
  await handle.click();
  await page.getByRole("menuitem", { name: "Copy" }).hover();
  expect(await highlight()).toBe("rgb(225, 225, 225)");
  await page.keyboard.press("Escape");
  await expect(handle).toBeFocused();
  expect(await highlight()).toBe("rgba(0, 0, 0, 0)");
  await page.emulateMedia({ colorScheme: "dark" });
  await handle.hover();
  await expect.poll(highlight).toBe("rgb(63, 63, 63)");
});

test.describe("touch file actions", () => {
  test.use({ hasTouch: true });

  test("floating handles are visible before tapping and open the file menu", async ({
    page,
  }) => {
    await story(page, "examples-gaea--collection-grid");
    const actions = page.locator(".iris-file-actions").first();
    const handle = actions.getByRole("button");
    await expect(actions).toHaveCSS("opacity", "1");
    await expect(handle).toHaveCSS("width", "36px");
    await expect(handle).toHaveCSS("height", "36px");
    await handle.tap();
    await expect(page.getByRole("menu")).toBeVisible();
  });
});

test("icon buttons accept Phosphor elements and built-in names", async ({
  page,
}) => {
  await story(page, "composition--icons");
  const edit = page.getByRole("button", { name: "Edit", exact: true });
  await expect(edit).toHaveCount(2);
  for (const button of await edit.all()) {
    const bounds = (await button.boundingBox())!;
    expect(bounds.height).toEqual(bounds.width);
  }
  await expect(edit.first().locator("svg")).toHaveAttribute(
    "viewBox",
    "0 0 256 256",
  );
  await edit.first().click();
  await expect(page.locator("output")).toHaveText("Edit");
  await page.getByRole("button", { name: "plus" }).click();
  await expect(page.locator("output")).toHaveText("plus");
});

test("metadata adds fields on blur, Tab and Enter without submitting the draft", async ({
  page,
}) => {
  await story(page, "forms-editing--metadata");
  const add = page.getByLabel("Add field");
  await expect(page.getByRole("button", { name: "Add row" })).toHaveCount(0);
  await add.fill("Title");
  await add.press("Tab");
  await expect(page.getByLabel("Value 3")).toBeFocused();
  await page.keyboard.type("Study");
  await expect(add).toHaveValue("");
  await add.fill("Edition");
  await add.press("Enter");
  await expect(page.getByLabel("Value 4")).toBeFocused();
  await page.keyboard.type("2");
  await expect(page.locator("output")).toContainText('"Edition": "2"');
  await add.fill("Notes");
  await page.getByLabel("New value").click();
  await expect(page.getByLabel("Value 5")).toBeFocused();
  await page.getByLabel("Key 5").clear();
  await expect(page.getByLabel("Value 5")).toHaveCount(0);
  await page.getByRole("button", { name: "Remove Medium" }).click();
  await expect(page.locator("output")).toHaveText(
    '{ "Year": "2025", "Title": "Study", "Edition": "2" }',
  );
  await expect(page.locator("form [name]")).toHaveCount(6);
});

test("metadata rejects duplicate additions and preserves duplicate edits until correction", async ({
  page,
}) => {
  await story(page, "forms-editing--metadata");
  const add = page.getByLabel("Add field");
  await add.fill("Year");
  await add.press("Tab");
  await expect(add).toHaveAttribute("aria-invalid", "true");
  await expect(page.getByLabel("Key 3")).toHaveCount(0);
  await add.fill("Date");
  await add.press("Tab");
  const key = page.getByRole("textbox", { name: "Key 3" });
  await key.fill("Year");
  await page.getByRole("textbox", { name: "Value 3" }).fill("2026");
  await expect(key).toHaveAttribute("aria-invalid", "true");
  await expect(page.locator("form:invalid")).toHaveCount(1);
  await expect(page.locator("output")).toHaveText("Keys must be unique.");
  await key.fill("Printed");
  await page.getByRole("button", { name: "Remove Medium" }).click();
  await expect(page.locator("form:valid")).toHaveCount(1);
  await expect(page.locator("output")).toHaveText(
    '{ "Year": "2025", "Printed": "2026" }',
  );
});

test("editing controls clear and refocus, reveal, accept a code and toggle multiple choices", async ({
  page,
}) => {
  await story(page, "forms-editing--fields");
  await page.getByRole("button", { name: "Clear" }).click();
  await expect(page.getByLabel("Filter")).toBeFocused();
  await expect(page.getByLabel("Filter")).toHaveValue("");
  await page.getByRole("button", { name: /show/i }).click();
  await expect(page.locator("#password")).toHaveAttribute("type", "text");
  await page
    .locator(".iris-otp .iris-input")
    .first()
    .pressSequentially("123456");
  await expect(page.locator(".iris-otp .iris-input").last()).toHaveValue("6");
  await page.getByRole("button", { name: "Formats (1)" }).click();
  await page.getByRole("menuitemcheckbox", { name: "PNG" }).click();
  await expect(
    page.getByRole("menuitemcheckbox", { name: "PNG" }),
  ).toBeChecked();
  await page.keyboard.press("Escape");
  await expect(page.locator("output")).toHaveText("svg, png");
});

test("files and controls inherit the same focus token", async ({ page }) => {
  await story(page, "theme--file-selection");
  const selected = page.getByRole("button", { name: "Photo 42.jpg" });
  const name = selected.locator(".iris-file-name");
  const preview = selected.locator(".iris-file-preview");
  await page.keyboard.press("Tab");
  await expect(selected).toBeFocused();
  await expect(name).toHaveCSS("background-color", "rgb(0, 99, 217)");
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(preview).toHaveCSS("outline-color", "rgb(0, 99, 217)");
  await page
    .locator("#storybook-root")
    .evaluate((el) => el.style.setProperty("--iris-focus", "#145bb4"));
  await expect(preview).toHaveCSS("outline-color", "rgb(20, 91, 180)");
  await expect(name).toHaveCSS("background-color", "rgb(20, 91, 180)");
  await page.keyboard.press("Tab");
  const clear = page.getByRole("button", { name: "Clear selection" });
  await expect(clear).toHaveCSS("outline-color", "rgb(20, 91, 180)");
  await expect(name).toHaveCSS("background-color", "rgb(63, 63, 63)");
  await page.emulateMedia({ colorScheme: "light" });
  await expect(clear).toHaveCSS("outline-color", "rgb(20, 91, 180)");
});

test("Finder selection follows the filename across lines and leaves metadata alone", async ({
  page,
}) => {
  await page.setViewportSize({ width: 702, height: 540 });
  await story(page, "media--files");
  const file = page.getByRole("button", { name: /Study 3/ });
  const name = file.locator(".iris-file-name");
  const preview = file.locator(".iris-file-preview");
  await expect(preview).toHaveCSS("background-color", "rgb(225, 225, 225)");
  await expect(preview).toHaveCSS("box-shadow", "none");
  await expect(name).toHaveCSS("background-color", "rgb(225, 225, 225)");
  expect(
    await name.evaluate((el) => el.getClientRects().length),
  ).toBeGreaterThan(1);
  await page.getByRole("button", { name: /Study 1/ }).click();
  await expect(name).toHaveCSS("background-color", "rgb(0, 99, 217)");
  await expect(file.locator(".iris-meta")).toHaveCSS(
    "background-color",
    "rgba(0, 0, 0, 0)",
  );
  await file.click();
  await expect(name).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
});

test("toasts use compact gray and red Eos strips", async ({ page }) => {
  await story(page, "feedback--toast-queue");
  await page.getByRole("button", { name: "Save" }).click();
  await page.getByRole("button", { name: "Error", exact: true }).click();
  const normal = page.locator(".iris-toast[data-tone=info]");
  const error = page.locator(".iris-toast[data-tone=error]");
  await expect(normal).toHaveCSS("background-color", "rgb(191, 191, 191)");
  await expect(normal).toHaveCSS("height", "24px");
  await expect(normal).toHaveCSS("border-radius", "4px");
  await expect(normal).toHaveCSS("font-size", "12px");
  await expect(error).toHaveCSS("background-color", "rgb(219, 0, 0)");
  await expect(error).toHaveCSS("color", "rgb(255, 255, 255)");
  await expect(error).toHaveCSS("border-width", "0px");
  await expect(page.locator(".iris-toasts")).toHaveCSS("gap", "4px");
});

test("blurred placeholders extend past the clipped frame until load", async ({
  page,
}) => {
  let release!: () => void;
  const pending = new Promise<void>((resolve) => (release = resolve));
  await page.route("https://picsum.photos/**", async (route) => {
    if (route.request().url().includes("/id/76/")) await pending;
    await route.fulfill({
      contentType: "image/svg+xml",
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"/>',
    });
  });
  await story(page, "media--images");
  const image = page.getByAltText("Bicycle outside a wooden shed");
  const frame = image.locator("..");
  const preview = frame.locator(".iris-preview");
  await expect(preview).toBeVisible();
  await expect(frame).toHaveCSS("overflow", "hidden");
  await expect(image).toHaveCSS("position", "relative");
  const bounds = (await frame.boundingBox())!;
  const blur = (await preview.boundingBox())!;
  expect(blur.x).toBeLessThan(bounds.x);
  expect(blur.y).toBeLessThan(bounds.y);
  expect(blur.x + blur.width).toBeGreaterThan(bounds.x + bounds.width);
  expect(blur.y + blur.height).toBeGreaterThan(bounds.y + bounds.height);
  release();
  await expect(preview).toHaveCount(0);
  expect(await image.boundingBox()).toEqual(bounds);
});

test("file buttons and links fit images inside equal square previews", async ({
  page,
}) => {
  await page.route("https://picsum.photos/**", (route) => {
    const [width, height] = route.request().url().split("/").slice(-2);
    return route.fulfill({
      contentType: "image/svg+xml",
      body: `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%"/></svg>`,
    });
  });
  await story(page, "media--file-previews");
  const previews = page.locator(".iris-file-preview");
  const images = previews.locator("img");
  await expect(images).toHaveCount(3);
  await images.evaluateAll((nodes) =>
    Promise.all(nodes.map((node) => (node as HTMLImageElement).decode())),
  );
  for (const width of [820, 375]) {
    await page.setViewportSize({ width, height: 780 });
    const boxes = await previews.evaluateAll((nodes) =>
      nodes.map((node) => node.getBoundingClientRect()),
    );
    expect(boxes).toHaveLength(4);
    for (const box of boxes) {
      expect(box.width).toBeCloseTo(boxes[0].width, 0);
      expect(box.height).toBeCloseTo(box.width, 0);
    }
    for (const img of await images.all()) {
      await expect(img).toHaveCSS("object-fit", "scale-down");
      const bounds = await img.boundingBox();
      expect(bounds!.height).toBeLessThanOrEqual(boxes[0].height);
      expect(bounds!.width).toBeLessThanOrEqual(boxes[0].width);
    }
    const placeholder = await previews
      .locator(".iris-placeholder")
      .boundingBox();
    expect(placeholder!.width).toBeGreaterThan(0);
    expect(placeholder!.width).toEqual(placeholder!.height);
  }
  await page.getByRole("link", { name: /Landscape/ }).press("Enter");
  await expect(page).toHaveURL(/#landscape$/);
});

test("file grid supports keyboard multi-selection", async ({ page }) => {
  await story(page, "media--files");
  await page.getByRole("button", { name: /Study 1/ }).press("Space");
  await expect(page.locator("output")).toHaveText("2 selected");
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("button", { name: /Study 2/ })).toBeFocused();
  await page.keyboard.press("Space");
  await expect(page.locator("output")).toHaveText("3 selected");
  await page.getByRole("button", { name: "Clear selection" }).click();
  await expect(page.locator("output")).toHaveText("0 selected");
});

test("validation and navigation primitives work with the keyboard", async ({
  page,
}) => {
  await story(page, "forms-editing--validation");
  await page.getByRole("button", { name: "Save" }).click();
  await expect(page.getByText("Enter an email address.")).toBeVisible();
  await story(page, "composition--toolbars");
  await page.getByRole("menuitem", { name: "File" }).press("ArrowDown");
  await expect(page.getByRole("menuitem", { name: "New" })).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("menuitem", { name: "Undo" })).toBeVisible();
});

test("a queued toast gets a fresh timer when promoted", async ({ page }) => {
  await story(page, "feedback--toast-queue");
  await page.clock.install();
  const press = (name: string) =>
    page.getByRole("button", { name, exact: true }).click();
  await press("Start upload");
  await press("Save");
  await press("Error");
  await press("Remove drawing");
  await page.clock.fastForward(5100);
  await expect(page.locator(".iris-toast")).toHaveCount(2);
  await expect(page.getByRole("button", { name: "Undo" })).toBeVisible();
  await page.clock.fastForward(5100);
  await expect(page.locator(".iris-toast")).toHaveCount(1);
  await expect(page.locator(".iris-toast")).toContainText("Uploading drawing");
});

test("joined field labels fit on one line at desktop and phone widths", async ({
  page,
}) => {
  await story(page, "forms-editing--validation");
  for (const width of [960, 375]) {
    await page.setViewportSize({ width, height: 640 });
    const label = page.getByText("Email", { exact: true });
    const lines = await label.evaluate((element) => {
      const range = document.createRange();
      range.selectNodeContents(element);
      return range.getClientRects().length;
    });
    expect(lines).toBe(1);
  }
});

test("switch changes sides instantly and keeps its thumb color", async ({
  page,
}) => {
  await story(page, "forms--choices");
  const control = page.getByRole("switch", { name: "Invert" });
  const thumb = control.locator("span");
  for (const colorScheme of ["dark", "light"] as const) {
    await page.emulateMedia({ colorScheme, reducedMotion: "no-preference" });
    await expect(thumb).toHaveCSS("transition-duration", "0s");
    const off = await control.evaluate(
      (el) => getComputedStyle(el).backgroundColor,
    );
    const color = await thumb.evaluate(
      (el) => getComputedStyle(el).backgroundColor,
    );
    const track = (await control.boundingBox())!;
    const start = (await thumb.boundingBox())!;
    expect(start.x - track.x).toBeCloseTo(3);
    await control.click();
    await expect(control).toBeChecked();
    await expect(control).toHaveCSS(
      "background-color",
      colorScheme === "light" ? "rgb(111, 221, 0)" : "rgb(35, 207, 0)",
    );
    await expect(thumb).toHaveCSS("background-color", color);
    const end = (await thumb.boundingBox())!;
    expect(track.x + track.width - end.x - end.width).toBeCloseTo(3);
    await control.press("Space");
    await expect(control).not.toBeChecked();
    await expect(control).toHaveCSS("background-color", off);
  }
});

test("clear stays inside the input at each size and returns focus without resizing", async ({
  page,
}) => {
  await story(page, "components-inputs--clearable-input");
  for (const [i, field] of (await page.getByRole("textbox").all()).entries()) {
    const clear = page.getByRole("button", { name: "Clear" }).first();
    const box = (await field.boundingBox())!;
    const button = (await clear.boundingBox())!;
    expect(button.width).toBe(i < 2 ? 16 : 24);
    expect(button.x + button.width).toBeLessThan(box.x + box.width);
    expect(button.y + button.height / 2).toBeCloseTo(box.y + box.height / 2, 0);
    await expect(clear).toHaveCSS("border-radius", "50%");
    await clear.click();
    await expect(field).toHaveValue("");
    await expect(field).toBeFocused();
    expect(await field.boundingBox()).toEqual(box);
  }
});

test("Gaea collections support linked paging, filtering and confirmed creation", async ({
  page,
}) => {
  await story(page, "examples-gaea--collections");
  await page.getByRole("link", { name: "Next page" }).click();
  await expect(page).toHaveURL(/#page=2&per=4/);
  await expect(page.getByText("Screenshots")).toBeVisible();
  const query = page.getByLabel("Find or create collection");
  await query.fill("New drawings");
  await query.press("Enter");
  await page.getByRole("button", { name: "Create", exact: true }).click();
  await expect(page.getByText("New drawings", { exact: true })).toBeVisible();
  await expect(query).toHaveValue("");
});

test("Gaea grid selects, opens, moves and restores files without nested controls", async ({
  page,
}) => {
  await story(page, "examples-gaea--collection-grid");
  const file = page.locator(".iris-file").filter({ hasText: "Transit.jpg" });
  await expect(file.locator("button")).toHaveCount(0);
  await file.press("Space");
  await file.press("Enter");
  await expect(page.getByRole("dialog")).toHaveAccessibleName("Transit.jpg");
  await page.keyboard.press("Escape");
  await expect(file).toHaveAttribute("aria-pressed", "true");
  const menu = page.getByRole("button", { name: "Actions for Transit.jpg" });
  await file.hover();
  await menu.click();
  await page.getByRole("menuitem", { name: "move to bottom" }).click();
  await expect(page.locator(".iris-file").last()).toHaveText(/Transit.jpg/);
  await menu.click();
  await page.getByRole("menuitem", { name: "remove" }).click();
  await expect(file).toHaveCount(0);
  await page.getByRole("button", { name: "Undo" }).click();
  await file.dblclick();
  await expect(page.getByRole("dialog")).toBeVisible();
});

test("Gaea Locus and capture work by keyboard and preserve filtered selections", async ({
  page,
}) => {
  await story(page, "examples-gaea--locus");
  await page.keyboard.press("Meta+k");
  await page.getByRole("combobox").fill("es");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(page.getByText("Sky studies", { exact: true })).toBeVisible();
  await story(page, "examples-gaea--capture");
  await page.getByRole("textbox").fill("New proof");
  await page.getByRole("button", { name: "next" }).click();
  await page.getByRole("button", { name: "add to Notes" }).click();
  await page.getByRole("textbox").fill("sky");
  await page.getByRole("button", { name: "add to Sky studies" }).click();
  await page.getByRole("button", { name: "add to (2)" }).click();
  await expect(page.getByRole("status")).toContainText("Notes, Sky studies");
});

test("Gaea add content accepts a local batch and can pick the same files again", async ({
  page,
}) => {
  await story(page, "examples-gaea--add-content");
  const files = ["proof.txt", "notes.txt"].map((name) => ({
    name,
    mimeType: "text/plain",
    buffer: Buffer.from("proof"),
  }));
  await page.locator("#storybook-root input[type=file]").setInputFiles(files);
  await expect(page.getByRole("progressbar")).toHaveCount(2);
  await page.getByRole("button", { name: "Add 2" }).click();
  await expect(page.getByText("proof.txt", { exact: true })).toBeVisible();
  await page.locator("#storybook-root input[type=file]").setInputFiles(files);
  await page.getByRole("button", { name: "Cancel" }).click();
  await expect(page.getByText("proof.txt", { exact: true })).toHaveCount(1);
});

test("Gaea editing debounces metadata, and settings require a matching confirmation", async ({
  page,
}) => {
  await story(page, "examples-gaea--content-editor");
  await page.getByLabel("Value 1").fill("Gallery");
  await expect(page.getByText("Editing…")).toBeVisible();
  await expect(page.locator(".iris-toast")).toContainText("saved");
  await story(page, "examples-gaea--collection-settings");
  await page.getByLabel("title", { exact: true }).fill("Proofs");
  await page.getByRole("button", { name: "save" }).click();
  await page.getByRole("button", { name: "delete collection" }).click();
  const confirm = page.getByRole("button", { name: "Delete", exact: true });
  await expect(confirm).toBeDisabled();
  await page.getByLabel("Confirm title").fill("Proofs");
  await confirm.click();
  await expect(page.getByText("Collection deleted")).toBeVisible();
});

test("checkbox communicates mixed and selected states in both themes", async ({
  page,
}) => {
  for (const colorScheme of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme });
    await story(page, "components-choices--checkbox");
    const all = page.getByRole("checkbox", { name: "All layers" });
    const guides = page.getByRole("checkbox", { name: "Guides" });
    const paper = page.getByRole("checkbox", { name: "Paper" });
    await expect(all).toHaveAttribute("aria-checked", "mixed");
    await expect(all.locator("svg").last()).toBeVisible();
    await expect(all.locator("svg").first()).toBeHidden();
    const empty = await guides.evaluate(
      (el) => getComputedStyle(el).backgroundColor,
    );
    await all.press("Space");
    await expect(guides).toBeChecked();
    await expect(guides).not.toHaveCSS("background-color", empty);
    await expect(guides).toHaveCSS("color", empty);
    await expect(all.locator("svg").first()).toBeVisible();
    await expect(all.locator("svg").last()).toBeHidden();
    await all.press("Space");
    await expect(guides).not.toBeChecked();
    await expect(all.locator("svg")).toHaveCount(0);
    await expect(paper).toBeDisabled();
    await expect(paper).toBeChecked();
  }
});

test("spinner uses twelve discrete steps and stops for reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await story(page, "components-feedback--spinner");
  const spinner = page.getByRole("status", { name: "Loading" });
  await expect(spinner.locator("svg path")).toHaveCount(12);
  await expect(spinner).toHaveCSS("animation-timing-function", "steps(12)");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(spinner).toHaveCSS("animation-name", "none");
  await expect(spinner).toBeVisible();
});

test("popover panels fit narrow screens and give form controls room", async ({
  page,
}) => {
  await page.setViewportSize({ width: 280, height: 480 });
  await story(page, "components-overlays--popover");
  const trigger = page.getByRole("button", { name: /Paper/ });
  await trigger.press("Enter");
  const panel = page.getByRole("dialog", { name: "Paper" });
  await expect(panel).toHaveCSS("border-radius", "4px");
  await expect(panel).toHaveCSS("border-width", "0px");
  await expect(panel).toHaveCSS("font-size", "12px");
  const width = panel.getByRole("spinbutton", { name: "Width" });
  await expect(width).toBeFocused();
  await width.fill("180");
  const box = (await panel.boundingBox())!;
  expect(box.x).toBeGreaterThanOrEqual(8);
  expect(box.x + box.width).toBeLessThanOrEqual(272);
  expect(await panel.evaluate((el) => el.scrollWidth === el.clientWidth)).toBe(
    true,
  );
  await panel.getByRole("button", { name: "Done" }).click();
  await expect(trigger).toContainText("180 × 297");
  await expect(trigger).toBeFocused();
  await story(page, "components-overlays--popover-close");
  await page.getByRole("button", { name: "Scale" }).click();
  expect(
    (await page.locator(".iris-slider").boundingBox())!.width,
  ).toBeGreaterThan(220);
  await page.getByRole("slider").press("ArrowRight");
  await expect(page.getByRole("dialog")).toContainText("51%");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});
