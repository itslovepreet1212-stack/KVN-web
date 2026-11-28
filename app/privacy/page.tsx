import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How this website handles contact-form submissions and privacy-friendly analytics. Draft for owner and legal review.",
  alternates: { canonical: "/privacy" },
};

/** Draft — the brief requires a visible review notice, no invented policy. */
export default function PrivacyPage() {
  return (
    <>
      <PageHero
        label="Legal — draft"
        title="Privacy"
        lede="Plain-language notes on what this website does with the information you give it. This page needs owner and legal review before publication."
      />

      <div className="mx-auto max-w-[1280px] px-4 py-14 md:px-6 md:py-20">
        <p className="border-l-2 border-signal bg-graphite px-6 py-5 text-sm leading-relaxed text-ink">
          Draft notice — owner and legal review needed. Do not treat this as final
          legal advice.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            <section aria-labelledby="privacy-collected">
              <h2 id="privacy-collected" className="font-display text-h3 font-semibold text-ink">
                What you send us
              </h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-steel-ink">
                If you use the contact form, the details you type are sent by email to{" "}
                {site.email}. The form includes a hidden spam trap. If Cloudflare
                Turnstile is enabled by the site owner, a verification check also runs
                before the message is sent.
              </p>
            </section>

            <section aria-labelledby="privacy-analytics">
              <h2 id="privacy-analytics" className="font-display text-h3 font-semibold text-ink">
                Analytics
              </h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-steel-ink">
                Vercel Analytics is cookieless and privacy-friendly. It is off by
                default and only runs when the site owner enables it. No advertising
                trackers are used.
              </p>
            </section>

            <section aria-labelledby="privacy-cookies">
              <h2 id="privacy-cookies" className="font-display text-h3 font-semibold text-ink">
                Cookies
              </h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-steel-ink">
                This website sets no cookies of its own. Fonts are self-hosted and
                external links to FMCSA open on the government’s own site.
              </p>
            </section>

            <section aria-labelledby="privacy-contact">
              <h2 id="privacy-contact" className="font-display text-h3 font-semibold text-ink">
                Questions
              </h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-steel-ink">
                Email {site.email} or call {site.phone.display} with any question about
                this page.
              </p>
            </section>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <p className="label text-signal-ink">Still to confirm</p>
            <ul className="mt-5 space-y-3 text-sm text-steel-ink">
              <li>Whether the site records retention period needs to be stated.</li>
              <li>Whether the final legal entity name should appear in notices.</li>
              <li>Which jurisdiction’s law applies.</li>
            </ul>
          </aside>
        </div>
      </div>
    </>
  );
}
