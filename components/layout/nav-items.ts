export type NavItem = {
  label: string;
  href: string;
};

/** Main navigation. Order matters: what a broker needs first. */
export const navItems: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "How we work", href: "/how-we-work" },
  { label: "Safety", href: "/safety-compliance" },
  { label: "Brokers", href: "/broker-onboarding" },
  { label: "Drivers", href: "/drive-with-us" },
  { label: "About", href: "/about" },
];

export const contactItem: NavItem = { label: "Contact", href: "/contact" };

/** Footer legal links. */
export const legalItems: NavItem[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];
