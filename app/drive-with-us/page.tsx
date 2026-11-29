import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { CtaBand } from "@/components/home/cta-band";
import { TiltCard3D } from "@/components/shared/tilt-card-3d";
import { driverHighlights } from "@/content/copy";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Drive with us",
  description:
    "Professional CDL drivers: contact KVN Transport Inc directly by phone or email about CDL class, experience, and corridors. USDOT 3530636, Lodi, California.",
  alternates: { canonical: "/drive-with-us" },
};

/** No application form or CV upload: drivers contact the desk directly. */
export default function DrivePage() {
  return (
    <>
      <PageHero
        label="06 — Drive With Us"
        title="Contact us about driving."
        lede="Call or email with your CDL class, interstate experience, and preferred running area to ask about current opportunities."
        facts={[
          { label: "Origin", value: `${site.address.city}, ${site.address.region}` },
          { label: "USDOT", value: site.usdot },
          { label: "MC Number", value: `MC-${site.mc}` },
        ]}
      />

      <section aria-labelledby="drive-benefits-heading" className="surface-well">
        <div className="mx-auto max-w-[1280px] px-4 py-14 md:px-6 md:py-20">
          <p className="label text-accent-deep">Operations Support</p>
          <h2
            id="drive-benefits-heading"
            className="mt-3 font-display text-h2 font-semibold tracking-tight text-ink"
          >
            Driver Questions
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {driverHighlights.map((item, idx) => (
              <div key={item.title} className="card p-7">
                <span className="record label text-accent-deep">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-title font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="drive-contact-heading" className="bg-paper-2 text-ink">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="label text-amber">Direct Contact</p>
            <h2
              id="drive-contact-heading"
              className="mt-4 font-display text-h2 font-semibold tracking-tight text-ink"
            >
              Call or email the team.
            </h2>
            <p className="mt-5 text-ink-2">
              Ask about equipment, lane availability, driver qualification requirements, and the
              paperwork used on each load.
            </p>
            <p className="mt-6 text-sm text-muted">
              Review how driver files and ELD logs are managed on our{" "}
              <Link
                href="/safety-compliance"
                className="text-ink underline decoration-accent-hi decoration-1 underline-offset-4 hover:text-amber"
              >
                safety &amp; compliance
              </Link>{" "}
              page.
            </p>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-6 lg:col-start-7">
            <TiltCard3D>
              <a
                href={`tel:${site.phone.href}`}
                className="card group flex min-h-24 items-center justify-between gap-6 p-7 transition-colors duration-150 hover:border-amber/50"
              >
                <span className="flex items-center gap-4">
                  <Phone className="h-5 w-5 shrink-0 text-amber" aria-hidden />
                  <span>
                    <span className="label block text-muted">Call Dispatch</span>
                    <span className="record block text-lg text-ink">{site.phone.display}</span>
                  </span>
                </span>
                <span aria-hidden className="label text-amber">→</span>
              </a>
            </TiltCard3D>

            <TiltCard3D>
              <a
                href={`mailto:${site.email}?subject=Driving%20with%20KVN%20Transport%20Inc`}
                className="card group flex min-h-24 items-center justify-between gap-6 p-7 transition-colors duration-150 hover:border-amber/50"
              >
                <span className="flex min-w-0 items-center gap-4">
                  <Mail className="h-5 w-5 shrink-0 text-amber" aria-hidden />
                  <span className="min-w-0">
                    <span className="label block text-muted">Email Credentials</span>
                    <span className="record block break-all text-lg text-ink">{site.email}</span>
                  </span>
                </span>
                <span aria-hidden className="label text-amber">→</span>
              </a>
            </TiltCard3D>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
