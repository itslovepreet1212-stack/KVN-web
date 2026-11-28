"use client";

import { Analytics } from "@vercel/analytics/next";

/**
 * Rendered only when NEXT_PUBLIC_ANALYTICS_ENABLED=true at build time.
 * Vercel Analytics collects page views without cookies or a consent banner;
 * the footer notice is shown under the same condition.
 */
export function SiteAnalytics() {
  return <Analytics />;
}
