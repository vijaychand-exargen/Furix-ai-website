import type { ProductPageContent } from "@/lib/types";

// ─── Platform Overview ───
export const platformOverview: ProductPageContent = {
  hero: {
    badge: "Platform",
    heading: "One Unified Platform for",
    headingAccent: "Complete Cyber Defense",
    description:
      "Furix AI brings together asset discovery, vulnerability management, compliance automation, and AI-driven threat detection in a single agentless platform — giving your security team full visibility without the deployment overhead.",
    primaryCTA: { label: "Request Early Access", href: "/#cta" },
    secondaryCTA: { label: "See Platform", href: "/platform" },
  },
  showcaseItems: [
    {
      badge: "Agentless Architecture",
      title: "Deploy in Minutes, Not Months",
      description:
        "Furix AI connects to your infrastructure through API integrations — no agents to install, no endpoints to manage. Get full visibility across cloud, on-prem, and hybrid environments from day one.",
      features: [
        "Zero-footprint deployment with API-only connectivity",
        "Native integrations with AWS, Azure, GCP, and 50+ tools",
        "Real-time asset discovery without network scanning",
        "Automatic topology mapping across all environments",
      ],
    },
    {
      badge: "AI-Powered Intelligence",
      title: "Context-Aware Security Decisions",
      description:
        "Our AI engine correlates signals across every layer of your stack — assets, vulnerabilities, compliance gaps, and threat indicators — so your team focuses on what actually matters.",
      features: [
        "Cross-domain correlation of security signals",
        "Dynamic risk scoring based on business context",
        "Automated prioritization that reduces alert noise by 90%",
        "Continuous learning from your environment's unique patterns",
      ],
    },
    {
      badge: "Unified Dashboard",
      title: "Single Pane of Glass for Security Operations",
      description:
        "Replace a dozen point tools with one cohesive platform. Every finding, every asset, every compliance requirement — accessible from a single interface with role-based views for every stakeholder.",
      features: [
        "Executive dashboards with real-time risk posture",
        "Analyst workbenches with deep investigation tools",
        "Compliance officer views mapped to specific frameworks",
        "Custom reporting and automated stakeholder briefings",
      ],
    },
  ],
  benefits: [
    {
      icon: "Layers",
      title: "Unified Visibility",
      description:
        "See every asset, vulnerability, and threat across your entire infrastructure in one place — no blind spots.",
    },
    {
      icon: "Zap",
      title: "Rapid Deployment",
      description:
        "Go from sign-up to full visibility in under an hour with our agentless, API-first architecture.",
    },
    {
      icon: "Brain",
      title: "AI-Driven Prioritization",
      description:
        "Focus on the vulnerabilities and threats that pose real risk to your business, not just high CVSS scores.",
    },
    {
      icon: "Shield",
      title: "Continuous Compliance",
      description:
        "Automatically map your security posture to 25+ regulatory frameworks with evidence collection built in.",
    },
    {
      icon: "TrendingUp",
      title: "Measurable Risk Reduction",
      description:
        "Track your security posture improvements over time with quantifiable risk metrics and trend analysis.",
    },
    {
      icon: "Settings",
      title: "Seamless Integrations",
      description:
        "Connect to your existing security stack — SIEM, SOAR, ticketing, and CI/CD — with pre-built integrations.",
    },
  ],
  processSteps: [
    {
      number: "01",
      title: "Connect Your Infrastructure",
      description:
        "Link your cloud accounts, on-prem systems, and security tools through our secure API integrations. No agents, no scripts, no network changes required.",
    },
    {
      number: "02",
      title: "Discover & Analyze",
      description:
        "Furix AI automatically discovers every asset, maps relationships, identifies vulnerabilities, and assesses compliance — building a living model of your security posture.",
    },
    {
      number: "03",
      title: "Prioritize & Remediate",
      description:
        "Act on AI-prioritized findings with contextual remediation guidance. Track progress, measure risk reduction, and demonstrate compliance — all from one platform.",
    },
  ],
  stats: [
    { value: "95%", label: "Reduction in mean time to detect" },
    { value: "90%", label: "Less alert noise with AI prioritization" },
    { value: "<1hr", label: "Time to full platform deployment" },
    { value: "25+", label: "Compliance frameworks supported" },
  ],
};

// ─── Asset Inventory ───
export const assetInventory: ProductPageContent = {
  hero: {
    badge: "Asset Inventory",
    heading: "Complete Asset Discovery &",
    headingAccent: "Continuous Inventory",
    description:
      "You can't protect what you can't see. Furix AI automatically discovers and catalogs every asset across your cloud, on-prem, and hybrid environments — giving you a continuously updated, single source of truth.",
    primaryCTA: { label: "Request Early Access", href: "/#cta" },
    secondaryCTA: { label: "See Platform", href: "/platform" },
  },
  showcaseItems: [
    {
      badge: "Auto-Discovery",
      title: "Find Every Asset, Everywhere",
      description:
        "Our agentless discovery engine maps your entire infrastructure through API integrations — uncovering shadow IT, orphaned resources, and misconfigured services that traditional tools miss.",
      features: [
        "Agentless discovery across cloud and on-prem environments",
        "Shadow IT identification and rogue asset detection",
        "Automatic classification by criticality and business function",
        "Real-time inventory updates as your environment changes",
      ],
    },
    {
      badge: "Relationship Mapping",
      title: "Understand Your Attack Surface",
      description:
        "Furix AI doesn't just list assets — it maps the relationships between them. Understand dependencies, data flows, and blast radius so you can assess true risk.",
      features: [
        "Interactive topology maps with dependency visualization",
        "Data flow mapping between services and datastores",
        "Blast radius analysis for critical asset compromise",
        "Network segmentation validation and gap detection",
      ],
    },
    {
      badge: "Lifecycle Management",
      title: "Track Assets from Provisioning to Decommission",
      description:
        "Monitor asset health, ownership, and compliance status throughout their lifecycle. Get alerted when assets drift from policy or approach end-of-life.",
      features: [
        "Ownership assignment and accountability tracking",
        "End-of-life and end-of-support monitoring",
        "Configuration drift detection and alerting",
        "Automated tagging and metadata enrichment",
      ],
    },
  ],
  benefits: [
    {
      icon: "Eye",
      title: "Complete Visibility",
      description:
        "Discover 100% of your assets including shadow IT, ephemeral cloud resources, and unmanaged endpoints.",
    },
    {
      icon: "Search",
      title: "Shadow IT Discovery",
      description:
        "Identify unauthorized services, rogue cloud accounts, and unmanaged assets before attackers find them.",
    },
    {
      icon: "Layers",
      title: "Dependency Mapping",
      description:
        "Visualize how assets connect and depend on each other to understand the true blast radius of any incident.",
    },
    {
      icon: "Activity",
      title: "Real-Time Updates",
      description:
        "Your inventory stays current with continuous monitoring — no more stale spreadsheets or quarterly audits.",
    },
    {
      icon: "Target",
      title: "Risk-Based Classification",
      description:
        "Automatically classify assets by business criticality, data sensitivity, and exposure level.",
    },
    {
      icon: "FileCheck",
      title: "Audit-Ready Reports",
      description:
        "Generate comprehensive asset inventories for compliance audits with a single click.",
    },
  ],
  processSteps: [
    {
      number: "01",
      title: "Connect Your Environments",
      description:
        "Integrate cloud accounts, virtualization platforms, container orchestrators, and network infrastructure through secure API connections.",
    },
    {
      number: "02",
      title: "Automatic Discovery & Classification",
      description:
        "Furix AI scans and catalogs every asset, classifies it by type and criticality, and maps relationships between resources.",
    },
    {
      number: "03",
      title: "Continuous Monitoring & Alerting",
      description:
        "Receive real-time alerts when new assets appear, configurations drift, or assets approach end-of-life status.",
    },
  ],
  stats: [
    { value: "100%", label: "Asset coverage across environments" },
    { value: "30%", label: "More assets found vs. traditional tools" },
    { value: "Real-time", label: "Inventory updates and drift detection" },
    { value: "50+", label: "Native integrations supported" },
  ],
};

// ─── Compliance ───
export const platformCompliance: ProductPageContent = {
  hero: {
    badge: "Compliance",
    heading: "Automated Compliance Mapping to",
    headingAccent: "25+ Frameworks",
    description:
      "Stop spending months preparing for audits. Furix AI continuously maps your security controls to regulatory requirements, collects evidence automatically, and identifies compliance gaps before auditors do.",
    primaryCTA: { label: "Request Early Access", href: "/#cta" },
    secondaryCTA: { label: "See Platform", href: "/platform" },
  },
  showcaseItems: [
    {
      badge: "Framework Mapping",
      title: "One Control, Many Frameworks",
      description:
        "Furix AI maps your security controls to multiple compliance frameworks simultaneously. Implement a control once and see it satisfy requirements across SOC 2, ISO 27001, HIPAA, PCI DSS, NIST, and more.",
      features: [
        "Cross-framework control mapping with overlap detection",
        "Support for SOC 2, ISO 27001, HIPAA, PCI DSS, NIST 800-53, and 20+ more",
        "Custom framework support for internal policies",
        "Gap analysis showing exactly what's missing per framework",
      ],
    },
    {
      badge: "Evidence Collection",
      title: "Automated Evidence Gathering",
      description:
        "Eliminate the manual scramble of audit preparation. Furix AI continuously collects and organizes evidence from your infrastructure, producing audit-ready documentation on demand.",
      features: [
        "Automatic evidence collection from connected systems",
        "Timestamped audit trails for every control assertion",
        "Pre-built evidence packages for common audit requests",
        "Exportable reports in auditor-friendly formats",
      ],
    },
    {
      badge: "Continuous Monitoring",
      title: "Stay Compliant Between Audits",
      description:
        "Compliance isn't a point-in-time event. Furix AI monitors your controls continuously, alerting you the moment something drifts out of compliance so you can remediate before it becomes a finding.",
      features: [
        "Real-time compliance posture scoring per framework",
        "Automated alerts when controls degrade or fail",
        "Trend analysis showing compliance improvements over time",
        "Scheduled compliance reports for stakeholders",
      ],
    },
  ],
  benefits: [
    {
      icon: "ClipboardCheck",
      title: "Audit-Ready Anytime",
      description:
        "Maintain continuous audit readiness with automated evidence collection and pre-built compliance packages.",
    },
    {
      icon: "Layers",
      title: "Multi-Framework Coverage",
      description:
        "Map controls to 25+ frameworks simultaneously, eliminating duplicate effort across compliance programs.",
    },
    {
      icon: "TrendingUp",
      title: "Compliance Trending",
      description:
        "Track your compliance posture over time with clear metrics showing progress and areas needing attention.",
    },
    {
      icon: "AlertTriangle",
      title: "Drift Detection",
      description:
        "Get instant alerts when controls fall out of compliance so you can remediate before your next audit.",
    },
    {
      icon: "Zap",
      title: "80% Faster Audits",
      description:
        "Reduce audit preparation time dramatically with automated evidence gathering and organized documentation.",
    },
    {
      icon: "Globe",
      title: "Global Framework Support",
      description:
        "Cover international regulations including GDPR, DORA, NIS2, and region-specific requirements.",
    },
  ],
  processSteps: [
    {
      number: "01",
      title: "Select Your Frameworks",
      description:
        "Choose from 25+ supported compliance frameworks or add custom internal policies. Furix AI maps your existing controls automatically.",
    },
    {
      number: "02",
      title: "Automated Assessment",
      description:
        "The platform evaluates your infrastructure against each framework's requirements, identifies gaps, and begins collecting evidence.",
    },
    {
      number: "03",
      title: "Continuous Compliance",
      description:
        "Monitor compliance posture in real time, receive drift alerts, and generate audit-ready reports whenever needed.",
    },
  ],
  stats: [
    { value: "25+", label: "Compliance frameworks supported" },
    { value: "80%", label: "Reduction in audit preparation time" },
    { value: "24/7", label: "Continuous compliance monitoring" },
    { value: "1-click", label: "Audit-ready report generation" },
  ],
};

// ─── Vulnerability Management ───
export const vulnerabilityManagement: ProductPageContent = {
  hero: {
    badge: "Vulnerability Management",
    heading: "Context-Aware Vulnerability",
    headingAccent: "Prioritization",
    description:
      "Not all vulnerabilities are equal. Furix AI combines CVSS scores with asset criticality, exploit availability, network exposure, and business context to surface the vulnerabilities that actually threaten your organization.",
    primaryCTA: { label: "Request Early Access", href: "/#cta" },
    secondaryCTA: { label: "See Platform", href: "/platform" },
  },
  showcaseItems: [
    {
      badge: "Smart Prioritization",
      title: "Focus on What Actually Matters",
      description:
        "Traditional scanners flood you with thousands of CVEs sorted by CVSS score. Furix AI analyzes exploitability, asset context, and business impact to surface the 5% of vulnerabilities that represent 95% of your risk.",
      features: [
        "Multi-factor risk scoring beyond CVSS",
        "Exploit availability and weaponization tracking",
        "Asset criticality and business impact weighting",
        "Network reachability and exposure analysis",
      ],
    },
    {
      badge: "Remediation Guidance",
      title: "Actionable Fix Recommendations",
      description:
        "Don't just know what's wrong — know how to fix it. Furix AI provides specific remediation steps, patch references, and compensating controls for every prioritized vulnerability.",
      features: [
        "Step-by-step remediation playbooks",
        "Patch availability tracking and deployment guidance",
        "Compensating control recommendations when patching isn't possible",
        "Integration with ticketing systems for automated assignment",
      ],
    },
  ],
  benefits: [
    {
      icon: "Target",
      title: "Contextual Prioritization",
      description:
        "Go beyond CVSS scores with risk rankings that factor in your specific environment, asset value, and threat landscape.",
    },
    {
      icon: "TrendingUp",
      title: "Risk Trend Tracking",
      description:
        "Monitor your vulnerability risk posture over time and measure the effectiveness of your remediation efforts.",
    },
    {
      icon: "Zap",
      title: "Faster Remediation",
      description:
        "Cut mean time to remediate by 60% with AI-generated fix recommendations and automated ticketing workflows.",
    },
    {
      icon: "BarChart3",
      title: "Executive Reporting",
      description:
        "Generate board-ready vulnerability reports that communicate risk in business terms, not just technical jargon.",
    },
    {
      icon: "Search",
      title: "Exploit Intelligence",
      description:
        "Track real-world exploit activity and zero-day disclosures to reprioritize vulnerabilities as threats evolve.",
    },
  ],
  processSteps: [
    {
      number: "01",
      title: "Aggregate & Normalize",
      description:
        "Furix AI ingests findings from your existing scanners and its own discovery, deduplicating and normalizing vulnerabilities across sources.",
    },
    {
      number: "02",
      title: "Contextualize & Prioritize",
      description:
        "Each vulnerability is scored using asset criticality, exploit availability, network exposure, and business context to produce a true risk ranking.",
    },
    {
      number: "03",
      title: "Remediate & Verify",
      description:
        "Follow AI-generated remediation guidance, track progress through integrated workflows, and verify fixes with automated rescanning.",
    },
  ],
  stats: [
    { value: "95%", label: "Reduction in vulnerability noise" },
    { value: "60%", label: "Faster mean time to remediate" },
    { value: "5x", label: "More efficient patching cycles" },
    { value: "Real-time", label: "Exploit intelligence updates" },
  ],
};

// ─── AI Risk Management ───
export const aiRiskManagement: ProductPageContent = {
  hero: {
    badge: "AI Risk Management",
    heading: "AI-Powered Risk Scoring &",
    headingAccent: "Intelligent Analysis",
    description:
      "Transform raw security data into actionable risk intelligence. Furix AI's risk engine continuously evaluates your organization's threat exposure, quantifies risk in business terms, and recommends the highest-impact actions.",
    primaryCTA: { label: "Request Early Access", href: "/#cta" },
    secondaryCTA: { label: "See Platform", href: "/platform" },
  },
  showcaseItems: [
    {
      badge: "Dynamic Risk Scoring",
      title: "Quantified Risk in Real Time",
      description:
        "Our AI engine analyzes hundreds of signals — from vulnerability density to compliance gaps to threat intelligence — producing a dynamic risk score that reflects your true security posture at any given moment.",
      features: [
        "Continuous risk scoring updated in real time",
        "Multi-dimensional analysis across assets, vulnerabilities, and threats",
        "Business-context weighting for accurate impact assessment",
        "Historical trend analysis for risk trajectory forecasting",
      ],
    },
    {
      badge: "Predictive Analytics",
      title: "Anticipate Threats Before They Strike",
      description:
        "Furix AI uses machine learning to identify patterns that precede security incidents, enabling your team to take preventive action rather than reactive response.",
      features: [
        "Behavioral anomaly detection across your environment",
        "Attack path modeling showing likely compromise routes",
        "Predictive risk scoring based on emerging threat patterns",
        "What-if analysis for evaluating remediation impact",
      ],
    },
    {
      badge: "Risk Communication",
      title: "Speak the Language of the Business",
      description:
        "Translate technical risk data into business impact metrics that resonate with executives, board members, and non-technical stakeholders.",
      features: [
        "Financial impact estimates for risk scenarios",
        "Board-ready risk dashboards and reports",
        "Risk appetite alignment and threshold monitoring",
        "Peer benchmarking against industry standards",
      ],
    },
  ],
  benefits: [
    {
      icon: "Brain",
      title: "Intelligent Analysis",
      description:
        "AI correlates signals across your entire stack to deliver risk insights no manual process could produce.",
    },
    {
      icon: "BarChart3",
      title: "Quantified Risk",
      description:
        "Move beyond heat maps to precise risk quantification that ties security metrics to business outcomes.",
    },
    {
      icon: "TrendingUp",
      title: "Predictive Insights",
      description:
        "Anticipate emerging risks with ML models trained on global threat intelligence and your environment's patterns.",
    },
    {
      icon: "Target",
      title: "Actionable Recommendations",
      description:
        "Receive prioritized remediation actions ranked by risk reduction impact — not just a list of problems.",
    },
    {
      icon: "Users",
      title: "Stakeholder Reporting",
      description:
        "Generate role-specific risk reports for analysts, managers, executives, and board members.",
    },
  ],
  processSteps: [
    {
      number: "01",
      title: "Data Ingestion & Correlation",
      description:
        "Furix AI aggregates security data from every connected source, normalizing and correlating signals to build a comprehensive risk model.",
    },
    {
      number: "02",
      title: "AI-Powered Risk Analysis",
      description:
        "Machine learning models evaluate your risk posture across multiple dimensions, scoring assets and identifying the highest-impact exposure areas.",
    },
    {
      number: "03",
      title: "Recommendations & Action",
      description:
        "Receive prioritized, actionable recommendations that maximize risk reduction per effort invested, with progress tracking built in.",
    },
  ],
  stats: [
    { value: "500+", label: "Risk signals correlated in real time" },
    { value: "85%", label: "Accuracy in predicting incident likelihood" },
    { value: "40%", label: "Average risk reduction in 90 days" },
    { value: "3x", label: "Faster risk assessment cycles" },
  ],
};

// ─── AI Threat Detection ───
export const aiThreatDetection: ProductPageContent = {
  hero: {
    badge: "AI Threat Detection",
    heading: "Autonomous Threat",
    headingAccent: "Identification & Response",
    description:
      "Detect sophisticated threats that rule-based systems miss. Furix AI's threat detection engine uses behavioral analysis, anomaly detection, and threat intelligence correlation to identify attacks in real time.",
    primaryCTA: { label: "Request Early Access", href: "/#cta" },
    secondaryCTA: { label: "See Platform", href: "/platform" },
  },
  showcaseItems: [
    {
      badge: "Behavioral Analysis",
      title: "Detect the Unknown",
      description:
        "Traditional detection relies on known signatures. Furix AI builds behavioral baselines for your environment and flags deviations that indicate compromise — catching zero-days, insider threats, and novel attack techniques.",
      features: [
        "User and entity behavior analytics (UEBA)",
        "Baseline modeling with automatic drift detection",
        "Zero-day and fileless attack detection",
        "Insider threat identification through behavioral anomalies",
      ],
    },
    {
      badge: "Threat Intelligence",
      title: "Global Threat Context, Local Relevance",
      description:
        "Furix AI enriches every detection with curated threat intelligence from global feeds, dark web monitoring, and industry-specific sources — so you understand not just what happened, but who's behind it and why.",
      features: [
        "Real-time threat intelligence feed integration",
        "Indicator of compromise (IoC) matching and enrichment",
        "Threat actor profiling and TTP mapping to MITRE ATT&CK",
        "Industry-specific threat landscape briefings",
      ],
    },
    {
      badge: "Automated Response",
      title: "Contain Threats at Machine Speed",
      description:
        "When seconds matter, automated response capabilities isolate threats before they spread. Furix AI triggers containment actions through your existing security tools based on configurable playbooks.",
      features: [
        "Automated containment actions through existing tooling",
        "Customizable response playbooks with approval workflows",
        "Automatic evidence preservation for forensic analysis",
        "Escalation paths with full context for analyst review",
      ],
    },
  ],
  benefits: [
    {
      icon: "Shield",
      title: "Advanced Detection",
      description:
        "Catch sophisticated threats including zero-days, lateral movement, and living-off-the-land attacks that evade traditional tools.",
    },
    {
      icon: "Zap",
      title: "Real-Time Response",
      description:
        "Reduce dwell time from months to minutes with automated detection and containment capabilities.",
    },
    {
      icon: "Brain",
      title: "AI-Powered Triage",
      description:
        "Eliminate false positive fatigue with AI that filters noise and surfaces only genuine threats for analyst attention.",
    },
    {
      icon: "Eye",
      title: "Full Kill Chain Visibility",
      description:
        "Track attacks across every stage of the kill chain with correlated alerts that tell the complete story.",
    },
    {
      icon: "Globe",
      title: "Threat Intelligence",
      description:
        "Enrich detections with global threat intelligence, IoC feeds, and MITRE ATT&CK mapping for complete context.",
    },
  ],
  processSteps: [
    {
      number: "01",
      title: "Baseline & Learn",
      description:
        "Furix AI establishes behavioral baselines for your users, services, and network patterns, learning what 'normal' looks like in your unique environment.",
    },
    {
      number: "02",
      title: "Detect & Correlate",
      description:
        "Anomalies and threat signals are correlated across data sources in real time, building attack narratives that surface true threats.",
    },
    {
      number: "03",
      title: "Respond & Contain",
      description:
        "Automated playbooks trigger containment actions, while analysts receive fully contextualized alerts with recommended next steps.",
    },
  ],
  stats: [
    { value: "95%", label: "Reduction in mean time to detect" },
    { value: "99.5%", label: "True positive rate on critical alerts" },
    { value: "<5min", label: "Average time to automated containment" },
    { value: "MITRE", label: "Full ATT&CK framework coverage" },
  ],
};

// ─── SIEM ───
export const siem: ProductPageContent = {
  hero: {
    badge: "SIEM",
    heading: "Next-Generation Security Information &",
    headingAccent: "Event Management",
    description:
      "Legacy SIEMs drown you in logs and alerts. Furix AI's next-gen SIEM combines high-performance log ingestion with AI-powered analysis, delivering actionable security insights instead of raw data.",
    primaryCTA: { label: "Request Early Access", href: "/#cta" },
    secondaryCTA: { label: "See Platform", href: "/platform" },
  },
  showcaseItems: [
    {
      badge: "Smart Ingestion",
      title: "Ingest Everything, Pay for What Matters",
      description:
        "Our intelligent ingestion tier automatically classifies log sources, applies retention policies, and optimizes storage — so you can ingest all your data without runaway costs.",
      features: [
        "Unlimited log source support with automatic parsing",
        "Intelligent tiered storage for cost optimization",
        "Real-time normalization across 200+ log formats",
        "Custom parser support for proprietary log sources",
      ],
    },
    {
      badge: "AI-Powered Analytics",
      title: "From Logs to Intelligence",
      description:
        "Furix AI goes beyond simple correlation rules. Machine learning models analyze log patterns, detect anomalies, and build attack timelines — transforming raw logs into security intelligence.",
      features: [
        "ML-driven log analysis and anomaly detection",
        "Automatic attack timeline reconstruction",
        "Cross-source correlation with context enrichment",
        "Custom detection rules with a no-code builder",
      ],
    },
  ],
  benefits: [
    {
      icon: "Server",
      title: "Scalable Ingestion",
      description:
        "Handle terabytes of daily log data with a cloud-native architecture that scales automatically to meet demand.",
    },
    {
      icon: "Brain",
      title: "AI-Driven Analysis",
      description:
        "Move beyond static correlation rules with machine learning that detects patterns humans and rules engines miss.",
    },
    {
      icon: "Search",
      title: "Lightning-Fast Search",
      description:
        "Search across petabytes of historical log data in seconds with our optimized query engine.",
    },
    {
      icon: "BarChart3",
      title: "Custom Dashboards",
      description:
        "Build real-time dashboards and visualizations tailored to your security operations and reporting needs.",
    },
    {
      icon: "Lock",
      title: "Compliance Retention",
      description:
        "Meet regulatory log retention requirements with configurable policies and tamper-proof storage.",
    },
  ],
  processSteps: [
    {
      number: "01",
      title: "Connect Log Sources",
      description:
        "Integrate your log sources through pre-built connectors or custom parsers. Furix AI automatically normalizes and enriches incoming data.",
    },
    {
      number: "02",
      title: "Analyze & Detect",
      description:
        "AI models and correlation rules work in parallel to identify threats, anomalies, and compliance events across all ingested data.",
    },
    {
      number: "03",
      title: "Investigate & Act",
      description:
        "Use powerful search and investigation tools to dig into detections, reconstruct timelines, and trigger response actions.",
    },
  ],
  stats: [
    { value: "200+", label: "Log source integrations supported" },
    { value: "10TB+", label: "Daily ingestion capacity" },
    { value: "<1sec", label: "Average search response time" },
    { value: "90%", label: "Reduction in false positive alerts" },
  ],
};

// ─── Cloud Security ───
export const cloudSecurity: ProductPageContent = {
  hero: {
    badge: "Cloud Security",
    heading: "Multi-Cloud Posture",
    headingAccent: "Management & Protection",
    description:
      "Secure your cloud infrastructure across AWS, Azure, and GCP from a single platform. Furix AI continuously monitors configurations, detects misconfigurations, and enforces security policies across every cloud account.",
    primaryCTA: { label: "Request Early Access", href: "/#cta" },
    secondaryCTA: { label: "See Platform", href: "/platform" },
  },
  showcaseItems: [
    {
      badge: "CSPM",
      title: "Continuous Cloud Posture Management",
      description:
        "Furix AI evaluates your cloud configurations against security best practices and compliance standards, identifying misconfigurations that create risk — from overly permissive IAM roles to unencrypted storage buckets.",
      features: [
        "1,000+ security checks across AWS, Azure, and GCP",
        "CIS benchmark and cloud-native best practice validation",
        "IAM analysis with least-privilege recommendations",
        "Auto-remediation for common misconfigurations",
      ],
    },
    {
      badge: "Cloud Workload Protection",
      title: "Secure Every Workload",
      description:
        "Monitor containers, serverless functions, and virtual machines for vulnerabilities, malware, and runtime anomalies — all without deploying agents into your workloads.",
      features: [
        "Container and Kubernetes security scanning",
        "Serverless function analysis and permission auditing",
        "VM vulnerability assessment without agents",
        "Runtime anomaly detection for active workloads",
      ],
    },
    {
      badge: "Multi-Cloud Governance",
      title: "One Policy, Every Cloud",
      description:
        "Define security policies once and enforce them consistently across all your cloud providers. Furix AI normalizes cloud-native controls into a unified policy framework.",
      features: [
        "Unified policy engine across AWS, Azure, and GCP",
        "Policy-as-code support with CI/CD integration",
        "Drift detection and automatic policy enforcement",
        "Cost optimization recommendations alongside security fixes",
      ],
    },
  ],
  benefits: [
    {
      icon: "Cloud",
      title: "Multi-Cloud Support",
      description:
        "Manage security across AWS, Azure, GCP, and hybrid environments from a single unified platform.",
    },
    {
      icon: "ShieldCheck",
      title: "Misconfiguration Detection",
      description:
        "Identify and remediate cloud misconfigurations before attackers exploit them, with 1,000+ built-in checks.",
    },
    {
      icon: "Lock",
      title: "IAM Security",
      description:
        "Analyze identity and access management policies to enforce least-privilege and detect privilege escalation paths.",
    },
    {
      icon: "Settings",
      title: "Auto-Remediation",
      description:
        "Fix common misconfigurations automatically with pre-approved remediation actions and approval workflows.",
    },
    {
      icon: "Globe",
      title: "Regulatory Compliance",
      description:
        "Map cloud configurations to compliance frameworks including CIS, SOC 2, PCI DSS, and HIPAA.",
    },
    {
      icon: "Activity",
      title: "Runtime Protection",
      description:
        "Detect and respond to runtime threats across containers, serverless, and virtual machines in real time.",
    },
  ],
  processSteps: [
    {
      number: "01",
      title: "Connect Cloud Accounts",
      description:
        "Link your AWS, Azure, and GCP accounts through read-only API access. Furix AI begins scanning configurations within minutes.",
    },
    {
      number: "02",
      title: "Assess & Prioritize",
      description:
        "The platform evaluates your cloud posture against 1,000+ checks, prioritizing findings by risk severity and blast radius.",
    },
    {
      number: "03",
      title: "Remediate & Enforce",
      description:
        "Fix misconfigurations with one-click remediation or automated policies, and enforce guardrails to prevent recurrence.",
    },
  ],
  stats: [
    { value: "1,000+", label: "Security checks across cloud providers" },
    { value: "3", label: "Major cloud platforms supported" },
    { value: "< 10min", label: "Time to first cloud security assessment" },
    { value: "70%", label: "Reduction in cloud misconfigurations" },
  ],
};
