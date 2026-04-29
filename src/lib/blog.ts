/**
 * Furix Feed — blog content schema and articles.
 * Articles are stored as structured data (not markdown) so the
 * brand template can render every block consistently.
 */

export interface Author {
  initials: string;
  name: string;
  role: string;
}

export type Category =
  | "Security Intelligence"
  | "Threat Intel"
  | "Detection Engineering"
  | "Vulnerability Research"
  | "AI Security"
  | "Cloud Security"
  | "Nation-State"
  | "Compliance";

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; id: string; text: string }
  | { type: "h3"; id: string; text: string }
  | {
      type: "figure";
      src: string;
      alt: string;
      caption?: string;
    }
  | { type: "pullquote"; text: string; attribution: string }
  | { type: "actions"; items: string[] }
  | { type: "callout"; tone: "info" | "warning" | "critical"; title?: string; text: string }
  | { type: "note"; text: string };

export interface ArticleSummary {
  slug: string;
  category: Category;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  readTime: string;
  author: Author;
  hero: { src: string; alt: string };
  intelCode?: string;
  classification?: string;
}

export interface Article extends ArticleSummary {
  body: Block[];
}

const AUTHORS: Record<string, Author> = {
  aisha: { initials: "AR", name: "Aisha Rahman", role: "Lead Threat Analyst" },
  dev: { initials: "DK", name: "Dev Krishnamurthy", role: "Threat Intel Researcher" },
  sahil: { initials: "SR", name: "Sahil Rao", role: "Detection Engineer" },
  priya: { initials: "PK", name: "Priya Kapoor", role: "Vulnerability Research" },
  maya: { initials: "MV", name: "Maya Verma", role: "AI Security Lead" },
  nikhil: { initials: "NK", name: "Nikhil Kumar", role: "Cloud Security Analyst" },
};

const HERO_PLACEHOLDER =
  "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1600&q=80&auto=format&fit=crop";

export const ARTICLES: Article[] = [
  {
    slug: "zero-day-surge-7-critical-cves",
    category: "Security Intelligence",
    title: "Zero-Day Surge: 7 Critical CVEs Now Actively Exploited in the Wild",
    description:
      "Furix Feed has confirmed in-the-wild exploitation of seven critical vulnerabilities. Patch posture, attribution signals, and recommended actions inside.",
    publishedAt: "2026-04-09",
    updatedAt: "2026-04-10T06:42:00Z",
    readTime: "6 min read",
    author: AUTHORS.aisha,
    intelCode: "FX-INTEL-2026-0409",
    classification: "TLP:CLEAR",
    hero: {
      src: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1600&q=80&auto=format&fit=crop",
      alt: "Cybersecurity threat monitoring",
    },
    body: [
      {
        type: "p",
        text: "Threat actors are accelerating exploitation timelines. Our intelligence unit has confirmed active in-the-wild exploitation of seven critical vulnerabilities across widely deployed enterprise software stacks. Organizations running unpatched versions of the affected products are at immediate risk of full remote code execution, privilege escalation, and lateral network compromise.",
      },
      {
        type: "p",
        text: "This advisory consolidates confirmed exploit activity observed across Furix honeypots, partner SIEM telemetry, and cross-referenced disclosures from CISA KEV, NVD, and vendor security bulletins. Patch status, CVSS scores, and recommended mitigations are detailed below for each entry.",
      },
      {
        type: "figure",
        src: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1600&q=80&auto=format&fit=crop",
        alt: "Network exploitation telemetry visualization",
        caption:
          "Furix Feed honeypot telemetry showing exploitation attempts across enterprise perimeter systems, April 2026.",
      },
      {
        type: "callout",
        tone: "critical",
        title: "Active exploitation",
        text: "CVE-2026-1337 and CVE-2026-0984 are confirmed CISA KEV entries with public PoCs. Treat as active incidents if unpatched.",
      },
      { type: "h3", id: "attribution", text: "Threat actor activity and attribution signals" },
      {
        type: "pullquote",
        text: "Exploitation velocity has roughly doubled year-over-year. The gap between public CVE disclosure and mass exploitation has narrowed from 15 days in 2023 to under 72 hours in Q1 2026. Organizations can no longer rely on patch cycles calibrated to monthly cadences.",
        attribution: "Furix Feed Report · April 2026",
      },
      {
        type: "p",
        text: "Furix telemetry confirms exploitation activity consistent with at least three distinct threat clusters. One cluster exhibits TTPs aligned with a financially motivated ransomware affiliate tracked as FX-SPIDER-12. A second shows infrastructure overlaps with nation-state actors previously linked to energy-sector espionage campaigns in Eastern Europe. The third appears to be opportunistic mass-exploitation via automated scanning toolkits.",
      },
      {
        type: "figure",
        src: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1600&q=80&auto=format&fit=crop",
        alt: "Security operations center analysts at work",
        caption:
          "Security operations teams are seeing exploitation attempts spike within hours of CVE public disclosure.",
      },
      { type: "h3", id: "actions", text: "Recommended immediate actions" },
      {
        type: "actions",
        items: [
          "Patch CVE-2026-1337 and CVE-2026-0984 immediately — both are confirmed CISA KEV entries with public PoCs; treat as active incidents if unpatched.",
          "Isolate affected Ivanti Connect Secure instances from the network until the patch is applied and integrity validation is complete.",
          "Enable EDR telemetry on all Windows endpoints and hunt for CLFS-related kernel anomalies indicative of CVE-2026-2201 exploitation.",
          "Audit FortiGate VPN access logs for anomalous authentication events from the past 30 days — assume breach posture for unpatched devices.",
          "Subscribe to Furix threat feeds to receive real-time IOC updates and YARA rules for all CVEs in this advisory.",
        ],
      },
      {
        type: "note",
        text: "Full technical analysis, indicators of compromise (IOCs), YARA detection rules, and Sigma queries for all seven CVEs are available in the Furix Feed Portal for subscribers.",
      },
    ],
  },
];

export const RELATED_ARTICLES: ArticleSummary[] = [
  {
    slug: "cisa-kev-23-new-entries-march-2026",
    category: "Threat Intel",
    title: "CISA KEV: 23 New Entries Added in March 2026",
    description: "A breakdown of every CVE added to the Known Exploited Vulnerabilities catalog last month, with patch priorities.",
    publishedAt: "2026-04-01",
    readTime: "4 min read",
    author: AUTHORS.dev,
    hero: {
      src: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=1200&q=80&auto=format&fit=crop",
      alt: "CISA KEV catalog visualization",
    },
  },
  {
    slug: "apt-44-infrastructure-resurfaces-energy",
    category: "Nation-State",
    title: "APT-44 Infrastructure Resurfaces Targeting Energy Sector",
    description: "Russian-aligned APT-44 has rebuilt its C2 infrastructure with a focus on European energy operators.",
    publishedAt: "2026-03-28",
    readTime: "8 min read",
    author: AUTHORS.aisha,
    hero: {
      src: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=80&auto=format&fit=crop",
      alt: "Industrial control system network",
    },
  },
  {
    slug: "sigma-rules-lateral-movement",
    category: "Detection Engineering",
    title: "Building SIGMA Rules for Lateral Movement Detection",
    description: "Practical SIGMA patterns for catching credential access, named-pipe pivoting, and remote-service abuse.",
    publishedAt: "2026-03-19",
    readTime: "10 min read",
    author: AUTHORS.sahil,
    hero: {
      src: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=1200&q=80&auto=format&fit=crop",
      alt: "Detection engineering workflow",
    },
  },
  {
    slug: "chaining-n-days",
    category: "Vulnerability Research",
    title: "Chaining N-Days: How Attackers Combine Old CVEs for New Damage",
    description: "Three real attack chains analyzed step-by-step, showing how unpatched secondaries amplify primary exploits.",
    publishedAt: "2026-03-14",
    readTime: "7 min read",
    author: AUTHORS.priya,
    hero: {
      src: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=1200&q=80&auto=format&fit=crop",
      alt: "Exploit chain analysis",
    },
  },
  {
    slug: "prompt-injection-supply-chain",
    category: "AI Security",
    title: "Prompt Injection Is Now a Supply Chain Risk",
    description: "Indirect prompt injection vectors are hitting LLM-integrated SaaS — what defenders need to monitor in 2026.",
    publishedAt: "2026-03-09",
    readTime: "9 min read",
    author: AUTHORS.maya,
    hero: {
      src: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80&auto=format&fit=crop",
      alt: "AI model attack surface diagram",
    },
  },
  {
    slug: "iam-misconfigurations-cloud-breaches",
    category: "Cloud Security",
    title: "IAM Misconfigurations: The Silent Enabler of Cloud Breaches",
    description: "85% of recent cloud breaches traced back to IAM. Five misconfigurations Furix sees most across customer audits.",
    publishedAt: "2026-03-04",
    readTime: "6 min read",
    author: AUTHORS.nikhil,
    hero: {
      src: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80&auto=format&fit=crop",
      alt: "Cloud security architecture",
    },
  },
];

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getAllArticleSummaries(): ArticleSummary[] {
  const fromArticles: ArticleSummary[] = ARTICLES.map(({ body, ...rest }) => {
    void body;
    return rest as ArticleSummary;
  });
  return [...fromArticles, ...RELATED_ARTICLES];
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

export function formatDateTime(iso: string): string {
  const d = new Date(iso);
  return (
    d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) +
    " · " +
    d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "UTC" }) +
    " UTC"
  );
}

export const CATEGORIES: Category[] = [
  "Security Intelligence",
  "Threat Intel",
  "Detection Engineering",
  "Vulnerability Research",
  "AI Security",
  "Cloud Security",
  "Nation-State",
  "Compliance",
];
