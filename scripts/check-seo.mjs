/**
 * SEO verification: metadata, canonicals, sitemap, robots, JSON-LD, OG image
 * and the wording rules from agent.md.
 *
 *   node scripts/check-seo.mjs [url]
 */
import { chromium } from "playwright";

const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/+$/, "");
const routes = [
  "/", "/services", "/how-we-work", "/safety-compliance", "/broker-onboarding",
  "/drive-with-us", "/about", "/contact", "/privacy", "/terms",
];

let failures = 0;
const check = (label, pass, detail = "") => {
  console.log(`${pass ? "PASS" : "FAIL"} ${label}${detail ? ` — ${detail}` : ""}`);
  if (!pass) failures++;
};

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();

/* --- Sitemap and robots ------------------------------------------------ */
const sitemapRes = await page.request.get(`${base}/sitemap.xml`);
const sitemap = await sitemapRes.text();
check("sitemap.xml is XML", sitemapRes.status() === 200 && sitemap.includes("<urlset"));
check("sitemap lists the public routes", routes.every((route) => sitemap.includes(`<loc>${base}${route}</loc>`)));
check("sitemap omits the hidden page", !sitemap.includes("/equipment-and-lanes"));

const robotsRes = await page.request.get(`${base}/robots.txt`);
const robots = await robotsRes.text();
check("robots.txt allows crawling", robotsRes.status() === 200 && /Allow:\s*\//.test(robots));
check("robots.txt points to the sitemap", robots.includes(`Sitemap: ${base}/sitemap.xml`));

/* --- Open Graph image -------------------------------------------------- */
const ogRes = await page.request.get(`${base}/opengraph-image`);
const ogBytes = Buffer.from(await ogRes.body());
const isPng = ogBytes.subarray(1, 4).toString() === "PNG";
const ogWidth = isPng ? ogBytes.readUInt32BE(16) : 0;
const ogHeight = isPng ? ogBytes.readUInt32BE(20) : 0;
check("OG image is a 1200×630 PNG", ogRes.status() === 200 && isPng && ogWidth === 1200 && ogHeight === 630, `${ogWidth}×${ogHeight}`);

/* --- Per-page metadata and wording ------------------------------------- */
const banned =
  /\b(family[- ]owned|locally owned|owner[- ]operated|independent|small business|founded by|headquartered|best|leading|top|premier|trusted|world[- ]class|unmatched|industry[- ]leading|second to none|committed to excellence|24\/7|excellent safety|zero incidents|Amritsar|Punjab|India|13,200,000)\b/i;

for (const route of routes) {
  const response = await page.goto(`${base}${route}`, { waitUntil: "domcontentloaded" });
  const seo = await page.evaluate(() => {
    const meta = (selector) => document.querySelector(selector)?.getAttribute("content") ?? "";
    const ld = [...document.querySelectorAll('script[type="application/ld+json"]')];
    return {
      title: document.title,
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? "",
      description: meta('meta[name="description"]'),
      ogTitle: meta('meta[property="og:title"]'),
      ogImage: meta('meta[property="og:image"]'),
      twitterCard: meta('meta[name="twitter:card"]'),
      twitterImage: meta('meta[name="twitter:image"]'),
      jsonLd: ld.map((node) => node.textContent ?? ""),
      text: document.body.innerText,
      analytics: document.documentElement.outerHTML.includes("vitals.vercel-insights"),
    };
  });

  const label = route === "/" ? "/" : route;
  check(`${label} returns 200`, response?.status() === 200);
  const expectedCanonical = route === "/" ? base : `${base}${route}`;
  check(`${label} has a canonical URL`, seo.canonical === expectedCanonical, seo.canonical);
  check(`${label} has title and description`, seo.title.length > 10 && seo.description.length > 40);
  check(`${label} has OG and Twitter cards`, Boolean(seo.ogTitle && seo.ogImage && seo.twitterCard && seo.twitterImage));
  check(`${label} has no banned wording`, !banned.test(seo.text));

  if (route === "/") {
    let data = null;
    try {
      data = JSON.parse(seo.jsonLd[0] ?? "");
    } catch {
      /* reported below */
    }
    const org = data?.["@graph"]?.find((item) => item["@type"] === "Organization");
    check("JSON-LD parses with an Organization", Boolean(org));
    check("JSON-LD uses only verified identifiers", org?.identifier?.some((i) => i.propertyID === "USDOT" && i.value === "3530636") && org?.telephone === "(209) 328-0212");
    check("JSON-LD links the public FMCSA records", org?.sameAs?.length === 2 && org.sameAs.every((url) => url.startsWith("https://")));
    check("JSON-LD has no banned wording", !banned.test(seo.jsonLd[0] ?? ""));
    check("analytics is off by default", !seo.analytics);
  }
}

await page.close();
await browser.close();
console.log(`\n${failures === 0 ? "PASS" : "FAIL"} — SEO checks complete (${failures} failure${failures === 1 ? "" : "s"}).`);
process.exit(failures === 0 ? 0 : 1);
