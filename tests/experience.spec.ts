import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("contactless capture separates into four inspectable images and replays", async ({
  page,
}, testInfo) => {
  await page.goto("/#contactless");
  const section = page.locator("#contactless");
  await expect(section.getByRole("heading", { level: 2 })).toHaveText(
    "One frame. Individual detail.",
  );
  await expect(
    section.getByRole("button", { name: /Inspect image/ }),
  ).toHaveCount(0);
  await page.screenshot({ path: testInfo.outputPath("contactless-frame.png") });
  await section.getByRole("button", { name: "Separate the capture" }).click();
  await expect(
    section.getByRole("button", { name: /Inspect image/ }),
  ).toHaveCount(4);
  await expect(
    section.getByRole("button", { name: "Bring back the hand" }),
  ).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(
    section.getByRole("button", { name: "Inspect image 01", exact: true }),
  ).toBeFocused();
  await section.locator(".contactless-scene").screenshot({
    path: testInfo.outputPath("contactless-separated.png"),
  });
  await section
    .getByRole("button", { name: "Inspect image 03", exact: true })
    .click();
  await expect(
    section.getByRole("button", { name: "Inspect image 03", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(section.locator(".contactless-review-note")).toContainText(
    "Individual view / 03",
  );
  await section.locator(".contactless-scene").screenshot({
    path: testInfo.outputPath("contactless-review.png"),
  });
  await section.getByRole("button", { name: "Back to all four" }).click();
  await expect(
    section.getByRole("button", { name: "Inspect image 03", exact: true }),
  ).toBeFocused();
  await section.getByRole("button", { name: "Bring back the hand" }).click();
  await expect(
    section.getByRole("button", { name: "Separate the capture" }),
  ).toBeFocused();
  await expect(
    section.getByRole("button", { name: /Inspect image/ }),
  ).toHaveCount(0);
  await expect(section.locator(".sequence-count")).toHaveText([
    "4",
    "1",
    "4",
    "1",
  ]);
  const result = await new AxeBuilder({ page })
    .include("#contactless")
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(result.violations).toEqual([]);
});

test("details instruments reveal a reference, track a lens and unfold context", async ({
  page,
}, testInfo) => {
  await page.goto("/#capabilities");
  const section = page.locator("#capabilities");
  const reference = section.getByRole("button", {
    name: "Reveal the reference",
    exact: true,
  });
  await reference.focus();
  await page.keyboard.press("Enter");
  await expect(
    section.getByRole("button", { name: "Hide the reference", exact: true }),
  ).toBeFocused();
  await expect(
    section.getByRole("button", { name: "Hide the reference", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(section.locator(".reference-view")).toHaveAttribute(
    "viewBox",
    "162 217 391 263",
  );
  const lens = section.getByRole("slider", {
    name: "Move the inspection lens",
  });
  await lens.focus();
  await page.keyboard.press("ArrowRight");
  await expect(lens).toHaveValue("51");
  await lens.fill("80");
  const lensX = await section.locator(".lens-rim").getAttribute("cx");
  expect(Number(lensX)).toBeCloseTo(235.2);
  const context = section.getByRole("button", {
    name: "Unfold the context",
    exact: true,
  });
  await context.focus();
  await page.keyboard.press("Space");
  await expect(
    section.getByRole("button", {
      name: "Bring the layers together",
      exact: true,
    }),
  ).toHaveAttribute("aria-expanded", "true");
  await expect(section.locator(".context-instrument")).toContainText(
    "Image, context and history stay connected.",
  );
  await expect(lens).toHaveValue("80");
  await section.screenshot({ path: testInfo.outputPath("details-active.png") });
  const result = await new AxeBuilder({ page })
    .include("#capabilities")
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(result.violations).toEqual([]);
  await section
    .getByRole("button", { name: "Bring the layers together", exact: true })
    .click();
  await section
    .getByRole("button", { name: "Hide the reference", exact: true })
    .click();
  await expect(reference).toHaveAttribute("aria-pressed", "false");
  await expect(context).toHaveAttribute("aria-expanded", "false");
  await section
    .getByRole("link", {
      name: /OpenLQM \+ NFIQ2: More than a sharp image/,
    })
    .click();
  await expect(page).toHaveURL(/\/spufo\/quality-assessment$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("one trace stays interactive throughout the workflow and the testimonial is restored", async ({
  page,
}, testInfo) => {
  await page.goto("/#workflow");
  const next = page.getByRole("button", { name: "Next step", exact: true });
  await page.getByRole("button", { name: "Hide capture guides" }).click();
  await expect(page.locator(".capture-guides")).toHaveCount(0);
  await page.getByRole("button", { name: "Show capture guides" }).click();
  await expect(page.locator(".capture-guides")).toBeVisible();
  await page
    .locator("#workflow")
    .screenshot({ path: testInfo.outputPath("workbench-capture.png") });
  await next.click();
  await expect(next).toBeFocused();
  const compare = page.getByRole("slider", {
    name: "Compare original and prepared image",
  });
  await compare.fill("78");
  await expect(page.locator(".compare-divider")).toHaveCSS("left", /.+px/);
  await expect(compare).toHaveValue("78");
  if (testInfo.project.name === "desktop") {
    const bounds = await page.locator(".trace-window").boundingBox();
    await page.mouse.move(
      bounds!.x + bounds!.width * 0.78,
      bounds!.y + bounds!.height * 0.5,
    );
    await page.mouse.down();
    await page.mouse.move(
      bounds!.x + bounds!.width * 0.3,
      bounds!.y + bounds!.height * 0.5,
    );
    await page.mouse.up();
    expect(Number(await compare.inputValue())).toBeCloseTo(30, 0);
    await compare.fill("78");
  }
  await page
    .locator("#workflow")
    .screenshot({ path: testInfo.outputPath("workbench-compare.png") });
  await next.click();
  const zoom = page.getByRole("slider", { name: "Detail magnification" });
  await zoom.fill("2.8");
  await expect(page.locator(".zoom-control output")).toHaveText("2.8×");
  await page
    .locator("#workflow")
    .screenshot({ path: testInfo.outputPath("workbench-inspect.png") });
  await next.click();
  await page.getByRole("checkbox", { name: "Include originals" }).uncheck();
  await expect(page.locator(".original-file")).toHaveCount(0);
  await expect(page.locator(".manifest-footer")).toContainText("02");
  await page
    .locator("#workflow")
    .screenshot({ path: testInfo.outputPath("workbench-export.png") });
  await page.getByRole("tab", { name: "02 Refine" }).click();
  await expect(compare).toHaveValue("78");
  await page
    .getByRole("button", { name: "Previous step", exact: true })
    .click();
  await expect(page.getByRole("tab", { name: "01 Capture" })).toBeFocused();
  await page.getByRole("tab", { name: "04 Export" }).click();
  await expect(
    page.getByRole("checkbox", { name: "Include originals" }),
  ).not.toBeChecked();
  for (const name of ["01 Capture", "02 Refine", "03 Assess", "04 Export"]) {
    await page.getByRole("tab", { name }).click();
    const result = await new AxeBuilder({ page })
      .include("#workflow")
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(result.violations).toEqual([]);
  }
  await expect(page.locator("#testimonial-author")).toHaveText("Dominik Hänni");
  await expect(page.locator(".testimonial-quote")).toContainText(
    "more efficiency",
  );
  await page
    .locator(".testimonial-section")
    .screenshot({ path: testInfo.outputPath("testimonial.png") });
});

test("motion responds to inspection and honors reduced-motion preferences", async ({
  page,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await expect(page.locator(".hero-line").first()).toBeVisible();
  if (testInfo.project.name === "desktop") {
    const bounds = await page.locator(".hero").boundingBox();
    await page.mouse.move(
      bounds!.width * 0.73,
      bounds!.y + bounds!.height * 0.45,
    );
    await expect
      .poll(() =>
        page
          .locator(".lens-reticle")
          .evaluate((element) => Number(getComputedStyle(element).opacity)),
      )
      .toBeGreaterThan(0.9);
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".hero-lens")).toHaveCount(0);
  await expect(page.locator(".hero-line > span").first()).toHaveCSS(
    "transform",
    "none",
  );
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath("hero.png") });
  await page.locator("#workflow").scrollIntoViewIfNeeded();
  await page.screenshot({ path: testInfo.outputPath("workflow.png") });
  await page.goto("/contact");
  await page.screenshot({ path: testInfo.outputPath("contact.png") });
});

test("hero fills tall viewports and the page has no horizontal overflow", async ({
  page,
}, testInfo) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Every trace.",
  );
  for (const height of [900, 1400]) {
    await page.setViewportSize({
      width: testInfo.project.name === "mobile" ? 390 : 1440,
      height,
    });
    const hero = await page.locator(".hero").boundingBox();
    expect(hero).not.toBeNull();
    expect(hero!.y + hero!.height).toBeGreaterThanOrEqual(height - 2);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
  }
});

test("workflow supports keyboard navigation, direct routes and repeated anchors", async ({
  page,
}) => {
  await page.goto("/#workflow");
  const firstTab = page.getByRole("tab", { name: "01 Capture" });
  await firstTab.focus();
  await firstTab.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "02 Refine" })).toBeFocused();
  await expect(page.getByRole("tabpanel")).toContainText("Bring the detail");
  await page.getByRole("tab", { name: "02 Refine" }).press("End");
  await expect(page.getByRole("tabpanel")).toContainText("Ready for");
  await page.getByRole("link", { name: "Explore evidence export" }).click();
  await expect(page).toHaveURL(/\/spufo\/export$/);
  await expect(page.getByRole("main")).toBeFocused();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "The next step.",
  );
  await page.goBack();
  await expect(page).toHaveURL(/#workflow$/);
  await page.evaluate(() => window.scrollTo(0, 0));
  const toggle = page.getByRole("button", { name: "Open navigation" });
  if (await toggle.isVisible()) await toggle.click();
  await page
    .getByRole("navigation")
    .filter({ visible: true })
    .getByRole("link", { name: "How it works", exact: true })
    .click();
  await expect
    .poll(() => page.evaluate(() => window.scrollY))
    .toBeGreaterThan(900);
});

test("all supported languages stay readable at narrow widths", async ({
  page,
}) => {
  await page.goto("/");
  for (const language of ["de", "fr", "it", "en"]) {
    await page.locator(".language-control select").selectOption(language);
    await expect(page.locator("html")).toHaveAttribute("lang", language);
    await page.setViewportSize({ width: 360, height: 850 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    await expect(page.locator("h1")).not.toBeEmpty();
    await page.reload();
    await expect(page.locator(".language-control select")).toHaveValue(
      language,
    );
  }
});

test("mobile menu closes with Escape and returns focus", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Open navigation" });
  await toggle.click();
  await expect(page.locator("#mobile-navigation")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#mobile-navigation")).toHaveCount(0);
  await expect(toggle).toBeFocused();
});

test("FAQs and primary pages have no serious accessibility violations", async ({
  page,
}) => {
  for (const path of ["/", "/contact", "/spufo/quality-assessment"]) {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(result.violations).toEqual([]);
  }
  await page.goto("/");
  await page.getByText("Which devices are supported?", { exact: true }).click();
  await expect(page.locator("details[open]")).toContainText(
    "Android implementation and device qualification are in development.",
  );
});

test("enquiry failure preserves values and a retry succeeds without sending email", async ({
  page,
}) => {
  let requests = 0;
  await page.route("https://api.web3forms.com/submit", async (route) => {
    requests++;
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ success: requests > 1 }),
    });
  });
  await page.goto("/contact");
  await page.getByLabel("Your name").fill("QA Test");
  await page.getByLabel("Work email").fill("qa@example.com");
  await page
    .getByLabel("What would you like to explore?")
    .fill("Local intercepted test.");
  await page.getByRole("button", { name: "Send your enquiry" }).click();
  await expect(page.getByRole("alert")).toContainText("could not be sent");
  await expect(page.getByLabel("Your name")).toHaveValue("QA Test");
  await page.getByRole("button", { name: "Send your enquiry" }).click();
  await expect(page.getByRole("status")).toContainText(
    "Your enquiry was received.",
  );
  expect(requests).toBe(2);
});

test("enquiry cannot be edited or submitted twice while pending", async ({
  page,
}) => {
  let complete!: () => void;
  const pending = new Promise<void>((resolve) => {
    complete = resolve;
  });
  await page.route("https://api.web3forms.com/submit", async (route) => {
    await pending;
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: '{"success":true}',
    });
  });
  await page.goto("/contact?interest=contactless");
  await page.getByLabel("Your name").fill("QA Test");
  await page.getByLabel("Work email").fill("qa@example.com");
  await page
    .getByLabel("What would you like to explore?")
    .fill("Local intercepted test.");
  await page.getByRole("button", { name: "Send your enquiry" }).click();
  await expect(page.getByLabel("Your name")).toBeDisabled();
  await expect(page.getByRole("button", { name: "Sending…" })).toBeDisabled();
  complete();
  await expect(page.getByRole("status")).toBeVisible();
});

test("retained company routes and missing pages navigate correctly", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: "About Twojo", exact: true }).click();
  await expect(page).toHaveURL(/\/twojo$/);
  await expect(page.getByRole("main")).toBeFocused();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(20);
  await page.goto("/not-a-page");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "back on track",
  );
  await page.getByRole("link", { name: "Back to SPUFO" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Every trace.",
  );
});
