/**
 * Dev helper: screenshot pages with the system Chrome install.
 * Run:  npm run start &  then  node scripts/screenshot.mjs [path]
 * Output lands in /tmp (session temp), never in the repo.
 */
import { chromium } from "playwright";

const path = process.argv[2] ?? "/";
const width = Number(process.argv[3] ?? 1440);
const height = Number(process.argv[4] ?? 900);
const out = `/tmp/kvn-${path === "/" ? "home" : path.replace(/\W+/g, "-")}-${width}.png`;

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width, height } });
await page.goto(`http://localhost:3000${path}`, { waitUntil: "networkidle" });
// Let reveal animations (IntersectionObserver) settle.
await page.waitForTimeout(1200);
await page.screenshot({ path: out, fullPage: true });
await browser.close();
console.log(out);
