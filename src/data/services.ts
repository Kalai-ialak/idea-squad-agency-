import {
  Camera,
  Compass,
  Megaphone,
  MonitorSmartphone,
  PartyPopper,
  Palette,
  PenTool,
  Printer,
  Search,
  Share2,
  Signpost,
  Target,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  name: string;
  description: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    description:
      "Channel strategy and campaigns that connect your brand with people already looking for what you offer.",
    icon: Megaphone,
  },
  {
    slug: "social-media",
    name: "Social Media Management",
    description:
      "Content planning, publishing and community care that keeps your brand consistent and active.",
    icon: Share2,
  },
  {
    slug: "seo",
    name: "SEO and Search Marketing",
    description:
      "Technical, content and local search work that helps the right customers find you first.",
    icon: Search,
  },
  {
    slug: "paid-ads",
    name: "Paid Advertising and Lead Generation",
    description:
      "Targeted ad campaigns built around measurable enquiries, not vanity numbers.",
    icon: Target,
  },
  {
    slug: "branding",
    name: "Branding and Visual Identity",
    description:
      "Positioning, naming direction and identity systems that make your business easy to recognise.",
    icon: Palette,
  },
  {
    slug: "graphic-design",
    name: "Graphic Design and Creative Campaigns",
    description:
      "Campaign concepts and visuals that carry one clear idea across every format.",
    icon: PenTool,
  },
  {
    slug: "web",
    name: "Website Design and Development",
    description:
      "Fast, responsive websites designed to explain your offer and turn visitors into leads.",
    icon: MonitorSmartphone,
  },
  {
    slug: "production",
    name: "Photography and Video Production",
    description:
      "Product, brand and campaign shoots, plus edited video for social, web and screens.",
    icon: Camera,
  },
  {
    slug: "outdoor",
    name: "Outdoor Advertising and Billboards",
    description:
      "Planning, design and placement of hoardings and outdoor media where your audience travels.",
    icon: Signpost,
  },
  {
    slug: "print",
    name: "Print Marketing and Promotional Materials",
    description:
      "Brochures, packaging, signage and branded merchandise produced to a consistent standard.",
    icon: Printer,
  },
  {
    slug: "events",
    name: "Events, Activations and Promotions",
    description:
      "On-ground experiences and promotions that let people meet your brand in person.",
    icon: PartyPopper,
  },
  {
    slug: "strategy",
    name: "Integrated Marketing Strategy",
    description:
      "One joined-up plan across online and offline channels, with clear priorities and next steps.",
    icon: Compass,
  },
];

export const budgetRanges = [
  "Not sure yet",
  "Under ₹50,000",
  "₹50,000 – ₹2,00,000",
  "₹2,00,000 – ₹5,00,000",
  "₹5,00,000+",
] as const;
