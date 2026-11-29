/**
 * Site wording — operational copy, services, broker workflows, compliance
 * processes, and FAQs.
 *
 * Rules:
 *  - Every business fact lives in content/site.ts.
 *  - Plain, direct US freight-industry English. No unverified claims,
 *    superlatives, staff-location claims, or ownership descriptors.
 *  - Keep to content commonly found on US carrier sites: services, authority,
 *    safety, equipment, setup documents, load updates, contact, and careers.
 */

export const heroCopy = {
  eyebrow: "Authorized Interstate Property Carrier",
  headlineLine1: "Interstate general freight,",
  headlineLine2: "based in Lodi, CA.",
  lede:
    "KVN Transport Inc. is an authorized for-hire property carrier with 12 power units and 12 drivers on file with FMCSA. Verify our authority, request carrier setup documents, and send load details directly.",
  primaryCta: "Book a load",
  secondaryCta: "Verify FMCSA record",
} as const;

export const corridorOverview = {
  eyebrow: "Service Area · Interstate Authority",
  title: "Interstate general freight from Lodi, California.",
  lede:
    "KVN Transport Inc. is registered in Lodi and holds active for-hire property authority. Lane availability, equipment, and pickup windows are confirmed with dispatch for each shipment.",
  disclaimer:
    "FMCSA authority permits interstate general freight; it does not guarantee lane availability. Confirm pickup and delivery details per load.",
  corridors: [
    {
      id: "ca-regional",
      code: "LODI, CA",
      name: "California & regional freight",
      summary:
        "General freight pickup and delivery arranged from our Lodi, California base. Send dock locations, dates, and freight details for availability.",
      focus: "Regional general freight",
    },
    {
      id: "interstate",
      code: "INTERSTATE",
      name: "Interstate general freight",
      summary:
        "Authorized for-hire property carriage across state lines under MC-1175265. Lane, rate, and appointment terms are confirmed in writing per load.",
      focus: "Interstate authority",
    },
    {
      id: "setup",
      code: "USDOT 3530636",
      name: "Broker setup & verification",
      summary:
        "Review our FMCSA records, request the W-9 and Certificate of Insurance, and send load details to dispatch.",
      focus: "Carrier packet",
    },
  ],
} as const;

export const services = [
  {
    id: "dispatch",
    number: "01",
    code: "DISP-01",
    title: "Dispatch & Rate Confirmation",
    summary: "General freight scheduling, written rates, and appointment coordination.",
    body: "Dispatch works with brokers and shippers to review freight details, confirm rates in writing, set pickup and delivery appointments, and provide driver and tractor information before pickup.",
    deliverable: "Signed rate confirmation and dispatch contact",
    tasks: [
      "Review origin, destination, weight, commodity, and appointment times",
      "Confirm rate and accessorial terms in writing",
      "Share driver and equipment details before pickup",
    ],
  },
  {
    id: "track-and-trace",
    number: "02",
    code: "TRAC-02",
    title: "Load Status & Tracking",
    summary: "Pickup, transit, and delivery status updates for brokers and shippers.",
    body: "Load progress is tracked from pickup check-in through signed delivery receipt. Status and ETA information are shared at the interval agreed when the load is booked, and delays are reported to the broker or shipper.",
    deliverable: "Signed BOL/POD and load status updates",
    tasks: [
      "Confirm shipper pickup, piece count, and seal number",
      "Share ETA and exception updates at the agreed interval",
      "Submit signed delivery paperwork after unloading",
    ],
  },
  {
    id: "safety-and-compliance",
    number: "03",
    code: "SAFE-03",
    title: "Safety & Compliance",
    summary: "Driver qualification, hours-of-service records, and equipment inspection files.",
    body: "KVN maintains driver qualification files, ELD records, DVIRs, and FMCSA filing information so brokers and shippers can review compliance documents when a load is tendered.",
    deliverable: "Driver, ELD, and equipment documentation on request",
    tasks: [
      "Maintain CDL, medical, and drug and alcohol program records",
      "Review ELD logs and driver vehicle inspection reports",
      "Keep FMCSA authority and MCS-150 filings current",
    ],
  },
] as const;

/** The signature scroll-pinned lifecycle on the home page. */
export const loadStages = [
  {
    id: "find-and-book",
    number: "01",
    tag: "TENDER & RATE",
    title: "Tender review",
    body: "Dispatch reviews weight, commodity, pickup and delivery locations, appointment times, and accessorial terms against available power.",
  },
  {
    id: "rate-confirmation",
    number: "02",
    tag: "EXECUTION",
    title: "Rate confirmation",
    body: "Rates and appointment terms are confirmed in writing, with driver assignment and dispatch contact provided before pickup.",
  },
  {
    id: "pickup",
    number: "03",
    tag: "ORIGIN DOCK",
    title: "Shipper check-in & load",
    body: "The driver checks in at the shipper. BOL piece count, seal number, and loaded departure are recorded.",
  },
  {
    id: "in-transit",
    number: "04",
    tag: "ACTIVE TRANSIT",
    title: "Status & ETA updates",
    body: "Location and ETA updates are shared at the agreed interval. Traffic, weather, and receiver scheduling changes are reported.",
  },
  {
    id: "delivery",
    number: "05",
    tag: "DESTINATION",
    title: "Receiver check-out & POD",
    body: "Arrival and empty times are recorded. Detention and lumper documentation is noted at the dock.",
  },
  {
    id: "paperwork-and-invoice",
    number: "06",
    tag: "SETTLEMENT",
    title: "Billing packet",
    body: "Signed BOL/POD, rate confirmation, and approved accessorial receipts are submitted together.",
  },
] as const;

export const safetyTasks = [
  {
    title: "Driver Qualification & Credentials",
    detail:
      "CDL status, medical examiner certificates, and Clearinghouse records are maintained in driver qualification files.",
  },
  {
    title: "ELD Hours-of-Service Records",
    detail:
      "Dispatch schedules are planned around recorded hours-of-service availability, and ELD logs are kept with the load file.",
  },
  {
    title: "DVIR & Equipment Maintenance",
    detail:
      "Driver Vehicle Inspection Reports and service intervals are recorded for tractors and trailers.",
  },
  {
    title: "FMCSA & Broker Records",
    detail:
      "Operating authority, MCS-150 filings, and federal insurance filings are linked to public SAFER and MOTUS records.",
  },
] as const;

export const communicationCadence = [
  {
    stage: "Before Pickup",
    timing: "At booking",
    detail: "Rate confirmation, driver assignment, and dock instructions are shared with the broker.",
  },
  {
    stage: "Shipper Check-In",
    timing: "At arrival",
    detail: "In/out times, BOL, piece count, and seal number are recorded.",
  },
  {
    stage: "In Transit",
    timing: "As agreed",
    detail: "ETA and location updates are shared at the interval set on the rate confirmation.",
  },
  {
    stage: "Exceptions",
    timing: "As needed",
    detail: "Dock delays, road issues, and appointment changes are reported by phone or email.",
  },
  {
    stage: "Delivery & POD",
    timing: "After unload",
    detail: "Signed BOL/POD and approved accessorial receipts are submitted together.",
  },
] as const;

export const onboardingDocuments = [
  {
    label: "FMCSA Operating Authority",
    detail: "Active interstate for-hire property carrier authority (except household goods) under MC-1175265 and USDOT 3530636.",
    publicRecord: true,
    status: "Public SAFER Record",
  },
  {
    label: "Federal Insurance Filings",
    detail: "BIPD and cargo insurance filings on record with the Federal Motor Carrier Safety Administration via MOTUS.",
    publicRecord: true,
    status: "Public MOTUS Record",
  },
  {
    label: "Completed IRS W-9",
    detail: "Signed W-9 for KVN TRANSPORT INC (Lodi, CA) provided for broker setup.",
    publicRecord: false,
    status: "On Request / Setup",
  },
  {
    label: "Certificate of Insurance (COI)",
    detail: "Current COI listing coverage and certificate holder details provided for broker setup.",
    publicRecord: false,
    status: "On Request / Setup",
  },
] as const;

export const bookingSteps = [
  {
    number: "01",
    title: "Verify authority",
    body: "Confirm USDOT 3530636 and MC-1175265 on FMCSA SAFER and MOTUS using the direct links on this page.",
  },
  {
    number: "02",
    title: "Request setup packet",
    body: "Email or call to request the W-9, Certificate of Insurance, and carrier setup details.",
  },
  {
    number: "03",
    title: "Send load details",
    body: "Share origin, destination, dates, weight, commodity, and rate basis.",
  },
  {
    number: "04",
    title: "Confirm & dispatch",
    body: "Dispatch confirms available power, returns the signed rate confirmation, and provides driver contact.",
  },
] as const;

export const driverHighlights = [
  {
    title: "Direct Driver Contact",
    body: "Call or email with your CDL class, interstate experience, and preferred running area.",
  },
  {
    title: "Load & Appointment Details",
    body: "Review pickup, delivery, and dock instructions before the truck is dispatched.",
  },
  {
    title: "Safety & Paperwork Support",
    body: "Ask about driver qualification files, ELD procedures, and inspection paperwork.",
  },
  {
    title: "Equipment & Lane Questions",
    body: "Ask about assigned equipment and current lane availability before accepting a load.",
  },
] as const;

export const faqs = [
  {
    question: "How do brokers and shippers verify KVN Transport Inc. before tendering a load?",
    answer:
      "Look up USDOT 3530636 on FMCSA SAFER and MC-1175265 on FMCSA MOTUS Licensing & Insurance. Direct verification links are available in the verification strip, footer, and broker onboarding page so compliance teams can confirm the legal name, Lodi CA address, operating authority, and federal insurance filings.",
  },
  {
    question: "What operating authority does KVN Transport Inc. hold?",
    answer:
      "KVN TRANSPORT INC holds interstate for-hire motor carrier authority for property (except household goods) carrying general freight under USDOT 3530636 and MC-1175265, with an MCS-150 filing dated February 18, 2026 listing 12 power units and 12 drivers.",
  },
  {
    question: "How do I get your W-9, Certificate of Insurance (COI), and onboarding packet?",
    answer:
      "Email kvntrans13@gmail.com with your carrier setup link or certificate holder requirements, or call (209) 328-0212 to request the packet.",
  },
  {
    question: "What load updates do you provide?",
    answer:
      "Pickup, ETA, and delivery status updates are shared at the interval agreed when the load is booked. Delays and appointment changes are reported by phone or email, and signed BOL/POD paperwork is submitted after delivery.",
  },
  {
    question: "How do I ask about equipment and lanes?",
    answer:
      "Contact dispatch with your pickup and delivery points, dates, weight, and commodity. Publicly filed fleet counts are shown on the Equipment & Lanes page; equipment and lane availability are confirmed per load.",
  },
  {
    question: "How do Class A CDL drivers contact KVN Transport Inc.?",
    answer:
      "Call (209) 328-0212 or email kvntrans13@gmail.com with your CDL class, interstate experience, and preferred running area to speak with the team.",
  },
] as const;
