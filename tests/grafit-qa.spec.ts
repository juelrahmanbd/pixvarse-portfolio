import { expect, test } from "@playwright/test";
import path from "path";

const QA_DIR = path.join(process.cwd(), "docs", "visual-qa");

const ROUTES = [
  "/",
  "/services",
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
  "/case-studies/callstack",
  "/case-studies/viktor",
  "/projects",
  "/projects/oneleet",
  "/clients",
  "/careers",
  "/careers/senior-web-designer",
  "/manifesto",
  "/contact",
  "/blog",
  "/blog/best-webflow-design-agencies",
  "/partners",
  "/fundraising",
  "/saas-showcase",
  "/saas-showcase/0x",
  "/privacy-policy",
  "/gdpr",
];

const VIEWPORTS = [360, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 2560];

test.describe("Grafit Local Recreation QA", () => {
  test("All routes load cleanly with zero console errors, broken assets, or external requests", async ({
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
      if (url.includes("grafit.agency") || url.includes("website-files.com")) {
        externalHits.push(url);
      }
    });

    for (const route of ROUTES) {
      const res = await page.goto(route, { waitUntil: "networkidle" });
      expect(res?.status(), `Route ${route} status`).toBe(200);
      await expect(page.locator("h1").first()).toBeVisible();

      // Scroll once to trigger lazy-loaded images below the fold
      await page.evaluate(async () => {
        window.scrollTo(0, document.body.scrollHeight);
        await new Promise((r) => setTimeout(r, 150));
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(150);

      // Verify all loaded <img> tags have naturalWidth > 0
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
    expect(externalHits, "Requests to original CDN/domain").toEqual([]);
  });

  test("Desktop mega menus, escape close, and homepage interactions work", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    // Dismiss cookie banner if shown
    const rejectBtn = page.getByRole("button", { name: "Reject non-essential" });
    if (await rejectBtn.isVisible().catch(() => false)) {
      await rejectBtn.click();
    }

    // Hover over Services triggers mega menu smoothly without clicking
    const servicesBtn = page.getByRole("button", { name: "Services" });
    await servicesBtn.hover();
    const servicesPanel = page.getByRole("region", { name: "Services menu" });
    await expect(servicesPanel.getByRole("link", { name: "Web Design" })).toBeVisible();

    // Moving pointer down into the mega menu keeps it open (no pointer gap flicker)
    const panelBox = await servicesPanel.boundingBox();
    if (panelBox) {
      await page.mouse.move(panelBox.x + 120, panelBox.y + 80);
      await page.waitForTimeout(250);
      await expect(servicesPanel).toBeVisible();
    }
    await page.screenshot({ path: path.join(QA_DIR, "local-mega-menu-services.png") });

    // Hovering across to Our Work switches seamlessly
    await page.getByRole("button", { name: "Our Work" }).hover();
    const workPanel = page.getByRole("region", { name: "Our Work menu" });
    await expect(workPanel.getByRole("link", { name: "Case Studies" })).toBeVisible();

    // Escape closes mega menu
    await page.keyboard.press("Escape");
    await expect(workPanel).toBeHidden();

    // Switch Testimonial tab
    await page.getByRole("button", { name: "viktor" }).click();
    await expect(page.getByText("Fryderyk Wiatrowski")).toBeVisible();

    // Switch Our Approach tab
    await page.getByRole("button", { name: /AI-native by default/i }).click();
    await expect(page.getByText(/Structured CMS schemas/i)).toBeVisible();

    // Capture full homepage screenshot
    await page.screenshot({ path: path.join(QA_DIR, "local-home-hero-1440.png") });
    await page.screenshot({ path: path.join(QA_DIR, "local-home-1440-full.png"), fullPage: true });
  });

  test("Inner templates interactive filters, video player, and simulated contact form work", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });

    // Video player on motion page
    await page.goto("/services/motion-video-design", { waitUntil: "networkidle" });
    const playBtn = page.getByRole("button", { name: /Play video|Play Grafit Motion Reel/i }).first();
    await playBtn.click();
    await expect(page.getByRole("button", { name: "Pause video" })).toBeVisible();

    // SaaS showcase category filter
    await page.goto("/saas-showcase", { waitUntil: "networkidle" });
    await page.screenshot({ path: path.join(QA_DIR, "local-saas-showcase.png") });
    await page.getByRole("button", { name: "Healthcare" }).click();
    await expect(page.getByRole("heading", { name: "Adonis" })).toBeVisible();

    // Clients filter
    await page.goto("/clients", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: /Enterprise/i }).click();
    await expect(page.getByRole("heading", { name: "Callstack" })).toBeVisible();

    // Contact split-screen form validation + simulated submission
    await page.goto("/contact", { waitUntil: "networkidle" });
    await page.screenshot({ path: path.join(QA_DIR, "local-contact.png") });
    await page.fill("#company-email", "test@acme.io");
    await page.getByRole("button", { name: /Select services/i }).click();
    await page.getByLabel("AI-native Website Revamp").check();
    await page.selectOption("#project-budget", "$25k – $50k");
    await page.selectOption("#hear-about", "LinkedIn");
    await page.getByRole("button", { name: "Book a call" }).click();
    await expect(page.getByText("Demo Inquiry Recorded Locally")).toBeVisible();

    // Capture Case Studies & Blog screenshots for visual comparison
    await page.goto("/case-studies", { waitUntil: "networkidle" });
    await page.screenshot({ path: path.join(QA_DIR, "local-case-studies.png") });

    await page.goto("/case-studies/callstack", { waitUntil: "networkidle" });
    await page.screenshot({ path: path.join(QA_DIR, "local-case-study-detail.png") });

    await page.goto("/blog", { waitUntil: "networkidle" });
    await page.screenshot({ path: path.join(QA_DIR, "local-blog.png") });

    await page.goto("/services/web-design", { waitUntil: "networkidle" });
    await page.screenshot({ path: path.join(QA_DIR, "local-service.png") });
  });

  test("Responsive sweep across all 10 required viewport widths has zero horizontal overflow", async ({
    page,
  }) => {
    const checkRoutes = ["/", "/services/web-design", "/case-studies", "/contact", "/saas-showcase"];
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

    // Mobile drawer check & screenshot at 390px
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.screenshot({ path: path.join(QA_DIR, "local-home-390-hero.png") });
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.getByRole("dialog", { name: "Mobile navigation" })).toBeVisible();
  });
});
