import {
  Briefcase,
  Building2,
  GraduationCap,
  HeartPulse,
  Rocket,
  ShoppingBag,
  Sparkles,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";

export const processSteps = [
  {
    n: "01",
    title: "Discover",
    text: "We learn your business, audience and goals, and look at what is already working and what is not.",
  },
  {
    n: "02",
    title: "Strategise",
    text: "We turn insight into one clear plan: message, channels, priorities and how success will be measured.",
  },
  {
    n: "03",
    title: "Create",
    text: "Our creative team designs, writes and produces the assets, from first concept to final files.",
  },
  {
    n: "04",
    title: "Execute",
    text: "We launch across the right online and offline channels and manage the details so nothing slips.",
  },
  {
    n: "05",
    title: "Optimise",
    text: "We review performance, learn from it and refine the work so each round gets sharper.",
  },
] as const;

export const industries: { name: string; icon: LucideIcon }[] = [
  { name: "Real Estate", icon: Building2 },
  { name: "Education", icon: GraduationCap },
  { name: "Retail and E-commerce", icon: ShoppingBag },
  { name: "Hospitality", icon: UtensilsCrossed },
  { name: "Healthcare", icon: HeartPulse },
  { name: "Startups and Technology", icon: Rocket },
  { name: "Professional Services", icon: Briefcase },
  { name: "Lifestyle and Consumer Brands", icon: Sparkles },
];
