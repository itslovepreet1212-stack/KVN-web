/**
 * THE SINGLE SOURCE OF TRUTH FOR EVERY BUSINESS FACT ON THIS WEBSITE.
 *
 * Rules (from agent.md):
 *  - A fact with `confirmed: false` is hidden everywhere on the site until
 *    the owner changes the flag to `true`. Components read facts through
 *    `confirmed()` and render nothing when it returns null.
 *  - Never add a value that is not on a public record or supplied by the owner.
 *  - Never publish insurance policy numbers, EIN, or personal details.
 */

/** A value the owner must confirm before it may appear on the site. */
export type Fact<T> = {
  /** The value. `null` means nobody has supplied it yet. */
  value: T | null;
  /** Only `true` values are rendered anywhere on the site. */
  confirmed: boolean;
  /** Where the value came from — shown in the build-time placeholder report. */
  source: string;
};

/** Creates a hidden-by-default fact. */
export const fact = <T>(value: T | null, confirmed = false, source = "owner to supply"): Fact<T> => ({
  value,
  confirmed,
  source,
});

/** Returns the value only when it exists AND is confirmed, otherwise null. */
export const confirmed = <T>(item: Fact<T>): T | null =>
  item.confirmed && item.value !== null ? item.value : null;

/* ------------------------------------------------------------------ */
/* Verified — public FMCSA record (SAFER + MOTUS, checked 2026-11-28) */
/* ------------------------------------------------------------------ */

export const site = {
  legalName: "KVN TRANSPORT INC",
  name: "KVN Transport Inc",
  /** Logo tagline — also the three principles explained on /about. */
  tagline: "Kirat Karo · Vand Chhako · Naam Japo",
  usdot: "3530636",
  mc: "1175265",
  address: {
    street: "2315 Leonardo Way",
    city: "Lodi",
    region: "CA",
    postalCode: "95242",
    country: "US",
    /** One line, ready to render. */
    display: "2315 Leonardo Way, Lodi, CA 95242, US",
  },
  phone: {
    display: "(209) 328-0212",
    href: "+12093280212",
  },
  /** Swap for a domain address later — this is the only place it appears. */
  email: "kvntrans13@gmail.com",
  authority: {
    status: "Authorized",
    description: "For-hire motor carrier — property (except household goods), interstate, general freight",
    cargo: "General freight",
  },
  /** Date the MCS-150 was last filed. */
  mcs150Filed: "2026-02-18",
} as const;

/* ------------------------------------------------------------------ */
/* Needs owner confirmation — hidden until `confirmed` is set to true  */
/* ------------------------------------------------------------------ */

export const fleet = {
  /** Public record: MCS-150 filed 2026-02-18. */
  powerUnits: fact<number>(12, true, "FMCSA MCS-150, filed 2026-02-18"),
  drivers: fact<number>(12, true, "FMCSA MCS-150, filed 2026-02-18"),
  /** MOTUS shows 12 trailers; owner must confirm count and equipment type. */
  trailers: fact<number>(12, false, "MOTUS shows 12 — owner to confirm"),
  equipment: fact<string>(null, false, "owner to confirm type (profiles suggest dry van)"),
  /**
   * DO NOT SHOW. The registry figure (13,200,000 for 2024) looks like a
   * clerical error. Leave hidden until the owner supplies a correct number.
   */
  annualMiles: fact<number>(null, false, "registry figure is unreliable — owner to supply"),
};

export const operations = {
  lanes: fact<string[]>(null, false, "owner to supply lanes"),
  statesServed: fact<string[]>(null, false, "owner to supply states"),
  businessHours: fact<string>(null, false, "owner to supply hours"),
  /** Any "24/7 dispatch support" claim needs approval first. */
  dispatchSupport: fact<string>(null, false, "owner to confirm any 24/7 claim"),
  operatingSince: fact<number>(null, false, "owner-provided: 2020"),
  insuranceLimits: fact<string>(null, false, "owner to approve wording"),
};

/** Broker documents. When a file path is set and confirmed it becomes a download. */
export const documents = {
  w9: fact<string>(null, false, "file path once the owner provides it"),
  coi: fact<string>(null, false, "file path once the owner provides it"),
};
