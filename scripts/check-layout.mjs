/**
 * Automated layout check — runs the system Chrome via Playwright.
 *
 *   node scripts/check-layout.mjs [url]
 *
 * For every route and width it reports:
 *   - horizontal overflow (document wider than viewport)
 *   - console errors / failed requests
 *   - interactive elements smaller than 44×44 px
 *
 * This replaces eyeballing screenshots: it measures the real DOM.
 */
import { chromium } from "playwright";

const base = process.argv[2] ?? "http://localhost:3000";
const routes = [
  "/", "/services", "/how-we-work", "/equipment-and-lanes",
  "/safety-compliance", "/broker-onboarding", "/drive-with-us",
  "/about", "/contact", "/privacy", "/terms", "/not-a-real-page",
];
const widths = [320, 375, 414, 768, 1024, 1440];

const browser = await chromium.launch({ channel: "chrome" });
let failures = 0;

for (const route of routes) {
  for (const width of widths) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const errors = [];
    page.on("console", (m) => {
      if (m.type() !== "error") return;
      // An intentional 404 page produces a 404 resource error — expected.
      if (route === "/not-a-real-page" && m.text().includes("404")) return;
      errors.push(m.text());
    });
    page.on("pageerror", (e) => errors.push(String(e)));

    const response = await page.goto(`${base}${route}`, { waitUntil: "networkidle" });
    const result = await page.evaluate(() => {
      const overflow = document.documentElement.scrollWidth - window.innerWidth;
      const small = [];
      for (const el of document.querySelectorAll("a, button, input, textarea, select, summary")) {
        // Skip link is intentionally 1×1 until focused. Inline text links
        // inside a sentence are exempt from the 44px target rule (WCAG 2.5.8).
        if (el.classList.contains("skip-link")) continue;
        // Hidden honeypot and decorative controls have no visible target.
        if (el.closest('[aria-hidden="true"]')) continue;
        if (getComputedStyle(el).display === "inline") continue;
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;
        if (r.width < 44 || r.height < 44) {
          small.push(`${el.tagName.toLowerCase()}:${(el.textContent ?? "").trim().slice(0, 28)} (${Math.round(r.width)}×${Math.round(r.height)})`);
        }
      }
      return { overflow, small: small.slice(0, 8), smallCount: small.length };
    });

    const status = response?.status() ?? 0;
    const bad = result.overflow > 1 || errors.length > 0 || result.smallCount > 0;
    if (bad) {
      failures++;
      console.log(`FAIL ${route} @${width}px  status=${status} overflow=${result.overflow} errors=${errors.length}`);
      if (errors.length) console.log("     errors:", errors.slice(0, 3).join(" | "));
      if (result.smallCount) console.log(`     small targets (${result.smallCount}):`, result.small.join(" · "));
    }
    await page.close();
  }
}

await browser.close();
console.log(failures === 0
  ? `PASS — ${routes.length} routes × ${widths.length} widths = ${routes.length * widths.length} checks, no overflow/errors.`
  : `${failures} failing checks.`);
process.exit(failures === 0 ? 0 : 1);
