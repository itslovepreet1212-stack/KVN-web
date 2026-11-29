import Link from "next/link";
import { ArrowUpRight, Phone, ShieldCheck } from "lucide-react";
import { heroCopy } from "@/content/copy";
import { site, fleet, confirmed } from "@/content/site";
import { licensingInsuranceUrl, saferUrl } from "@/lib/fmcsa";
import { StageSky } from "@/components/shared/stage-sky";
import { HeroFreight3D } from "@/components/home/hero-freight-3d";
import { CopyCredential } from "@/components/shared/copy-credential";
import { TiltCard3D } from "@/components/shared/tilt-card-3d";

/**
 * Hero Stage — full-viewport obsidian freight command deck with interactive
 * 3D Class-8 tractor-trailer & highway grid behind a verified FMCSA glass panel.
 */
export function Hero() {
  const powerUnits = confirmed(fleet.powerUnits);
  const drivers = confirmed(fleet.drivers);

  return (
    <section className="stage" aria-labelledby="hero-heading">
      <StageSky />
      <HeroFreight3D />
      <div className="stage__scrim" aria-hidden="true" />

      <div className="mx-auto grid max-w-[1280px] stage__grid px-4 md:px-6">
        <div className="stage__text">
          <p className="stage__kicker">
            <span className="h-2 w-2 rounded-full bg-success" aria-hidden="true" />
            <span className="record">USDOT {site.usdot}</span>
            <span aria-hidden className="sep">/</span>
            <span className="record">MC-{site.mc}</span>
            <span aria-hidden className="sep">/</span>
            <span>{site.address.city}, {site.address.region}</span>
          </p>

          <h1 id="hero-heading" className="mt-6 font-display text-display font-semibold text-ink">
            {heroCopy.headlineLine1}
            <br />
            {heroCopy.headlineLine2}
          </h1>

          <p className="lead mt-6 max-w-xl text-lede text-ink-2">
            {heroCopy.lede}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/broker-onboarding" className="btn btn-primary">
              {heroCopy.primaryCta}
            </Link>
            <a
              href={saferUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              {heroCopy.secondaryCta}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={`tel:${site.phone.href}`}
              className="btn btn-secondary"
            >
              <Phone className="h-4 w-4 text-amber" aria-hidden />
              <span className="record">{site.phone.display}</span>
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
            <span>
              Class A CDL drivers:{" "}
              <Link
                href="/drive-with-us"
                className="text-ink underline decoration-accent-hi decoration-1 underline-offset-4 transition-colors duration-150 hover:text-amber"
              >
                Drive with us
              </Link>
            </span>
            <span aria-hidden className="hidden text-rule-2 sm:inline">·</span>
            <span>
              Explore{" "}
              <Link
                href="/how-we-work"
                className="text-ink underline decoration-white/30 decoration-1 underline-offset-4 transition-colors duration-150 hover:text-amber"
              >
                booking workflow
              </Link>
            </span>
          </div>
        </div>

        <TiltCard3D className="justify-self-end w-full max-w-[560px]">
          <div className="run glass" aria-label="FMCSA verified carrier snapshot">
            <div className="run__head">
              <div>
                <p className="label text-amber">Carrier Verification Card</p>
                <p className="run__title mt-1">{site.legalName}</p>
                <p className="run__meta">MCS-150 filed {site.mcs150Filed} · FMCSA public record</p>
              </div>
              <span className="chip">
                <span className="chip__dot" aria-hidden="true" />
                {site.authority.status}
              </span>
            </div>

            <div className="mb-4 flex flex-wrap items-center gap-2">
              <CopyCredential value={`USDOT ${site.usdot}`} label="USDOT number" />
              <CopyCredential value={`MC-${site.mc}`} label="MC number" />
            </div>

            <ul className="accts">
              <li className="acct">
                <span className="acct__mark" aria-hidden="true">01</span>
                <span className="acct__name">
                  Operating Authority
                  <span className="acct__sub">Property · Interstate · General Freight</span>
                </span>
                <span className="record acct__state text-amber">{site.authority.status}</span>
              </li>
              <li className="acct">
                <span className="acct__mark" aria-hidden="true">02</span>
                <span className="acct__name">
                  Principal Address
                  <span className="acct__sub">Registered principal place of business</span>
                </span>
                <span className="record acct__state">
                  {site.address.city}, {site.address.region} {site.address.postalCode}
                </span>
              </li>
              {powerUnits !== null && drivers !== null && (
                <li className="acct is-open">
                  <span className="acct__mark" aria-hidden="true">03</span>
                  <span className="acct__name">
                    Registered Fleet
                    <span className="acct__sub">MCS-150 public filing</span>
                  </span>
                  <span className="record acct__state">
                    {powerUnits} Units · {drivers} Drivers
                  </span>
                </li>
              )}
              <li className="acct">
                <span className="acct__mark" aria-hidden="true">04</span>
                <span className="acct__name">
                  Contact
                  <span className="acct__sub">Loads, carrier setup, and driver questions</span>
                </span>
                <span className="record acct__state">{site.phone.display}</span>
              </li>
            </ul>

            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <a href={saferUrl} target="_blank" rel="noopener noreferrer" className="run__flag mt-0">
                <ShieldCheck className="h-4 w-4 shrink-0 text-amber" aria-hidden />
                <span>FMCSA SAFER</span>
                <span className="run__flag-go">
                  Check <ArrowUpRight className="inline h-3.5 w-3.5" aria-hidden />
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a
                href={licensingInsuranceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="run__flag mt-0"
              >
                <span className="run__flag-dot" aria-hidden="true" />
                <span>MOTUS L&amp;I</span>
                <span className="run__flag-go">
                  Filings <ArrowUpRight className="inline h-3.5 w-3.5" aria-hidden />
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </TiltCard3D>
      </div>

      <div className="stage__foot">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-4 py-3.5 md:px-6">
          <span className="record text-xs text-muted">
            {site.legalName} · {site.address.display}
          </span>
          <span className="label text-amber">General freight · Interstate authority</span>
        </div>
      </div>
    </section>
  );
}
