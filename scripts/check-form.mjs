/**
 * Contact form + security header verification (Playwright + system Chrome).
 *
 *   node scripts/check-form.mjs [url]
 *
 * With no Resend keys configured, a valid submission must return the
 * honest mailto fallback — never a false "sent" claim.
 */
import { chromium } from "playwright";

const base = process.argv[2] ?? "http://localhost:3000";
const browser = await chromium.launch({ channel: "chrome" });
let failures = 0;

const check = (label, pass) => {
  console.log(`${pass ? "PASS" : "FAIL"} ${label}`);
  if (!pass) failures++;
};

const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => {
  if (m.type() === "error") errors.push(m.text());
});

const response = await page.goto(`${base}/contact`, { waitUntil: "networkidle" });
const headers = response.headers();
const csp = headers["content-security-policy"] ?? "";

check("contact page loads", response?.status() === 200);
check("CSP default-src is self", csp.includes("default-src 'self'"));
check("CSP restricts form actions to self", csp.includes("form-action 'self'"));
check("CSP blocks framing", csp.includes("frame-ancestors 'none'"));
check("X-Content-Type-Options is nosniff", headers["x-content-type-options"] === "nosniff");
check("Referrer-Policy is strict-origin-when-cross-origin", headers["referrer-policy"] === "strict-origin-when-cross-origin");
check("X-Powered-By is removed", headers["x-powered-by"] === undefined);

// Server-side validation: a too-short message must be reported.
await page.getByLabel("Name", { exact: true }).fill("A");
await page.getByLabel("Email", { exact: true }).fill("a@b.com");
await page.getByLabel("Phone (optional)").fill("");
await page.getByLabel("Topic").selectOption("freight");
await page.getByLabel("Message").fill("short");
await page.getByRole("button", { name: "Send message" }).click();
await page.getByText("Write at least 10 characters.").waitFor({ timeout: 10000 });
check("server validation reports short messages", true);
check(
  "validation keeps what the user typed",
  (await page.getByLabel("Name", { exact: true }).inputValue()) === "A" &&
    (await page.getByLabel("Topic").inputValue()) === "freight",
);

// Valid submission with no provider must be honest about not sending.
await page.getByLabel("Name", { exact: true }).fill("Test Broker");
await page.getByLabel("Email", { exact: true }).fill("broker@example.com");
await page.getByLabel("Message").fill("Please quote a lane from Lodi to Phoenix next week.");
await page.getByRole("button", { name: "Send message" }).click();
await page.getByText(/Email delivery is not connected yet/).waitFor({ timeout: 10000 });
const mailto = await page.getByRole("link", { name: "Open a prefilled email" }).getAttribute("href");
check("valid submit shows mailto fallback", typeof mailto === "string" && mailto.startsWith("mailto:"));
check("fallback is prefilled with the message", decodeURIComponent(mailto ?? "").includes("Lodi to Phoenix"));

// Honeypot: a filled hidden field is silently accepted and sends nothing.
const bot = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await bot.goto(`${base}/contact`, { waitUntil: "networkidle" });
await bot.locator("#contact-company").fill("spam-bot");
await bot.getByLabel("Name", { exact: true }).fill("Spam Bot");
await bot.getByLabel("Email", { exact: true }).fill("spam@example.com");
await bot.getByLabel("Topic").selectOption("other");
await bot.getByLabel("Message").fill("This should be quietly discarded by the honeypot.");
await bot.getByRole("button", { name: "Send message" }).click();
await bot.getByText(/your message has been sent/).waitFor({ timeout: 10000 });
check("honeypot returns a quiet success", true);
await bot.close();

check("no browser errors", errors.length === 0);
if (errors.length) console.log(errors.slice(0, 3).join(" | "));

await page.close();
await browser.close();
process.exit(failures === 0 ? 0 : 1);
