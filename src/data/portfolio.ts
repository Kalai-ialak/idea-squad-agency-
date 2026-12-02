export type PortfolioCategory = "Digital" | "Branding" | "Advertising" | "Web";

export type PortfolioProject = {
  id: string;
  title: string;
  category: PortfolioCategory;
  /** Short description of the concept brief. */
  summary: string;
  /** Always true until a real, approved client project replaces the entry. */
  concept: boolean;
  /** Visual treatment used by the generated cover artwork. */
  art: "orbit" | "grid" | "wave" | "burst" | "stack" | "rings";
  accent: "purple" | "orange" | "mixed";
};

export const portfolioFilters = [
  "All",
  "Digital",
  "Branding",
  "Advertising",
  "Web",
] as const;

/**
 * Demonstration entries only. Replace with real projects (set concept: false)
 * once approved case studies and imagery are available.
 */
export const portfolio: PortfolioProject[] = [
  {
    id: "p1",
    title: "Neighbourhood Café Launch Campaign",
    category: "Digital",
    summary: "Concept: a social-first launch plan for a local café.",
    concept: true,
    art: "orbit",
    accent: "orange",
  },
  {
    id: "p2",
    title: "Heritage Jewellery Brand Refresh",
    category: "Branding",
    summary: "Concept: an identity system balancing tradition and modernity.",
    concept: true,
    art: "rings",
    accent: "mixed",
  },
  {
    id: "p3",
    title: "City Billboard Series",
    category: "Advertising",
    summary: "Concept: a three-site outdoor sequence with one headline.",
    concept: true,
    art: "stack",
    accent: "purple",
  },
  {
    id: "p4",
    title: "Real Estate Lead-Gen Website",
    category: "Web",
    summary: "Concept: a fast landing site built around enquiry forms.",
    concept: true,
    art: "grid",
    accent: "purple",
  },
  {
    id: "p5",
    title: "Festival Promotion Creative Pack",
    category: "Advertising",
    summary: "Concept: print, social and in-store creative from one idea.",
    concept: true,
    art: "burst",
    accent: "orange",
  },
  {
    id: "p6",
    title: "Education Enrolment Campaign",
    category: "Digital",
    summary: "Concept: paid search and social funnel for admissions season.",
    concept: true,
    art: "wave",
    accent: "mixed",
  },
];
