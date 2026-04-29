import type {
  ProductPageContent,
  AudiencePageContent,
} from "@/lib/types";

// ─── Customers Overview ───
export const customersOverview: ProductPageContent = {
  hero: {
    badge: "CUSTOMERS",
    heading: "Trusted by teams of",
    headingAccent: "every size",
    description:
      "From lean startups to global enterprises and government agencies, Furix AI delivers autonomous security that scales with your organization.",
    primaryCTA: { label: "Request Early Access", href: "/#cta" },
    secondaryCTA: { label: "View Pricing", href: "/pricing" },
  },
  showcaseItems: [
    {
      badge: "SMALL BUSINESS",
      title: "Enterprise-grade security without the enterprise price tag",
      description:
        "Small teams get the same AI-powered threat detection and automated response that Fortune 500 companies rely on — without needing a dedicated security team.",
      features: [
        "Zero-configuration deployment in under 10 minutes",
        "Autonomous threat detection and response",
        "Compliance-ready reports for SOC 2, ISO 27001, and HIPAA",
        "Flat, predictable pricing with no per-seat surprises",
      ],
      imagePosition: "right",
    },
    {
      badge: "MEDIUM BUSINESS",
      title: "Scale your security posture as fast as you scale your team",
      description:
        "Growing organizations need security that keeps pace. Furix AI adapts automatically as your infrastructure, headcount, and compliance requirements expand.",
      features: [
        "Dynamic asset discovery across cloud and on-prem",
        "Role-based dashboards for security, engineering, and leadership",
        "Automated compliance mapping for multi-framework environments",
        "Integrations with your existing SIEM, ticketing, and CI/CD tools",
      ],
      imagePosition: "left",
    },
    {
      badge: "ENTERPRISE & GOVERNMENT",
      title: "Security at the scale and rigor your mission demands",
      description:
        "Large organizations and government agencies face unique regulatory, operational, and threat-landscape challenges. Furix AI is purpose-built for complexity.",
      features: [
        "FedRAMP-ready and FISMA-aligned architecture",
        "Multi-tenant deployment with data residency controls",
        "Dedicated customer success and 24/7 priority support",
        "Advanced threat intelligence with geopolitical context",
      ],
      imagePosition: "right",
    },
  ],
  benefits: [
    {
      icon: "Shield",
      title: "Autonomous Protection",
      description:
        "AI-driven detection and response runs 24/7, neutralizing threats before they impact your business.",
    },
    {
      icon: "Zap",
      title: "Instant Time-to-Value",
      description:
        "Deploy in minutes, not months. No agents to install, no complex configuration required.",
    },
    {
      icon: "BarChart3",
      title: "Continuous Compliance",
      description:
        "Stay audit-ready with automated evidence collection mapped to SOC 2, ISO 27001, HIPAA, FedRAMP, and more.",
    },
    {
      icon: "Users",
      title: "Built for Every Team Size",
      description:
        "From a 5-person startup to a 50,000-employee enterprise, Furix adapts to your organization without added complexity.",
    },
    {
      icon: "Globe",
      title: "Global Visibility",
      description:
        "Unified dashboards provide a single pane of glass across cloud, on-prem, and hybrid environments worldwide.",
    },
    {
      icon: "Lock",
      title: "Zero-Trust Architecture",
      description:
        "Every access request is verified, every anomaly is flagged, and every response is logged for full auditability.",
    },
  ],
  stats: [
    { value: "2,500+", label: "Organizations protected" },
    { value: "98%", label: "Customer retention rate" },
    { value: "<5 min", label: "Average deployment time" },
    { value: "4.9/5", label: "Average customer satisfaction" },
  ],
};

// ─── Small Business ───
export const smallBusiness: AudiencePageContent = {
  hero: {
    badge: "SMALL BUSINESS",
    heading: "Enterprise security for",
    headingAccent: "growing teams",
    description:
      "You shouldn't need a 10-person security team to stay protected. Furix AI gives companies with 1-100 employees the same autonomous defense that large enterprises rely on — at a fraction of the cost.",
    primaryCTA: { label: "Request Early Access", href: "/#cta" },
    secondaryCTA: { label: "View Pricing", href: "/pricing" },
  },
  painPoints: [
    {
      icon: "DollarSign",
      title: "Security tools are priced for enterprises, not startups",
      description:
        "Per-seat licensing and complex add-ons make most security platforms financially out of reach for small teams with tight budgets.",
    },
    {
      icon: "Users",
      title: "No dedicated security staff",
      description:
        "When your CTO is also your CISO, security gaps are inevitable. Small teams lack the bandwidth to monitor, investigate, and respond around the clock.",
    },
    {
      icon: "Clock",
      title: "Compliance feels overwhelming",
      description:
        "Achieving SOC 2 or HIPAA certification manually drains weeks of engineering time and still leaves you unsure if you've covered everything.",
    },
    {
      icon: "AlertTriangle",
      title: "You're a bigger target than you think",
      description:
        "43% of cyber attacks target small businesses. Attackers know smaller companies have fewer defenses and exploit that asymmetry relentlessly.",
    },
  ],
  capabilities: [
    {
      icon: "Zap",
      title: "10-Minute Deployment",
      description:
        "Connect your cloud accounts and Furix begins protecting your infrastructure immediately — no agents, no configuration headaches.",
    },
    {
      icon: "Shield",
      title: "Autonomous Threat Response",
      description:
        "AI identifies and neutralizes threats in real time so your team can focus on building, not firefighting security incidents.",
    },
    {
      icon: "FileCheck",
      title: "One-Click Compliance",
      description:
        "Automated evidence collection and continuous monitoring for SOC 2, ISO 27001, and HIPAA — audit-ready from day one.",
    },
    {
      icon: "DollarSign",
      title: "Predictable Pricing",
      description:
        "Flat monthly pricing that scales with your infrastructure, not your headcount. No surprise charges or hidden fees.",
    },
    {
      icon: "Eye",
      title: "Unified Dashboard",
      description:
        "A single, intuitive interface gives your team full visibility into threats, compliance status, and security posture.",
    },
  ],
  stats: [
    { value: "93%", label: "Reduction in manual security tasks" },
    { value: "<10 min", label: "Average time to deploy" },
    { value: "60%", label: "Cost savings vs. traditional tools" },
    { value: "24/7", label: "Autonomous monitoring" },
  ],
  testimonial: {
    quote:
      "We went from zero security visibility to fully compliant in under a week. Furix replaced three separate tools and our part-time security consultant.",
    author: "Sarah Chen",
    role: "CTO",
    company: "Stackline (22 employees)",
  },
};

// ─── Medium Business ───
export const mediumBusiness: AudiencePageContent = {
  hero: {
    badge: "MEDIUM BUSINESS",
    heading: "Security that scales with",
    headingAccent: "your growth",
    description:
      "As your team grows from 100 to 1,000 employees, your attack surface grows even faster. Furix AI adapts automatically so your security posture strengthens with every new hire, service, and cloud account.",
    primaryCTA: { label: "Request Early Access", href: "/#cta" },
    secondaryCTA: { label: "View Pricing", href: "/pricing" },
  },
  painPoints: [
    {
      icon: "AlertTriangle",
      title: "Alert fatigue is drowning your security team",
      description:
        "Hundreds of daily alerts across disconnected tools mean real threats get lost in the noise while your analysts burn out on false positives.",
    },
    {
      icon: "Clock",
      title: "Too many tools, not enough integration",
      description:
        "Your security stack has grown organically — a SIEM here, an endpoint tool there — but nothing talks to each other, leaving dangerous blind spots.",
    },
    {
      icon: "Users",
      title: "Hiring security talent is a losing battle",
      description:
        "The cybersecurity talent shortage means open roles stay unfilled for months, leaving your existing team stretched thin and your organization exposed.",
    },
    {
      icon: "Shield",
      title: "Compliance complexity multiplies with growth",
      description:
        "New clients and markets demand SOC 2, ISO 27001, HIPAA, and GDPR simultaneously. Managing overlapping frameworks manually is unsustainable.",
    },
  ],
  capabilities: [
    {
      icon: "Brain",
      title: "AI-Powered Alert Triage",
      description:
        "Machine learning correlates signals across your entire stack, reducing alert volume by 90% and surfacing only the threats that matter.",
    },
    {
      icon: "Layers",
      title: "Unified Security Platform",
      description:
        "Replace fragmented point solutions with a single platform that covers detection, response, compliance, and posture management.",
    },
    {
      icon: "Settings",
      title: "Deep Integrations",
      description:
        "Native connectors for Splunk, Jira, PagerDuty, AWS, Azure, GCP, and 50+ other tools your team already uses.",
    },
    {
      icon: "ClipboardCheck",
      title: "Multi-Framework Compliance",
      description:
        "Map controls once and satisfy SOC 2, ISO 27001, HIPAA, and GDPR simultaneously with continuous automated evidence collection.",
    },
    {
      icon: "BarChart3",
      title: "Executive Reporting",
      description:
        "Role-based dashboards let security leads track risk, engineering leads monitor vulnerabilities, and executives see business impact — all in real time.",
    },
    {
      icon: "Target",
      title: "Proactive Threat Hunting",
      description:
        "AI continuously scans for indicators of compromise across your environment, identifying threats before they escalate into incidents.",
    },
  ],
  stats: [
    { value: "90%", label: "Reduction in alert noise" },
    { value: "3x", label: "Faster incident response" },
    { value: "50%", label: "Less time on compliance" },
    { value: "100+", label: "Integrations supported" },
  ],
  testimonial: {
    quote:
      "We consolidated four security tools into Furix and cut our mean-time-to-respond from hours to minutes. Our three-person security team now operates like a team of ten.",
    author: "Marcus Rivera",
    role: "VP of Engineering",
    company: "NovaPay (340 employees)",
  },
};

// ─── Enterprise ───
export const enterprise: AudiencePageContent = {
  hero: {
    badge: "ENTERPRISE",
    heading: "Security at",
    headingAccent: "enterprise scale",
    description:
      "Organizations with 1,000+ employees face threat landscapes that demand more than traditional tools. Furix AI delivers autonomous detection, response, and compliance across the most complex environments on earth.",
    primaryCTA: { label: "Request Early Access", href: "/#cta" },
    secondaryCTA: { label: "View Pricing", href: "/pricing" },
  },
  painPoints: [
    {
      icon: "AlertTriangle",
      title: "Sophisticated, persistent threat actors",
      description:
        "Nation-state groups and advanced criminal organizations target enterprises with multi-stage attacks that evade legacy signature-based defenses.",
    },
    {
      icon: "Lock",
      title: "Sprawling, heterogeneous infrastructure",
      description:
        "Multi-cloud, on-premise, SaaS, and legacy systems create a fragmented attack surface that no single team can monitor manually.",
    },
    {
      icon: "DollarSign",
      title: "Rising cost of security operations",
      description:
        "Enterprise SOCs spend millions annually on analysts, tools, and incident response — yet dwell times remain unacceptably high.",
    },
    {
      icon: "Shield",
      title: "Regulatory pressure across jurisdictions",
      description:
        "Operating globally means navigating GDPR, CCPA, SOX, PCI DSS, and industry-specific mandates simultaneously, with penalties for non-compliance growing every year.",
    },
  ],
  capabilities: [
    {
      icon: "Brain",
      title: "Autonomous SOC Augmentation",
      description:
        "AI handles tier-1 and tier-2 triage autonomously, freeing your analysts to focus on strategic threat hunting and architecture improvements.",
    },
    {
      icon: "Globe",
      title: "Global Threat Intelligence",
      description:
        "Real-time intelligence feeds enriched with geopolitical context provide early warning of threats targeting your industry and region.",
    },
    {
      icon: "Server",
      title: "Hybrid & Multi-Cloud Coverage",
      description:
        "Full visibility across AWS, Azure, GCP, on-premise data centers, and SaaS applications from a single unified platform.",
    },
    {
      icon: "ShieldCheck",
      title: "Advanced Compliance Automation",
      description:
        "Continuously map controls to SOC 2, ISO 27001, PCI DSS, GDPR, CCPA, SOX, and custom frameworks with automated evidence collection.",
    },
    {
      icon: "Lock",
      title: "Zero-Trust Policy Engine",
      description:
        "Enforce least-privilege access, microsegmentation, and continuous verification across every user, device, and workload.",
    },
    {
      icon: "Activity",
      title: "Real-Time Risk Scoring",
      description:
        "Dynamic risk scores for every asset, identity, and business unit enable prioritized remediation aligned to business impact.",
    },
  ],
  stats: [
    { value: "85%", label: "Reduction in mean-time-to-respond" },
    { value: "$4.2M", label: "Average annual savings per customer" },
    { value: "99.99%", label: "Platform uptime SLA" },
    { value: "15 min", label: "Average onboarding per cloud account" },
  ],
  testimonial: {
    quote:
      "Furix transformed our security operations. We reduced our SOC headcount needs by 40% while actually improving our detection rate and cutting dwell time from days to minutes.",
    author: "Dr. James Whitfield",
    role: "CISO",
    company: "Meridian Financial Group (8,200 employees)",
  },
};

// ─── Government ───
export const government: AudiencePageContent = {
  hero: {
    badge: "GOVERNMENT",
    heading: "Compliance-first security for",
    headingAccent: "the public sector",
    description:
      "Government agencies face unique threats and strict regulatory mandates. Furix AI delivers FedRAMP-ready, FISMA-aligned autonomous security built for the mission-critical demands of public sector IT.",
    primaryCTA: { label: "Request Early Access", href: "/#cta" },
    secondaryCTA: { label: "View Pricing", href: "/pricing" },
  },
  painPoints: [
    {
      icon: "Shield",
      title: "Nation-state cyber threats are escalating",
      description:
        "Government agencies are prime targets for state-sponsored actors conducting espionage, disruption, and data exfiltration campaigns.",
    },
    {
      icon: "Lock",
      title: "Stringent compliance requirements",
      description:
        "FedRAMP, FISMA, NIST 800-53, CMMC, and CJIS frameworks impose rigorous control requirements that are costly and time-intensive to maintain manually.",
    },
    {
      icon: "Clock",
      title: "Modernization moves slowly",
      description:
        "Legacy systems and lengthy procurement cycles leave agencies running outdated defenses while adversaries evolve tactics daily.",
    },
    {
      icon: "Users",
      title: "Workforce and budget constraints",
      description:
        "Competing with private-sector salaries for cybersecurity talent is nearly impossible, leaving critical positions unfilled for months or years.",
    },
  ],
  capabilities: [
    {
      icon: "ShieldCheck",
      title: "FedRAMP-Ready Architecture",
      description:
        "Pre-mapped to FedRAMP Moderate controls with continuous monitoring, automated POA&M tracking, and audit-ready documentation.",
    },
    {
      icon: "Search",
      title: "Advanced Threat Detection",
      description:
        "AI-powered behavioral analysis detects sophisticated intrusions, insider threats, and zero-day exploits across classified and unclassified networks.",
    },
    {
      icon: "Lock",
      title: "Data Sovereignty Controls",
      description:
        "Deploy in GovCloud or on-premise environments with full data residency guarantees and FIPS 140-2 validated encryption.",
    },
    {
      icon: "ClipboardCheck",
      title: "Automated NIST 800-53 Mapping",
      description:
        "Continuously assess and document compliance against NIST 800-53 Rev 5 and NIST CSF 2.0 today, with FedRAMP, FISMA, CMMC, and CJIS mapping shipping next — all anchored to Furix's in-house SCF crosswalk.",
    },
    {
      icon: "TrendingUp",
      title: "Threat Intelligence Sharing",
      description:
        "Bi-directional integration with CISA, ISAC feeds, and STIX/TAXII sources ensures your defenses reflect the latest threat landscape.",
    },
    {
      icon: "Users",
      title: "Dedicated Government Support",
      description:
        "Cleared support personnel, dedicated customer success managers, and 24/7 priority response tailored to government SLAs.",
    },
  ],
  stats: [
    { value: "100%", label: "NIST 800-53 control coverage" },
    { value: "< 2 min", label: "Mean-time-to-detect" },
    { value: "FedRAMP", label: "Ready architecture" },
    { value: "24/7", label: "Cleared support personnel" },
  ],
  testimonial: {
    quote:
      "Furix cut our FISMA audit preparation time by 70% and gave us real-time visibility into threats we previously wouldn't have detected for weeks. It's become mission-critical infrastructure.",
    author: "Colonel (Ret.) Diana Marsh",
    role: "Deputy CIO",
    company: "Federal Civilian Agency",
  },
};
