/**
 * Motion verification — Playwright + system Chrome.
 * Checks the signature animations ON and OFF (prefers-reduced-motion).
 *
 *   node scripts/check-motion.mjs [url]
 */
import { chromium } from "playwright";

const base = process.argv[2] ?? "http://localhost:3000";
const browser = await chromium.launch({ channel: "chrome" });
let failures = 0;

const number = (value) => {
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : Number.NaN;
};

async function inspect(reduce) {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: reduce ? "reduce" : "no-preference",
  });
  const page = await context.newPage();
  await page.goto(base, { waitUntil: "networkidle" });
  await page.waitForTimeout(reduce ? 300 : 3200); // let the 2.1s route draw finish

  const load = await page.evaluate(() => {
    const route = document.querySelector("#route-line");
    return {
      // GSAP animates inline styles, not the SVG attribute.
      dash: route?.style.strokeDasharray ?? "",
      offset: route
        ? (route.style.strokeDashoffset || getComputedStyle(route).strokeDashoffset)
        : "0px",
      lenis: document.documentElement.classList.contains("lenis"),
      pinSpacer: !!document.querySelector(".pin-spacer"),
    };
  });

  // Count-ups start when they enter the viewport.
  await page.evaluate(() => {
    const stats = document.querySelector("[data-countup]");
    stats?.scrollIntoView({ block: "center", behavior: "instant" });
  });
  await page.waitForTimeout(reduce ? 300 : 1800);
  const counts = await page.evaluate(() =>
    [...document.querySelectorAll("[data-countup]")].map((el) => el.textContent?.trim()),
  );

  // Scroll to the timeline and check the pin engaged.
  await page.evaluate(() => {
    const section = document.querySelector("[data-timeline-section]");
    section?.scrollIntoView({ block: "start", behavior: "instant" });
    window.scrollBy(0, 180);
  });
  await page.waitForTimeout(reduce ? 300 : 900);
  const pinned = await page.evaluate(() => {
    const sticky = document.querySelector("[data-timeline-sticky]");
    return sticky ? getComputedStyle(sticky).position : "missing";
  });

  await context.close();
  return { load, counts, pinned };
}

const normal = await inspect(false);
console.log("Normal motion:", JSON.stringify(normal));

const reduced = await inspect(true);
console.log("Reduced motion:", JSON.stringify(reduced));

function check(label, pass) {
  console.log(`${pass ? "PASS" : "FAIL"} ${label}`);
  if (!pass) failures++;
}

check("route line draws to offset 0 (normal)", normal.load.dash !== "" && number(normal.load.offset) < 2);
check("count-ups reach their real values (normal)", normal.counts.includes("12"));
check("Lenis starts on desktop (normal)", normal.load.lenis === true);
check("timeline pins on desktop (normal)", normal.pinned === "fixed" || normal.load.pinSpacer);
check("route line stays drawn (reduced)", number(reduced.load.offset) < 2);
check("real numbers shown (reduced)", reduced.counts.includes("12"));
check("Lenis off (reduced)", reduced.load.lenis === false);
check("timeline not pinned (reduced)", reduced.pinned !== "fixed" && !reduced.load.pinSpacer);

await browser.close();
process.exit(failures === 0 ? 0 : 1);
