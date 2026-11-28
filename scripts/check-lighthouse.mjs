/**
 * Lighthouse audit against the production build, using system Chrome.
 *
 *   node scripts/check-lighthouse.mjs [url]
 *
 * Threshold: 95+ in performance, accessibility, best practices and SEO.
 */
import { chromium } from "playwright";
import lighthouse from "lighthouse";

const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/+$/, "");
const port = 9333;
const threshold = 95;

const browser = await chromium.launch({
  channel: "chrome",
  args: [`--remote-debugging-port=${port}`],
});
const warmup = await browser.newPage();
await warmup.goto(base, { waitUntil: "networkidle" });
await warmup.close();

const result = await lighthouse(
  base,
  {
    port,
    output: "json",
    logLevel: "error",
    onlyCategories: ["performance", "accessibility", "best-practices", "seo"],
    formFactor: "mobile",
    screenEmulation: {
      mobile: true,
      width: 375,
      height: 812,
      deviceScaleFactor: 2.625,
      disabled: false,
    },
  },
  undefined,
);

await browser.close();

if (!result || !result.lhr) {
  console.error("FAIL — Lighthouse returned no report.");
  process.exit(1);
}

const scores = Object.fromEntries(
  Object.values(result.lhr.categories).map((category) => [
    category.id,
    Math.round((category.score ?? 0) * 100),
  ]),
);

let failures = 0;
for (const [category, score] of Object.entries(scores)) {
  const pass = score >= threshold;
  console.log(`${pass ? "PASS" : "FAIL"} ${category}: ${score} (target ${threshold}+)`);
  if (!pass) failures++;
}

const audits = result.lhr.audits;
if (scores.performance < threshold) {
  console.log(`  LCP ${audits["largest-contentful-paint"]?.displayValue ?? "n/a"}`);
  console.log(`  TBT ${audits["total-blocking-time"]?.displayValue ?? "n/a"}`);
  console.log(`  CLS ${audits["cumulative-layout-shift"]?.displayValue ?? "n/a"}`);
}
if (scores.accessibility < threshold) {
  for (const ref of result.lhr.categories.accessibility.auditRefs) {
    const audit = audits[ref.id];
    if (audit && audit.score !== null && audit.score < 1 && ref.weight > 0) {
      console.log(`  ${ref.id}: ${audit.title}`);
    }
  }
}

console.log(`\n${failures === 0 ? "PASS" : "FAIL"} — Lighthouse mobile audit (${failures} below target).`);
process.exit(failures === 0 ? 0 : 1);
