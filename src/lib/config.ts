/**
 * Central business configuration.
 *
 * Every value marked PLACEHOLDER must be replaced with real business details.
 * Empty strings mean "not provided yet" — the UI hides or disables those items
 * instead of inventing contact details.
 */
export const siteConfig = {
  name: "Idea Squad Agency",
  shortName: "Idea Squad",
  tagline: "Ideas in Action",
  description:
    "Idea Squad is a full-service marketing agency: online marketing, offline advertising, branding, creative production and campaign execution from one partner.",
  // Set NEXT_PUBLIC_SITE_URL in production, e.g. https://ideasquad.in
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ideasquad.in",
  logoSrc: "/images/idea-squad-logo.png",

  contact: {
    // PLACEHOLDER values — replace with real details.
    email: "", // e.g. "hello@yourdomain.com"
    phone: "", // e.g. "+91 98765 43210"
    whatsappNumber: "", // digits only with country code, e.g. "919876543210"
    address: "", // e.g. "Street, City, State"
  },

  // Leave blank until the real profiles exist. Blank entries are not linked.
  social: {
    instagram: "",
    facebook: "",
    youtube: "",
    website: "",
  },
} as const;

export const hasContact = {
  email: siteConfig.contact.email.length > 0,
  phone: siteConfig.contact.phone.length > 0,
  whatsapp: siteConfig.contact.whatsappNumber.length > 0,
  address: siteConfig.contact.address.length > 0,
};

export const whatsappHref = hasContact.whatsapp
  ? `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
      "Hi Idea Squad, I'd like to discuss a project.",
    )}`
  : "#contact";

export const navLinks = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Team", href: "#team", id: "team" },
  { label: "Menu", href: "#services", id: "services" },
  { label: "Work", href: "#work", id: "work" },
  { label: "Contact", href: "#contact", id: "contact" },
] as const;
