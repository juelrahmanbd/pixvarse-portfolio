import { expect, test } from "@playwright/test";
import path from "path";

const QA_DIR = path.join(process.cwd(), "docs", "visual-qa");

const ROUTES = [
  "/",
  "/about",
  "/services",
  "/services/wordpress-development",
  "/services/elementor-divi-development",
  "/services/woocommerce-development",
  "/services/web-design",
  "/services/branding",
  "/services/ad-design",
  "/services/motion-video-design",
  "/services/website-development",
  "/services/webflow-development",
  "/services/website-migration",
  "/services/website-growth",
  "/services/cro",
  "/services/seo-optimization",
  "/services/ai-workflows",
  "/solutions",
  "/solutions/ai-native-website",
  "/solutions/growth-cro",
  "/solutions/ads",
  "/case-studies",
  "/case-studies/corporate-consulting-platform",
  "/case-studies/creative-agency-portfolio-platform",
  "/projects",
  "/projects/corporate-consulting-platform",
  "/clients",
  "/careers",
  "/careers/wordpress-engineer",
  "/manifesto",
  "/contact",
  "/blog",
  "/blog/custom-wordpress-vs-page-builders",
  "/partners",
  "/fundraising",
  "/saas-showcase",
  "/saas-showcase/wordpress-core",
  "/privacy-policy",
  "/gdpr",
];

const VIEWPORTS = [360, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 2560];

test.describe("Pixvarse Official Website QA", () => {
  test("All routes load cleanly with zero console errors, broken assets, external CDN calls, or Grafit branding", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    const consoleErrors: string[] = [];
    const failedUrls: string[] = [];
    const externalHits: string[] = [];

    page.on("pageerror", (err) => pageErrors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("response", (res) => {
      if (res.status() >= 400 && !res.url().includes("favicon.ico")) {
        failedUrls.push(`${res.status()} ${res.url()}`);
      }
    });
    page.on("request", (req) => {
      const url = req.url();
      if (url.includes("grafit.agency") || url.includes("website-files.com") || url.includes("cdn.sanity.io")) {
        externalHits.push(url);
      }
    });

    for (const route of ROUTES) {
      const res = await page.goto(route, { waitUntil: "networkidle" });
      expect(res?.status(), `Route ${route} status`).toBe(200);
      await expect(page.locator("h1").first()).toBeVisible();

      const bodyText = (await page.locator("body").innerText()).toLowerCase();
      expect(bodyText.includes("grafit"), `No Grafit branding left on ${route}`).toBe(false);

      await page.evaluate(async () => {
        window.scrollTo(0, document.body.scrollHeight);
        await new Promise((r) => setTimeout(r, 140));
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(140);

      const brokenImages = await page.evaluate(() => {
        return [...document.querySelectorAll("img")]
          .filter((img) => img.complete && img.naturalWidth === 0)
          .map((img) => img.getAttribute("src"));
      });
      expect(brokenImages, `Broken images on ${route}`).toEqual([]);
    }

    expect(failedUrls, "HTTP 4xx/5xx resources").toEqual([]);
    expect(pageErrors, "Uncaught page errors").toEqual([]);
    expect(consoleErrors, "Console errors").toEqual([]);
    expect(externalHits, "Requests to external reference CDN/domain").toEqual([]);
  });

  test("Homepage branding, mega menus, founder slot, and contact links work", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    const rejectBtn = page.getByRole("button", { name: "Reject non-essential" });
    if (await rejectBtn.isVisible().catch(() => false)) {
      await rejectBtn.click();
    }

    // Check founder & CEO profile + Dhaka location + official WhatsApp/Email links
    await expect(page.getByText(/Juel Rahman/i).first()).toBeVisible();
    await expect(page.getByText(/Dhaka, Bangladesh/i).first()).toBeVisible();
    await expect(page.locator('a[href="mailto:contact@pixvarse.com"]').first()).toBeVisible();
    await expect(page.locator('a[href="https://wa.me/8801304555973"]').first()).toBeVisible();

    // Hover Services triggers mega menu featuring Flagship WordPress Development
    const servicesBtn = page.getByRole("button", { name: "Services" });
    await servicesBtn.hover();
    const servicesPanel = page.getByRole("region", { name: "Services menu" });
    await expect(servicesPanel.getByRole("link", { name: /Custom WordPress Development/i })).toBeVisible();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(QA_DIR, "pixvarse-mega-menu-services.png") });

    // Hover Our Work switches cleanly
    await page.getByRole("button", { name: "Our Work" }).hover();
    const workPanel = page.getByRole("region", { name: "Our Work menu" });
    await expect(workPanel.getByRole("link", { name: /Architecture Showcases/i })).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(workPanel).toBeHidden();
    await page.mouse.move(10, 10);
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(QA_DIR, "pixvarse-hero-1440-top.png") });

    // Switch Partnership Pillar tab & Approach tab
    await page.getByRole("button", { name: "Flagship WordPress" }).click();
    await expect(page.getByText(/Zero Bloat\./i)).toBeVisible();

    await page.getByRole("button", { name: /WordPress without bloat/i }).click();
    await expect(page.getByText(/modular ACF\/Gutenberg blocks/i)).toBeVisible();

    await page.screenshot({ path: path.join(QA_DIR, "pixvarse-home-1440-full.png"), fullPage: true });
  });

  test("Inner filters, WordPress flagship page, video player, and Pixvarse contact form work", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });

    // WordPress flagship page screenshot
    await page.goto("/services/wordpress-development", { waitUntil: "networkidle" });
    await expect(page.getByText(/FLAGSHIP SERVICE/i).first()).toBeVisible();
    await page.screenshot({ path: path.join(QA_DIR, "pixvarse-wordpress-service.png") });

    // Motion video player
    await page.goto("/services/motion-video-design", { waitUntil: "networkidle" });
    const playBtn = page.getByRole("button", { name: /Play video|Play Pixvarse Motion/i }).first();
    await playBtn.click();
    await expect(page.getByRole("button", { name: "Pause video" })).toBeVisible();

    // Stack showcase filter
    await page.goto("/saas-showcase", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Visual Builders" }).click();
    await expect(page.getByRole("heading", { name: /Elementor Pro/i })).toBeVisible();

    // Contact split-screen form validation + preparation
    await page.goto("/contact", { waitUntil: "networkidle" });
    await expect(page.locator('a[href="mailto:contact@pixvarse.com"]').first()).toBeVisible();
    await expect(page.locator('a[href="mailto:support@pixvarse.com"]').first()).toBeVisible();
    await expect(page.locator('a[href="https://wa.me/8801304555973"]').first()).toBeVisible();
    await page.screenshot({ path: path.join(QA_DIR, "pixvarse-contact.png") });

    await page.fill("#contact-name", "Test Client");
    await page.fill("#company-email", "client@example.com");
    await page.selectOption("#project-budget", "$1,500 – $5,000");
    await page.fill("#help-notes", "Looking for a custom WordPress website rebuild.");
    await page.getByRole("button", { name: "Prepare Project Inquiry" }).click();
    await expect(page.getByText("Project Brief Validated & Prepared")).toBeVisible();
  });

  test("Responsive sweep across all 10 required viewport widths has zero horizontal overflow", async ({
    page,
  }) => {
    const checkRoutes = ["/", "/about", "/services/wordpress-development", "/contact", "/case-studies"];
    for (const width of VIEWPORTS) {
      await page.setViewportSize({ width, height: 900 });
      for (const route of checkRoutes) {
        await page.goto(route, { waitUntil: "domcontentloaded" });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth + 1
        );
        expect(overflow, `Horizontal overflow at ${width}px on ${route}`).toBe(false);
      }
    }

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/", { waitUntil: "networkidle" });
    const rejectBtn = page.getByRole("button", { name: "Reject non-essential" });
    if (await rejectBtn.isVisible().catch(() => false)) {
      await rejectBtn.click();
    }
    await page.mouse.move(10, 10);
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(QA_DIR, "pixvarse-hero-390.png") });
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.getByRole("dialog", { name: "Mobile navigation" })).toBeVisible();
  });
});
