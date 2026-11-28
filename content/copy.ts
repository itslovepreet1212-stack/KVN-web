/**
 * Site wording — services, process, page copy.
 *
 * This file holds text only. Every BUSINESS FACT lives in content/site.ts.
 * Wording rules (from agent.md): plain English, short sentences, concrete
 * verbs. No superlatives ("best", "leading", "trusted"...) and no ownership
 * or heritage descriptors ("family-owned", "independent"...).
 */

export const services = [
  {
    id: "dispatch",
    number: "01",
    title: "Dispatch",
    summary: "Finds and books the loads that fit the truck.",
    body: "The desk searches load boards and direct broker lanes for the truck's next load, negotiates the rate, and sends the signed rate confirmation to the driver.",
    tasks: [
      "Search load boards and broker lanes for the next load",
      "Negotiate the rate, pickup window and extra charges",
      "Send the signed rate confirmation and pickup details to the driver",
    ],
  },
  {
    id: "track-and-trace",
    number: "02",
    title: "Track & Trace",
    summary: "Follows every shipment from pickup to delivery.",
    body: "Each load is tracked from the shipper's dock to the receiver's, and the broker gets updates at the interval agreed at booking.",
    tasks: [
      "Confirm pickup and send the first check call",
      "Send location and ETA updates at the agreed intervals",
      "Flag delays as they happen and re-confirm the delivery appointment",
    ],
  },
  {
    id: "safety-and-compliance",
    number: "03",
    title: "Safety & Compliance",
    summary: "Keeps driver and vehicle files current.",
    body: "Records are maintained so the documents are ready when a broker, auditor or inspector asks for them.",
    tasks: [
      "Maintain driver qualification files and duty logs",
      "Track medical card, licence and testing dates before they lapse",
      "Assemble the documents requested during onboarding or an audit",
    ],
  },
  {
    id: "road-service",
    number: "04",
    title: "Road Service",
    summary: "Handles breakdowns while the load is still moving.",
    body: "When a truck goes down, the team coordinates the repair, the tow, or a swap — and keeps the broker informed the whole time.",
    tasks: [
      "Locate a repair shop or mobile technician on the route",
      "Arrange towing or a replacement truck when the load cannot wait",
      "Keep the broker updated while the truck is down",
    ],
  },
] as const;

/** The signature scroll timeline on the home page. */
export const loadStages = [
  {
    id: "find-and-book",
    number: "01",
    title: "Find and book",
    body: "The desk searches for a load that fits the truck, negotiates the rate, and accepts the offer.",
  },
  {
    id: "rate-confirmation",
    number: "02",
    title: "Rate confirmation",
    body: "The signed rate confirmation goes to the driver with pickup, delivery and payment terms.",
  },
  {
    id: "pickup",
    number: "03",
    title: "Pickup",
    body: "The driver checks in at the shipper, and the first update goes to the broker.",
  },
  {
    id: "in-transit",
    number: "04",
    title: "In transit",
    body: "Location and ETA updates go out at the agreed intervals. Delays are flagged as they happen.",
  },
  {
    id: "delivery",
    number: "05",
    title: "Delivery",
    body: "The driver checks out at the receiver. Delivery time and any extra charges are recorded.",
  },
  {
    id: "paperwork-and-invoice",
    number: "06",
    title: "Paperwork and invoice",
    body: "Signed documents are collected and the invoice goes out with the delivery record attached.",
  },
] as const;

export const safetyTasks = [
  "Keep driver qualification files, medical certificates and duty logs in order.",
  "Track expiry dates — medical cards, licences and testing dates — and flag them before they lapse.",
  "Prepare the documents brokers and auditors ask for: authority, insurance filing, W-9.",
  "Keep the MCS-150 record current with FMCSA.",
] as const;

export const onboardingDocuments = [
  { label: "Operating authority", detail: "For-hire motor carrier, property (except household goods), interstate — MC-1175265", publicRecord: true },
  { label: "Insurance filing", detail: "On record with FMCSA — check it on the public Licensing & Insurance record", publicRecord: true },
  { label: "W-9", detail: "On request — use the onboarding packet button below", publicRecord: false },
  { label: "Certificate of insurance (COI)", detail: "On request — use the onboarding packet button below", publicRecord: false },
] as const;

export const bookingSteps = [
  { number: "01", title: "Send the lane", body: "Pickup and delivery, dates, and the rate or rate basis." },
  { number: "02", title: "We confirm", body: "The desk confirms capacity and the rate by return." },
  { number: "03", title: "Rate confirmation", body: "A signed rate confirmation comes back with the driver's contact." },
  { number: "04", title: "Pickup and updates", body: "Pickup is confirmed, then updates at the agreed intervals through delivery." },
] as const;

/** /about — the three principles, one sentence each. */
export const principles = [
  { term: "Kirat Karo", meaning: "Earn a living through honest work." },
  { term: "Vand Chhako", meaning: "Share what you earn with others." },
  { term: "Naam Japo", meaning: "Keep the name in mind." },
] as const;

export const faqs = [
  {
    question: "How do I verify KVN Transport before booking?",
    answer: "Look up USDOT 3530636 on the FMCSA SAFER site. It shows the legal name, address, authority status, power units and drivers. The Licensing & Insurance record for MC-1175265 shows the insurance filings.",
  },
  {
    question: "What authority does the company carry?",
    answer: "For-hire motor carrier, property (except household goods), interstate, general freight. MC-1175265, USDOT 3530636, both active.",
  },
  {
    question: "What documents do you provide for onboarding?",
    answer: "Operating authority and insurance filings are public records at FMCSA. A W-9 and a certificate of insurance are sent on request.",
  },
  {
    question: "How do I get load updates?",
    answer: "Updates run at the interval agreed at booking: a check call at pickup, location and ETA through transit, and a call the moment anything changes.",
  },
  {
    question: "How do I apply to drive?",
    answer: "Call or email the company directly. Tell us your CDL class, your experience and the lanes you run.",
  },
] as const;
