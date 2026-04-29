import type { PricingTier, ComparisonFeature, FAQItem } from "@/lib/types";

export const pricingTiers: PricingTier[] = [
  {
    name: "Starter",
    price: "$499",
    period: "/month",
    description: "Essential security for growing teams",
    features: [
      "Up to 100 assets",
      "Vulnerability scanning",
      "Basic compliance mapping (5 frameworks)",
      "Email alerts",
      "Community support",
      "Weekly reports",
    ],
    cta: { label: "Request Early Access", href: "/#cta" },
  },
  {
    name: "Professional",
    badge: "Most Popular",
    price: "$1,499",
    period: "/month",
    description: "Advanced protection for security-first organizations",
    highlighted: true,
    features: [
      "Up to 1,000 assets",
      "Continuous vulnerability scanning",
      "Full compliance mapping (15+ frameworks)",
      "AI-powered risk scoring",
      "Auto-remediation playbooks",
      "SIEM integration",
      "Slack & Teams alerts",
      "Priority support (4hr SLA)",
      "Daily reports & dashboards",
    ],
    cta: { label: "Request Early Access", href: "/#cta" },
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "pricing",
    description: "Tailored security for complex environments",
    features: [
      "Unlimited assets",
      "Real-time continuous scanning",
      "All compliance frameworks + custom",
      "AI risk scoring with threat intelligence",
      "Automated remediation with approval workflows",
      "Full SIEM/SOAR integration",
      "Custom alerting & escalation",
      "Dedicated CSM & 1hr SLA",
      "Custom reports & executive dashboards",
      "On-premise deployment option",
    ],
    cta: { label: "Email Us", href: "mailto:hello@furix.ai?subject=Furix%20AI%20%E2%80%94%20Request%20Early%20Access" },
  },
];

export const comparisonFeatures: ComparisonFeature[] = [
  { name: "Asset limit", starter: "100", professional: "1,000", enterprise: "Unlimited" },
  { name: "Scanning frequency", starter: "Weekly", professional: "Continuous", enterprise: "Real-time" },
  { name: "Compliance frameworks", starter: "5", professional: "15+", enterprise: "All + Custom" },
  { name: "AI risk scoring", starter: false, professional: true, enterprise: true },
  { name: "Auto-remediation", starter: false, professional: true, enterprise: true },
  { name: "Remediation approval workflows", starter: false, professional: false, enterprise: true },
  { name: "SIEM integration", starter: false, professional: true, enterprise: true },
  { name: "SOAR integration", starter: false, professional: false, enterprise: true },
  { name: "API access", starter: false, professional: true, enterprise: true },
  { name: "Custom dashboards", starter: false, professional: false, enterprise: true },
  { name: "On-premise deployment", starter: false, professional: false, enterprise: true },
  { name: "Support SLA", starter: "Community", professional: "4hr", enterprise: "1hr" },
  { name: "Dedicated CSM", starter: false, professional: false, enterprise: true },
  { name: "SSO / SAML", starter: false, professional: true, enterprise: true },
];

export const pricingFAQ: FAQItem[] = [
  {
    question: "How does the free trial work?",
    answer:
      "The Professional plan includes a 14-day free trial with full access to all features. No credit card required. At the end of your trial you can choose to subscribe or downgrade to the Starter plan.",
  },
  {
    question: "Can I change plans at any time?",
    answer:
      "Yes. You can upgrade or downgrade your plan at any time. Upgrades take effect immediately and downgrades apply at the start of your next billing cycle. We prorate charges so you only pay for what you use.",
  },
  {
    question: "What counts as an asset?",
    answer:
      "An asset is any addressable entity Furix monitors: servers, containers, cloud instances, network devices, endpoints, or applications. If it has an IP address, hostname, or cloud resource ID, it counts as one asset.",
  },
  {
    question: "Do you offer annual billing?",
    answer:
      "Yes. Annual billing is available for all plans and includes a 20% discount compared to monthly pricing. Contact our sales team for a custom annual quote on Enterprise plans.",
  },
  {
    question: "What compliance frameworks are included?",
    answer:
      "Eight frameworks are mapped and live today: NIST 800-53 Rev 5, NIST CSF 2.0, SOC 2, ISO 27001, PCI-DSS 4.0, HIPAA, GDPR, and CIS v8.1. Starter includes CIS v8.1, PCI-DSS 4.0, ISO 27001, NIST CSF 2.0, and SOC 2. Professional adds NIST 800-53, HIPAA, and GDPR — plus our compliance roadmap (CMMC, FedRAMP, SOX, DORA, NIS2, COBIT, CCPA, CSPM) as each crosswalk seed lands. Enterprise includes everything plus custom framework mapping.",
  },
  {
    question: "How does auto-remediation work?",
    answer:
      "Furix generates context-aware remediation playbooks powered by AI. On Professional plans, playbooks are suggested for manual execution. On Enterprise plans, approved playbooks can be executed automatically with configurable approval workflows.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Absolutely. All data is encrypted at rest (AES-256) and in transit (TLS 1.3). We are SOC 2 Type II certified and undergo annual penetration testing. Enterprise customers can opt for on-premise deployment for full data sovereignty.",
  },
  {
    question: "What integrations are supported?",
    answer:
      "We integrate with major SIEM platforms (Splunk, Sentinel, QRadar), SOAR tools (Cortex XSOAR, Swimlane), ticketing systems (Jira, ServiceNow), and communication tools (Slack, Microsoft Teams). Enterprise plans include custom integration support.",
  },
];
