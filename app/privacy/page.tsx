import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How this website handles contact-form submissions, analytics, and cookies.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        label="Legal"
        title="Privacy"
        lede="Plain-language notes on what this website does with the information you submit."
      />

      <section className="surface-well">
        <div className="mx-auto max-w-[1280px] px-4 py-14 md:px-6 md:py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-9">
              <section aria-labelledby="privacy-collected">
                <h2 id="privacy-collected" className="font-display text-h3 font-semibold text-ink">
                  What you send us
                </h2>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted">
                  If you use the contact form, the details you submit are sent by email to{" "}
                  {site.email}. The form includes a hidden spam trap. If Cloudflare Turnstile is
                  enabled by the site owner, a verification check runs before delivery.
                </p>
              </section>

              <section aria-labelledby="privacy-analytics">
                <h2 id="privacy-analytics" className="font-display text-h3 font-semibold text-ink">
                  Analytics
                </h2>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted">
                  This site uses Vercel Analytics when enabled by the site owner. No advertising
                  trackers are used.
                </p>
              </section>

              <section aria-labelledby="privacy-cookies">
                <h2 id="privacy-cookies" className="font-display text-h3 font-semibold text-ink">
                  Cookies
                </h2>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted">
                  This website sets no cookies of its own. Fonts are self-hosted and external links
                  to FMCSA open on the federal agency&apos;s own domain.
                </p>
              </section>

              <section aria-labelledby="privacy-contact">
                <h2 id="privacy-contact" className="font-display text-h3 font-semibold text-ink">
                  Questions
                </h2>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted">
                  Email {site.email} or call {site.phone.display} with any question about this
                  notice.
                </p>
              </section>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
