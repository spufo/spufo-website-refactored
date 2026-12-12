import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

async function navigate(page: Page, label: string) {
  const toggle = page.getByRole("button", { name: "Open navigation" });
  if (await toggle.isVisible()) await toggle.click();
  await page
    .getByRole("navigation")
    .getByRole("link", { name: label, exact: true })
    .click();
}

test("the gallery supports buttons, arrow keys and horizontal swipes", async ({
  page,
}) => {
  await page.goto("/");
  const gallery = page.getByRole("figure", { name: "Trace gallery" });
  const next = gallery.getByRole("button", { name: "Next trace" });
  const prev = gallery.getByRole("button", { name: "Previous trace" });
  await expect(gallery).toContainText("Fingerprint");
  await next.click();
  await expect(gallery).toContainText("Shoeprint");
  await expect(next).toBeFocused();
  await next.press("ArrowRight");
  await expect(gallery).toContainText("Palm print");
  await next.click();
  await expect(gallery).toContainText("Fingerprint");
  await prev.click();
  await expect(gallery).toContainText("Palm print");
  await prev.press("ArrowLeft");
  await expect(gallery).toContainText("Shoeprint");

  const stage = gallery.locator(".trace-stage");
  await stage.scrollIntoViewIfNeeded();
  const bounds = await stage.boundingBox();
  if (!bounds) throw new Error("Gallery image is not visible");
  const y = bounds.y + bounds.height / 2;
  await page.mouse.move(bounds.x + bounds.width * 0.75, y);
  await page.mouse.down();
  await page.mouse.move(bounds.x + bounds.width * 0.25, y);
  await page.mouse.up();
  await expect(gallery).toContainText("Palm print");
  await expect(gallery.locator(".is-current")).toHaveAttribute(
    "src",
    /palm\.webp$/,
  );
  await expect
    .poll(() =>
      gallery
        .locator("img")
        .evaluateAll((images) =>
          images.every((image) => (image as HTMLImageElement).naturalWidth > 0),
        ),
    )
    .toBe(true);
});

test.describe("touch gestures", () => {
  test.use({ hasTouch: true });

  test("the first tap after a swipe selects a detail and vertical drags still scroll", async ({
    page,
  }) => {
    await page.goto("/");
    const stage = page.locator(".trace-stage");
    await page.evaluate(() => document.fonts.ready);
    await stage.evaluate((element) =>
      element.scrollIntoView({ block: "center", behavior: "instant" }),
    );
    const bounds = await stage.boundingBox();
    if (!bounds) throw new Error("Gallery image is not visible");

    // Playwright's touchscreen API provides taps. Use Chromium's touch input
    // for a continuous swipe, including the browser's native fling behavior.
    const session = await page.context().newCDPSession(page);
    const swipe = async (
      fromX: number,
      fromY: number,
      toX: number,
      toY: number,
    ) => {
      const steps = 8;
      for (let step = 0; step <= steps; step++) {
        const x =
          bounds.x + bounds.width * (fromX + ((toX - fromX) * step) / steps);
        const y =
          bounds.y + bounds.height * (fromY + ((toY - fromY) * step) / steps);
        await session.send("Input.dispatchTouchEvent", {
          type: step === 0 ? "touchStart" : "touchMove",
          touchPoints: [{ x, y }],
        });
      }
      await session.send("Input.dispatchTouchEvent", {
        type: "touchEnd",
        touchPoints: [],
      });
    };

    await swipe(0.85, 0.5, 0.15, 0.5);
    const detail = stage.getByRole("button", {
      name: "Enlarge the upper area · Shoeprint",
    });
    await detail.tap();
    await expect(detail).toHaveAttribute("aria-pressed", "true");
    const top = await page.evaluate(() => window.scrollY);
    await swipe(0.8, 0.8, 0.8, 0.25);
    await expect
      .poll(() => page.evaluate(() => window.scrollY))
      .toBeGreaterThan(top);
    await expect(detail).toHaveAttribute("aria-pressed", "true");
  });
});

test("the 3× lens enlarges the chosen area of each trace", async ({ page }) => {
  await page.goto("/");
  const gallery = page.getByRole("figure", { name: "Trace gallery" });
  for (const trace of ["Fingerprint", "Shoeprint", "Palm print"]) {
    const details = gallery.getByRole("button", { name: /Enlarge the/ });
    await expect(details).toHaveCount(3);
    await expect(details.first()).toHaveAttribute("aria-pressed", "true");
    await expect(details.first()).toHaveAccessibleName(new RegExp(trace));
    for (const index of [0, 1, 2]) {
      const button = details.nth(index);
      if (index === 1) await button.click();
      if (index === 2) await button.press("Space");
      await expect(button).toHaveAttribute("aria-pressed", "true");
      await expect(gallery.locator('[aria-pressed="true"]')).toHaveCount(1);

      // Project the selected point into the enlarged image in screen pixels.
      const result = await gallery.evaluate((figure) => {
        const original = figure.querySelector(".trace-image.is-current")!;
        const detail = figure.querySelector(".loupe-detail")!;
        const from = original.getBoundingClientRect();
        const to = detail.getBoundingClientRect();
        const center = (selector: string) => {
          const rect = figure.querySelector(selector)!.getBoundingClientRect();
          return {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2,
          };
        };
        const point = center('[aria-pressed="true"]');
        const lens = center(".loupe-glass");
        const zoom = to.width / from.width;
        const error = Math.hypot(
          to.left + (point.x - from.left) * zoom - lens.x,
          to.top + (point.y - from.top) * zoom - lens.y,
        );
        return {
          sameImage:
            original.getAttribute("src") === detail.getAttribute("href"),
          zoom,
          error,
        };
      });
      expect(result.sameImage).toBe(true);
      expect(result.zoom).toBeCloseTo(3);
      expect(result.error).toBeLessThan(1);
    }
    await gallery.getByRole("button", { name: "Next trace" }).click();
  }
});

test("the gallery stays still on hover and respects motion preferences", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const detail = page.locator(".loupe-detail");
  const initial = await detail.getAttribute("transform");
  await page.locator(".trace-stage").hover({ position: { x: 20, y: 20 } });
  await expect(detail).toHaveAttribute("transform", initial!);
  await expect(page.locator(".scan-track, .scan")).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(detail).toHaveCSS("transition-duration", "0s");
  await page.getByRole("button", { name: "Next trace" }).click();
  await expect(page.locator(".is-current")).toHaveCSS(
    "transition-duration",
    "0s",
  );
});

test("the scene keeps the three benefits visible and links each marker to a case note", async ({
  page,
}) => {
  await page.goto("/#field");
  const scene = page.getByRole("figure", { name: "Example case" });
  await expect(page.locator("#field .feature-list h3")).toHaveText([
    "Check fingerprint quality",
    "Record a shoeprint to scale",
    "Keep the original photo",
  ]);
  await expect(page.locator("#field")).toContainText("quality score");
  await expect(scene.getByRole("slider")).toHaveCount(0);
  await expect(
    scene.getByRole("button", { name: "01 · Fingerprint" }),
  ).toHaveAttribute("aria-pressed", "true");
  const caption = scene.locator(".scene-note:visible");
  await page.evaluate(() => document.fonts.ready);
  const initialHeight = await scene.evaluate((element) => element.offsetHeight);
  await expect(caption).toContainText("beside the latch");
  const score = scene.getByRole("meter", { name: "Quality score" });
  await expect(score).toBeVisible();
  await expect(score).toHaveAttribute("aria-valuenow", "84");
  await expect(score).toHaveAttribute("aria-valuemax", "100");
  await expect(score).toContainText("84 / 100");
  await scene.getByRole("button", { name: "02 · Shoeprint" }).click();
  await expect(caption).toContainText("just inside the door");
  await expect(scene.getByRole("meter")).toHaveCount(0);
  await expect(caption.locator("img")).toHaveAttribute(
    "src",
    /footprint\.webp$/,
  );
  const palm = scene.getByRole("button", { name: "03 · Palm print" });
  await palm.press("Space");
  await expect(palm).toHaveAttribute("aria-pressed", "true");
  await expect(scene.getByRole("button", { pressed: true })).toHaveCount(1);
  await expect(caption).toContainText("On the desk");
  await expect(scene.getByRole("meter")).toHaveCount(0);
  expect(await scene.evaluate((element) => element.offsetHeight)).toBe(
    initialHeight,
  );
  await expect(caption.locator("img")).toHaveAttribute("src", /palm\.webp$/);
  await scene.getByRole("button", { name: "01 · Fingerprint" }).click();
  await expect(score).toBeVisible();
  expect(await scene.evaluate((element) => element.offsetHeight)).toBe(
    initialHeight,
  );
  await expect
    .poll(() =>
      scene
        .locator(".scene-map img")
        .evaluate((image: HTMLImageElement) => image.naturalWidth),
    )
    .toBeGreaterThan(0);
});

test.describe("direct links with delayed fonts", () => {
  test.use({ locale: "de-CH" });

  test("the comparison stays below the header when the German heading reflows", async ({
    page,
    isMobile,
  }) => {
    if (!isMobile) await page.setViewportSize({ width: 1280, height: 836 });
    let release!: () => void;
    const pending = new Promise<void>((resolve) => {
      release = resolve;
    });
    await page.route("**/assets/fonts/*.ttf", async (route) => {
      await pending;
      await route.continue();
    });

    const section = page.locator("#comparison");
    const headerGap = () =>
      section.evaluate((element) => {
        const header = document.querySelector("header")!;
        return Math.abs(
          element.getBoundingClientRect().top -
            header.getBoundingClientRect().bottom,
        );
      });
    try {
      await page.goto("/#comparison", { waitUntil: "domcontentloaded" });
      await expect(section).toBeFocused();
      await expect.poll(headerGap).toBeLessThan(1);
    } finally {
      release();
    }
    await page.evaluate(() => document.fonts.ready);
    await expect.poll(headerGap).toBeLessThan(1);
    expect(
      await page.evaluate(() => document.documentElement.style.overflowAnchor),
    ).toBe("");
    await expect(section.getByRole("slider")).toHaveAccessibleDescription(
      /Bildbeispiel.*Werkzeuge zur Bildbearbeitung.*Tonwerte.*Kontrast/,
    );
  });
});

test("one divider reveals dark ridges aligned with the light ridges in the example", async ({
  page,
}) => {
  await page.goto("/#comparison");
  const section = page.locator("#comparison");
  await expect(section).toBeFocused();
  const slider = page.getByRole("slider");
  await expect(slider).toHaveCount(1);
  await expect(slider).toHaveAccessibleName("Bring out the ridge detail.");
  await expect(slider).toHaveAccessibleDescription(
    /Example image.*image editing tools.*tone inversion.*contrast/,
  );
  const before = section.locator(".original-print");
  const after = section.locator(".adjusted-print");
  for (const view of [before, after]) {
    await expect(view).toHaveAttribute(
      "src",
      "/assets/experience/fingerprint.webp",
    );
    await view.evaluate((image: HTMLImageElement) => image.decode());
  }
  await expect(before).toHaveCSS("filter", /invert\(1\)/);
  await expect(after).toHaveCSS("filter", /contrast\(/);
  await expect(after).not.toHaveCSS("filter", /invert/);
  expect(await before.boundingBox()).toEqual(await after.boundingBox());

  await slider.press("Home");
  await expect(slider).toHaveAttribute(
    "aria-valuetext",
    "Before 0%, After 100%",
  );
  await slider.press("End");
  await expect(slider).toHaveAttribute(
    "aria-valuetext",
    "Before 100%, After 0%",
  );
  await slider.press("ArrowLeft");
  await expect(slider).toHaveValue("99");

  await slider.scrollIntoViewIfNeeded();
  const bounds = await slider.boundingBox();
  if (!bounds) throw new Error("Comparison slider is not visible");
  const y = bounds.y + bounds.height / 2;
  await page.mouse.move(bounds.x + bounds.width * 0.99, y);
  await page.mouse.down();
  await page.mouse.move(bounds.x + bounds.width * 0.3, y, { steps: 5 });
  await page.mouse.up();
  await expect(slider).toHaveValue("30");
  await expect(after).toHaveCSS("clip-path", /30%/);
  expect(await before.boundingBox()).toEqual(await after.boundingBox());
});

test("the language menu supports keyboard navigation, focus return and outside dismissal", async ({
  page,
}) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Language · English" });
  const menu = page.getByRole("menu");
  const option = (name: string) => menu.getByRole("menuitemradio", { name });
  await trigger.press("Enter");
  await expect(option("English")).toBeFocused();
  await expect(option("English")).toHaveAttribute("aria-checked", "true");
  await page.keyboard.press("ArrowUp");
  await expect(option("Italiano")).toBeFocused();
  await page.keyboard.press("Home");
  await page.keyboard.press("ArrowDown");
  await expect(option("Deutsch")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await trigger.click();
  await page.locator("h1").click({ position: { x: 4, y: 4 } });
  await expect(menu).toHaveCount(0);
  await trigger.press("ArrowDown");
  await page.keyboard.press("Tab");
  await expect(menu).toHaveCount(0);
  await expect(trigger).not.toBeFocused();
  await trigger.click();
  await page.keyboard.press("f");
  await expect(option("Français")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await expect(page.locator(".language-trigger")).toBeFocused();
  await expect(menu).toHaveCount(0);
});

test("the mobile navigation and language menu open one at a time", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/");
  const nav = page.getByRole("button", { name: "Open navigation" });
  const language = page.locator(".language-trigger");
  await nav.click();
  await language.click();
  await expect(page.locator("#mobile-navigation")).toHaveCount(0);
  await expect(page.getByRole("menu")).toBeInViewport({ ratio: 1 });
  await nav.click();
  await expect(page.getByRole("menu")).toHaveCount(0);
  await expect(page.locator("#mobile-navigation")).toBeVisible();
});

test("security explains offline casework, device storage and protected app access", async ({
  page,
}) => {
  await page.goto("/");
  await navigate(page, "Security");
  const section = page.locator("#security");
  await expect(section).toBeFocused();
  await expect(section.getByRole("heading", { level: 3 })).toHaveText([
    "Work entirely offline",
    "Keep case files on your device",
    "Protect access to SPUFO",
  ]);
  await expect(section).toContainText("device passcode");
  await section.getByRole("link", { name: "App privacy" }).click();
  await expect(page).toHaveURL(/\/spufo\/datenschutz_app$/);
  const notice = page.getByRole("article");
  await expect(notice).toContainText("optional address search");
  await expect(notice).toContainText("search text");
  await expect(notice).toContainText("enter the address manually");
});

test("case handover explains NIST scope and links to an integration enquiry", async ({
  page,
}) => {
  await page.goto("/");
  await navigate(page, "Integrations");
  const section = page.locator("#integrations");
  await expect(section).toBeFocused();
  await expect(section).toContainText(
    "Select individual prints for export or export the entire case",
  );
  await expect(section).toContainText("NIST files and PDF reports");
  await expect(section).toContainText(
    "photos you select and their recorded edits",
  );
  await expect(section).toContainText(
    "fingerprints and palm prints as .nist files",
  );
  await expect(section).toContainText("custom integrations");
  await section.getByRole("link", { name: "Discuss an integration" }).click();
  await expect(page).toHaveURL(/\/contact\?interest=integration$/);
  await expect(page).toHaveTitle("Discuss an integration — SPUFO");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Discuss an integration.",
  );
  const endpoint = "https://api.web3forms.com/submit";
  await page.route(endpoint, (route) =>
    route.fulfill({ json: { success: true } }),
  );
  const submitted = page.waitForRequest(endpoint);
  await page.getByLabel("Your name").fill("QA Test");
  await page.getByLabel("Work email").fill("qa@example.com");
  await page.getByLabel("Your message").fill("Test integration.");
  await page.getByRole("button", { name: "Send your enquiry" }).click();
  expect((await submitted).postDataJSON().subject).toBe(
    "SPUFO — Integration enquiry",
  );
  await expect(page.getByRole("status")).toBeVisible();
});

test("all locales fit at narrow, tablet and desktop widths and persist on reload", async ({
  page,
}) => {
  await page.goto("/spufo/");
  for (const [language, heading] of Object.entries({
    de: "Jede Spur zählt.",
    fr: "Chaque trace compte.",
    it: "Ogni traccia conta.",
    en: "Every trace matters.",
  })) {
    const trigger = page.locator(".language-trigger");
    await trigger.click();
    await page.locator(`[role="menuitemradio"][lang="${language}"]`).click();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator("html")).toHaveAttribute("lang", language);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
    await expect(page).toHaveTitle("SPUFO — " + heading);
    // The palm-print label is the longest single word in the gallery.
    await page.locator(".trace-controls button").first().click();
    await expect(page.locator(".trace-image.is-current")).toHaveAttribute(
      "src",
      /palm\.webp$/,
    );
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator("#field .feature-list h3")).toHaveCount(3);
    await expect(page.locator("#equipment-heading")).toBeVisible();
    await expect(page.locator("#comparison").getByRole("slider")).toHaveCount(
      1,
    );
    await expect(page.locator("#integrations h3")).toHaveCount(3);
    await expect(page.locator("#security h3")).toHaveCount(3);
    await expect(page.locator("#security-heading")).not.toContainText(/cloud/i);
    await expect(page.locator("#integrations")).toContainText(".nist");
    for (const width of [
      320, 390, 721, 768, 1060, 1061, 1101, 1201, 1321, 1440,
    ]) {
      await page.setViewportSize({ width, height: 900 });
      const dimensions = await page.evaluate(() => {
        const title = document.querySelector("h1")!;
        const gallery = document.querySelector(".trace-gallery")!;
        const navigation = document
          .querySelector(".desktop-nav")!
          .getBoundingClientRect();
        const brand = document.querySelector(".site-header .brand")!;
        const actions = document
          .querySelector(".header-actions")!
          .getBoundingClientRect();
        const header = document
          .querySelector(".header-inner")!
          .getBoundingClientRect();
        return {
          fits: document.documentElement.scrollWidth <= innerWidth,
          headerFits:
            actions.right <= header.right + 1 &&
            brand.scrollWidth <= brand.clientWidth + 1 &&
            (!navigation.width ||
              (actions.left - navigation.right >= 20 &&
                navigation.left - brand.getBoundingClientRect().right >= 20)),
          galleryFits: gallery.scrollWidth <= gallery.clientWidth,
          lines: Math.round(
            title.offsetHeight / parseFloat(getComputedStyle(title).lineHeight),
          ),
        };
      });
      expect(dimensions, language + " at " + width).toEqual({
        fits: true,
        headerFits: true,
        galleryFits: true,
        lines: 2,
      });
    }
    await page.reload();
    await expect(trigger).toHaveText(language.toUpperCase());
  }
});

test("landing content, field attribution and repeated anchors remain reachable", async ({
  page,
}, testInfo) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Every trace matters.",
  );
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: testInfo.outputPath("hero.png") });
  await expect(page.locator(".hero-description")).toContainText(
    "fingerprints, shoeprints and palm prints",
  );
  await page.getByRole("link", { name: "Explore SPUFO", exact: true }).click();
  await expect(page.locator("#field")).toBeFocused();
  await expect(page).toHaveURL(/\/#field$/);
  const equipment = page.locator("#equipment");
  await expect(equipment).toBeInViewport();
  await expect(equipment).toContainText("What SPUFO replaces");
  await expect(equipment).toContainText("separate camera, flash and tripod");
  await expect(equipment).toContainText("photo report");
  await expect(page.locator("#field-heading")).toHaveText(
    "One scene. Three traces.",
  );
  await navigate(page, "Partnership");
  await expect(page.locator("#partnership")).toBeFocused();
  await expect(page.locator(".testimonial")).toContainText("Dominik Hänni");
  await expect(page.locator(".testimonial blockquote")).toContainText(
    "more efficiency",
  );
  await page.evaluate(() => window.scrollTo(0, 0));
  await navigate(page, "Partnership");
  await expect(page.locator(".testimonial")).toBeInViewport();
  await navigate(page, "Overview");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(2);
  await page.locator(".collaboration").click();
  await expect(page.locator("#partnership")).toBeFocused();
});

test("the mobile menu dismisses on Escape, outside interaction and home navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Open navigation" });
  const menu = page.locator("#mobile-navigation");
  await toggle.click();
  await expect(menu).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toHaveCount(0);
  await expect(toggle).toBeFocused();
  await toggle.click();
  await page.mouse.click(30, 680);
  await expect(menu).toHaveCount(0);
  await toggle.click();
  await page.setViewportSize({ width: 1100, height: 844 });
  await expect(menu).toHaveCount(0);
  await page.setViewportSize({ width: 390, height: 844 });
  await toggle.click();
  await page
    .getByRole("banner")
    .getByRole("link", { name: "SPUFO home" })
    .click();
  await expect(menu).toHaveCount(0);
});

test("the company domains open Twojo and keep product links on SPUFO after a reload", async ({
  page,
  request,
  baseURL,
}) => {
  // Serve only the local build while exercising the production hostnames.
  await page.route(/^https:\/\/(www\.)?twojo\.ch\//, async (route) => {
    const { pathname, search } = new URL(route.request().url());
    const response = await request.get(
      new URL(pathname + search, baseURL).href,
    );
    await route.fulfill({ response });
  });
  for (const host of ["twojo.ch", "www.twojo.ch"]) {
    await page.goto(`https://${host}/`);
    await expect(page.locator("#studio h1")).toHaveText("Swiss software.");
    await navigate(page, "SPUFO");
    await expect(page).toHaveURL(`https://${host}/spufo`);
    await expect(page.locator("#overview h1")).toHaveText(
      "Every trace matters.",
    );
    await navigate(page, "Security");
    await page.reload();
    await expect(page).toHaveURL(`https://${host}/spufo#security`);
    await expect(page.locator("#security")).toBeInViewport();
  }
});

test("the header switches brands in either direction", async ({ page }) => {
  await page.goto("/");
  await navigate(page, "Twojo");
  await expect(page).toHaveURL(/\/twojo$/);
  await expect(page.getByRole("main")).toBeFocused();
  await expect(page.locator(".experience.twojo")).toBeVisible();
  await navigate(page, "SPUFO");
  await expect(page).toHaveURL(/\/spufo$/);
  await expect(page.locator(".experience.spufo")).toBeVisible();
  await expect(page.getByRole("main")).toBeFocused();
});

test("an interrupted company page load offers a working retry", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("main")).toBeVisible();
  await page.route("**/*", (route) =>
    route.request().resourceType() === "script"
      ? route.abort("connectionfailed")
      : route.continue(),
  );
  await navigate(page, "Twojo");
  await expect(page.locator("main.twojo h1")).toHaveText(
    "This page couldn’t be loaded.",
  );
  await page.unroute("**/*");
  await page.getByRole("button", { name: "Reload page" }).click();
  await expect(page.locator("#studio h1")).toHaveText("Swiss software.");
});

test("website privacy and legal links keep the visitor on their current site", async ({
  page,
}) => {
  const footer = page.getByRole("contentinfo");
  const privacyLink = page.getByRole("link", {
    name: "Read our privacy notice",
  });
  await page.goto("/twojo/contact");
  await privacyLink.click();
  await expect(page).toHaveURL(/\/twojo\/privacy$/);
  await expect(page).toHaveTitle("Privacy — Twojo");
  await expect(page.getByRole("article")).toContainText("Twojo Software GmbH");
  await expect(footer.getByRole("link", { name: "App privacy" })).toHaveCount(
    0,
  );
  await footer.getByRole("link", { name: "Legal notice" }).click();
  await expect(page).toHaveURL(/\/twojo\/impressum$/);
  await expect(page).toHaveTitle("Legal notice — Twojo");
  await expect(page.locator(".twojo article")).toContainText(
    "Twojo Software GmbH",
  );
  await footer.getByRole("link", { name: "Privacy", exact: true }).click();
  await expect(page.locator(".twojo article h1")).toHaveText(
    "Privacy Statement",
  );
  await page.goto("/contact");
  await privacyLink.click();
  await expect(page).toHaveURL(/\/privacy$/);
  await expect(page).toHaveTitle("Privacy — SPUFO");
  await expect(
    footer.getByRole("link", { name: "App privacy" }),
  ).toHaveAttribute("href", "/spufo/datenschutz_app");
  await expect(
    footer.getByRole("link", { name: "Legal notice" }),
  ).toHaveAttribute("href", "/impressum");
});

test("the team link and company site lead back to SPUFO", async ({ page }) => {
  await page.goto("/#partnership");
  await page.getByRole("link", { name: "Meet the team at Twojo" }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Meet Our Team",
  );
  await expect(page.getByRole("link", { name: /LinkedIn – / })).toHaveCount(3);
  await navigate(page, "SPUFO");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Every trace matters.",
  );
  await page.goto("/twojo");
  await expect(page.locator("main")).toContainText(
    "Capture fingerprints, shoeprints and palm prints with SPUFO",
  );
  await page.goto("/blog");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Blog");
  await expect(page.getByRole("article").getByRole("link")).toHaveCount(3);
});

test("Twojo keeps the chosen language across company and product pages", async ({
  page,
}) => {
  await page.goto("/twojo");
  const theme = page.locator('meta[name="theme-color"]');
  await expect(theme).toHaveAttribute("content", "#101214");
  await expect(page.locator(".experience")).toHaveCSS(
    "background-color",
    "rgb(16, 18, 20)",
  );
  await page.locator(".language-trigger").click();
  await page.getByRole("menuitemradio", { name: "Deutsch" }).click();
  await expect(page).toHaveTitle(/Schweizer Software .*Twojo/);
  await page.getByRole("link", { name: "Das Team" }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Das Team");
  await expect(theme).toHaveAttribute("content", "#101214");
  await page.locator(".site-header .brand").click();
  await page.getByRole("link", { name: "SPUFO entdecken" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Jede Spur zählt.",
  );
  await expect(page).toHaveTitle(/SPUFO .*Jede Spur zählt/);
  await expect(theme).toHaveAttribute("content", "#f8f8f5");
});

test("Twojo offers a standalone project form and an enquiry from each service", async ({
  page,
}) => {
  await page.route("https://api.web3forms.com/submit", (route) =>
    route.fulfill({ json: { success: true } }),
  );
  await page.goto("/twojo");
  await page.getByRole("link", { name: "Start a project" }).click();
  await expect(page).toHaveURL(/\/twojo\/contact$/);
  await expect(page.getByLabel("Subject")).toHaveAttribute("required", "");
  await expect(page.getByLabel("Phone number")).not.toHaveAttribute("required");
  await page.getByRole("link", { name: "Back to Twojo" }).click();
  await page.getByRole("link", { name: "Our services" }).click();
  await expect(page.locator("#solutions")).toBeFocused();
  await page.getByRole("link", { name: /Mobile Development/ }).click();
  await expect(page).toHaveURL(/\/mobile$/);
  await page.getByRole("link", { name: "Start a project" }).click();
  await expect(page.locator("#contact")).toBeFocused();
  await page.getByLabel("Your name").fill("QA Test");
  await page.getByLabel("Work email").fill("qa@example.com");
  await page.getByLabel("Organization").fill("Example");
  await page.getByLabel("Phone number").fill("+41 00 000 00 00");
  await page.getByLabel("Subject").fill("Field app");
  await page.getByLabel("Your message").fill("Local intercepted test.");
  const submitted = page.waitForRequest("https://api.web3forms.com/submit");
  await page.getByRole("button", { name: "Send your enquiry" }).click();
  expect((await submitted).postDataJSON()).toMatchObject({
    company: "Example",
    phone: "+41 00 000 00 00",
    subject: "Field app",
  });
  await expect(page.getByRole("status")).toContainText(
    "Your enquiry was received.",
  );
});

test("company service links render their own pages", async ({ page }) => {
  for (const [route, title] of Object.entries({
    "/mobile/": "Mobile Development",
    "/application/": "Business Applications",
    "/interactive/": "Interactive Experiences",
  })) {
    await page.goto(route);
    await expect(
      page.getByRole("main").getByRole("heading", { level: 1 }),
    ).toHaveText(title);
    await expect(page.getByLabel("Subject")).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Read our privacy notice" }),
    ).toHaveAttribute("href", "/twojo/privacy");
  }
});

test("FAQ controls, privacy, direct links and retired links", async ({
  page,
}) => {
  await page.goto("/#faq");
  await expect(page.locator("#faq")).toBeInViewport();
  await page.getByText("Which devices are supported?", { exact: true }).click();
  await expect(page.locator("details[open]")).toContainText(
    "Android support is in development.",
  );
  await page
    .getByText("Where does SPUFO store case data?", { exact: true })
    .click();
  await expect(page.locator("details[open]")).toHaveCount(1);
  await page.locator("#faq").getByRole("link", { name: "App privacy" }).click();
  await expect(page).toHaveURL(/\/spufo\/datenschutz_app$/);
  await expect(page.getByRole("main")).toBeFocused();
  await expect(page.locator("article")).toContainText("App Permissions");
  await page.goBack();
  await expect(page.locator("#faq")).toBeInViewport();
  await page.goto("/spufo/quality-assessment");
  await expect(page).toHaveURL(/\/spufo$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Every trace matters.",
  );
});

for (const path of [
  "/",
  "/contact?interest=demo",
  "/contact?interest=integration",
  "/twojo",
  "/twojo/contact",
  "/twojo/privacy",
  "/twojo/impressum",
  "/about",
  "/blog",
  "/mobile",
  "/application",
  "/interactive",
  "/privacy",
  "/impressum",
  "/spufo/datenschutz_app",
  "/missing-page",
]) {
  test(
    "accessible structure and readable content on " + path,
    async ({ page }) => {
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      if (path === "/")
        await page
          .getByText("Where does SPUFO store case data?", { exact: true })
          .click();
      await page.evaluate(() => document.fonts.ready);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      const result = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      expect(result.violations).toEqual([]);
    },
  );
}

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
  await page.getByLabel("Your message").fill("Local intercepted test.");
  await page.getByRole("button", { name: "Send your enquiry" }).click();
  await expect(page.getByRole("alert")).toContainText("could not be sent");
  await expect(page.getByLabel("Your name")).toHaveValue("QA Test");
  await page.getByRole("button", { name: "Send your enquiry" }).click();
  await expect(page.getByRole("status")).toContainText(
    "Your enquiry was received.",
  );
  expect(requests).toBe(2);
  await page.getByRole("button", { name: "Send another enquiry" }).click();
  await expect(page.getByLabel("Your name")).toHaveValue("");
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
  await page.goto("/");
  await page
    .locator("#overview")
    .getByRole("link", { name: "Request a demo" })
    .click();
  await expect(page).toHaveURL(/\/contact\?interest=demo$/);
  await expect(page.getByRole("main")).toBeFocused();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Request a demo.",
  );
  const submitted = page.waitForRequest("https://api.web3forms.com/submit");
  await page.getByLabel("Your name").fill("QA Test");
  await page.getByLabel("Work email").fill("qa@example.com");
  await page.getByLabel("Your message").fill("Local intercepted test.");
  await page.getByRole("button", { name: "Send your enquiry" }).click();
  await expect(page.getByLabel("Your name")).toBeDisabled();
  await expect(page.getByRole("button", { name: "Sending…" })).toBeDisabled();
  const request = await submitted;
  expect(request.postDataJSON().subject).toBe("SPUFO — Demo request");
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
    "Page not found.",
  );
  await page.getByRole("link", { name: "Back to SPUFO" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Every trace matters.",
  );
});
