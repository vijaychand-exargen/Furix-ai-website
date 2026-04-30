// ─── Navigation ───
export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export interface NavColumn {
  title: string;
  links: NavLink[];
}

export interface MegaMenuItem {
  label: string;
  href: string;
  columns: NavColumn[];
}

// ─── Page Content ───
export interface HeroContent {
  badge: string;
  heading: string;
  headingAccent?: string;
  description: string;
  primaryCTA?: { label: string; href: string };
  secondaryCTA?: { label: string; href: string };
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface FeatureShowcaseItem {
  badge: string;
  title: string;
  description: string;
  features: string[];
  imagePosition?: "left" | "right";
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface PricingTier {
  name: string;
  badge?: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: { label: string; href: string };
  highlighted?: boolean;
}

export interface ComparisonFeature {
  name: string;
  starter: string | boolean;
  professional: string | boolean;
  enterprise: string | boolean;
}

// ─── Product / Solution Pages ───
export interface ProductPageContent {
  hero: HeroContent;
  showcaseItems: FeatureShowcaseItem[];
  benefits: Feature[];
  processSteps?: ProcessStep[];
  stats?: Stat[];
}

// ─── Service Pages ───
export interface ServiceScope {
  title: string;
  items: string[];
}

export interface ServicePageContent {
  hero: HeroContent;
  scope: ServiceScope[];
  processSteps: ProcessStep[];
  differentiators: Feature[];
}

// ─── Audience (Customer) Pages ───
export interface PainPoint {
  icon: string;
  title: string;
  description: string;
}

export interface AudiencePageContent {
  hero: HeroContent;
  painPoints: PainPoint[];
  capabilities: Feature[];
  stats?: Stat[];
  testimonial?: Testimonial;
}

// ─── Content / Resource Pages ───
export interface ContentItem {
  title: string;
  description: string;
  href: string;
  category?: string;
  date?: string;
}

export interface ContentListingContent {
  hero: HeroContent;
  items: ContentItem[];
}

// ─── Compliance Framework ───
export type FrameworkStatus = "live" | "coming-soon";

export interface ComplianceFramework {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  categories: string[];
  keyRequirements: string[];
  howWeHelp: string[];
  /** Defaults to "coming-soon" when omitted. Flip to "live" once the backend
   *  crosswalk seed for this framework lands. */
  status?: FrameworkStatus;
  /** Optional public-facing target date for "coming-soon" frameworks. */
  eta?: string;
}
