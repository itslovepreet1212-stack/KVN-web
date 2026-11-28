/**
 * Accessibility audit with axe-core against the production build.
 *
 *   node scripts/check-a11y.mjs [url]
 *
 * Runs every public route at desktop and mobile widths. Any violation is a
 * failure, so the report stays actionable.
 */
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";

const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/+$/, "");
const routes = [
  "/", "/services", "/how-we-work", "/safety-compliance", "/broker-onboarding",
  "/drive-with-us", "/about", "/contact", "/privacy", "/terms",
];
const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 375, height: 812 },
];

const browser = await chromium.launch({ channel: "chrome" });
let failures = 0;

for (const viewport of viewports) {
  for (const route of routes) {
    const context = await browser.newContext({
      viewport: { width: viewport.width, height: viewport.height },
      reducedMotion: "reduce", // audit the settled, not the animating, state
    });
    const page = await context.newPage();
    await page.goto(`${base}${route}`, { waitUntil: "networkidle" });

    const results = await new AxeBuilder({ page }).analyze();
    if (results.violations.length > 0) {
      failures += results.violations.length;
      console.log(`FAIL ${route} @${viewport.name} — ${results.violations.length} violation(s)`);
      for (const violation of results.violations) {
        console.log(`  ${violation.id} (${violation.impact}): ${violation.help}`);
        for (const node of violation.nodes.slice(0, 3)) {
          console.log(`    ${node.target.join(" ")}`);
        }
      }
    } else {
      console.log(`PASS ${route} @${viewport.name}`);
    }
    await context.close();
  }
}

await browser.close();
console.log(`\n${failures === 0 ? "PASS" : "FAIL"} — axe audit (${failures} violation${failures === 1 ? "" : "s"}).`);
process.exit(failures === 0 ? 0 : 1);
