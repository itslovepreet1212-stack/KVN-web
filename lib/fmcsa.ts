import { site } from "@/content/site";

/**
 * Public FMCSA records for this carrier.
 * SAFER = company snapshot, MOTUS = licensing & insurance (authority,
 * insurance filings). Both are the links shown in the "Verify us" block.
 */
export const saferUrl = `https://safer.fmcsa.dot.gov/query.asp?searchtype=ANY&query_type=queryCarrierSnapshot&query_param=USDOT&query_string=${site.usdot}`;

export const licensingInsuranceUrl = `https://motus.dot.gov/customer/${site.usdot}/account`;
