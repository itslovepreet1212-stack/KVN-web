import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { CtaBand } from "@/components/home/cta-band";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Drive with us",
  description:
    "Professional drivers: contact KVN Transport Inc directly about CDL class, experience and the lanes you run. USDOT 3530636, Lodi, California.",
};

/** No application form: drivers contact the company by phone or email. */
export default function DrivePage() {
  return (
    <>
      <PageHero
        label="06 — Drive with us"
        title="Call the desk."
        lede="We do not run an online driver application. Call or email and tell us your CDL class, your experience and the lanes you run."
        facts={[
          { label: "HQ", value: `${site.address.city}, ${site.address.region}` },
          { label: "USDOT", value: site.usdot },
        ]}
      />

      <section aria-labelledby="drive-contact-heading" className="bg-ink">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="label text-amber">Direct contact</p>
            <h2
              id="drive-contact-heading"
              className="wide mt-4 font-display text-h2 font-bold text-paper"
            >
              One call, one answer.
            </h2>
            <p className="mt-5 text-steel">
              The same team handles dispatch and safety. Ask about the truck, the lane
              or the paperwork in the same conversation.
            </p>
          </div>

          <div className="flex flex-col gap-px border border-graphite-line bg-graphite-line lg:col-span-6 lg:col-start-7">
            <a
              href={`tel:${site.phone.href}`}
              className="group flex min-h-24 items-center justify-between gap-6 bg-graphite p-7 transition-colors duration-150 hover:bg-graphite-soft"
            >
              <span className="flex items-center gap-4">
                <Phone className="h-5 w-5 shrink-0 text-amber" aria-hidden />
                <span>
                  <span className="label block text-steel">Call</span>
                  <span className="font-mono text-lg text-paper">{site.phone.display}</span>
                </span>
              </span>
              <span aria-hidden className="label text-amber">→</span>
            </a>
            <a
              href={`mailto:${site.email}?subject=Driving%20with%20KVN`}
              className="group flex min-h-24 items-center justify-between gap-6 bg-graphite p-7 transition-colors duration-150 hover:bg-graphite-soft"
            >
              <span className="flex min-w-0 items-center gap-4">
                <Mail className="h-5 w-5 shrink-0 text-amber" aria-hidden />
                <span className="min-w-0">
                  <span className="label block text-steel">Email</span>
                  <span className="block break-all font-mono text-lg text-paper">
                    {site.email}
                  </span>
                </span>
              </span>
              <span aria-hidden className="label text-amber">→</span>
            </a>
          </div>
        </div>
      </section>

      <section aria-label="Safety information" className="bg-paper text-ink">
        <div className="mx-auto max-w-[1280px] px-4 py-12 md:px-6 md:py-16">
          <p className="max-w-2xl text-steel-ink">
            Driver files, medical certificates and duty logs are part of the job here.
            Read how we handle them on our{" "}
            <a
              href="/safety-compliance"
              className="text-ink underline decoration-signal decoration-1 underline-offset-4 hover:text-signal"
            >
              safety &amp; compliance
            </a>{" "}
            page.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
