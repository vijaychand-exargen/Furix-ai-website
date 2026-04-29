import type { ProductPageContent } from "@/lib/types";

// ─── Solutions Overview ───
export const solutionsOverview: ProductPageContent = {
  hero: {
    badge: "SOLUTIONS",
    heading: "Enterprise Security,",
    headingAccent: "Simplified",
    description:
      "Furix AI delivers a comprehensive suite of agentless cybersecurity solutions that unify risk management, compliance, and threat protection into a single AI-powered platform.",
    primaryCTA: { label: "Request Early Access", href: "/#cta" },
    secondaryCTA: { label: "See All Solutions", href: "/solutions" },
  },
  showcaseItems: [
    {
      badge: "UNIFIED PLATFORM",
      title: "One platform for your entire security posture",
      description:
        "Consolidate fragmented security tools into a single pane of glass. Furix AI connects to your cloud, SaaS, and on-prem infrastructure without deploying a single agent.",
      features: [
        "Agentless discovery across all environments",
        "Real-time risk scoring and prioritization",
        "Automated compliance mapping to major frameworks",
        "AI-driven remediation recommendations",
      ],
    },
    {
      badge: "AI-POWERED",
      title: "Intelligence that learns your environment",
      description:
        "Our machine learning models continuously analyze your security telemetry to surface the threats that matter most, reducing alert fatigue and accelerating response times.",
      features: [
        "Behavioral anomaly detection",
        "Contextual threat intelligence correlation",
        "Predictive risk modeling",
        "Natural language security queries",
      ],
    },
    {
      badge: "ENTERPRISE READY",
      title: "Built for scale, designed for teams",
      description:
        "From startups to Fortune 500, Furix AI scales with your organization while providing role-based visibility and workflows tailored to every stakeholder.",
      features: [
        "Multi-tenant architecture",
        "Role-based access controls",
        "Executive dashboards and reporting",
        "API-first integrations",
      ],
    },
  ],
  benefits: [
    {
      icon: "Shield",
      title: "Agentless Deployment",
      description:
        "Connect your entire infrastructure in minutes with zero agents, zero friction, and zero performance impact.",
    },
    {
      icon: "Brain",
      title: "AI-Driven Insights",
      description:
        "Leverage machine learning to cut through noise and focus on the vulnerabilities that pose real risk.",
    },
    {
      icon: "Target",
      title: "Risk Prioritization",
      description:
        "Automatically rank threats by exploitability, business context, and blast radius so your team acts on what matters.",
    },
    {
      icon: "ClipboardCheck",
      title: "Continuous Compliance",
      description:
        "Map your controls to SOC 2, ISO 27001, HIPAA, PCI DSS, and more with always-current evidence collection.",
    },
    {
      icon: "Zap",
      title: "Automated Remediation",
      description:
        "Resolve misconfigurations and vulnerabilities automatically with AI-generated playbooks and one-click fixes.",
    },
    {
      icon: "TrendingUp",
      title: "Measurable ROI",
      description:
        "Reduce mean time to remediation by up to 90% and cut tool sprawl costs by consolidating into one platform.",
    },
  ],
  processSteps: [
    {
      number: "01",
      title: "Connect",
      description:
        "Integrate your cloud accounts, SaaS apps, and infrastructure in minutes using read-only API connections. No agents required.",
    },
    {
      number: "02",
      title: "Discover",
      description:
        "Furix AI automatically inventories assets, maps relationships, and identifies risks across your entire environment.",
    },
    {
      number: "03",
      title: "Protect",
      description:
        "Receive prioritized findings, automated remediation guidance, and continuous monitoring to keep your organization secure.",
    },
  ],
  stats: [
    { value: "90%", label: "Faster remediation" },
    { value: "100+", label: "Integrations supported" },
    { value: "50%", label: "Reduction in tool costs" },
    { value: "<5 min", label: "Time to first insight" },
  ],
};

// ─── Risk Operations ───
export const riskOperations: ProductPageContent = {
  hero: {
    badge: "RISK OPERATIONS",
    heading: "Unified Risk Management,",
    headingAccent: "Real-Time Clarity",
    description:
      "Centralize risk visibility across your entire digital estate. Furix AI aggregates, correlates, and prioritizes risks so your security team can focus on what truly matters.",
    primaryCTA: { label: "Request Early Access", href: "/#cta" },
    secondaryCTA: { label: "See All Solutions", href: "/solutions" },
  },
  showcaseItems: [
    {
      badge: "RISK AGGREGATION",
      title: "Single source of truth for all risk data",
      description:
        "Ingest findings from cloud providers, vulnerability scanners, identity platforms, and more into one normalized risk register that updates in real time.",
      features: [
        "Cross-platform risk normalization",
        "Automatic asset-to-risk mapping",
        "Business-context enrichment",
        "Deduplicated and correlated findings",
      ],
    },
    {
      badge: "PRIORITIZATION ENGINE",
      title: "Focus on the risks that move the needle",
      description:
        "Our AI-powered risk engine scores every finding based on exploitability, asset criticality, exposure, and business impact so you remediate in the right order.",
      features: [
        "Dynamic risk scoring algorithms",
        "Exploitability and reachability analysis",
        "Asset criticality weighting",
        "SLA-based remediation tracking",
      ],
    },
  ],
  benefits: [
    {
      icon: "BarChart3",
      title: "Executive Dashboards",
      description:
        "Give leadership real-time visibility into organizational risk posture with board-ready visualizations.",
    },
    {
      icon: "Layers",
      title: "Cross-Cloud Visibility",
      description:
        "Aggregate risk data from AWS, Azure, GCP, and hybrid environments into a single unified view.",
    },
    {
      icon: "Target",
      title: "Smart Prioritization",
      description:
        "AI-driven scoring ensures your team works on the highest-impact risks first, every time.",
    },
    {
      icon: "TrendingUp",
      title: "Trend Analysis",
      description:
        "Track risk trends over time to measure security program effectiveness and forecast future exposure.",
    },
    {
      icon: "Users",
      title: "Team Workflows",
      description:
        "Assign, track, and manage risk remediation across teams with built-in ticketing and SLA tracking.",
    },
  ],
  processSteps: [
    {
      number: "01",
      title: "Aggregate",
      description:
        "Connect your security tools and cloud accounts to funnel all risk data into the Furix AI risk register.",
    },
    {
      number: "02",
      title: "Prioritize",
      description:
        "Our AI engine scores and ranks every finding by real-world exploitability and business impact.",
    },
    {
      number: "03",
      title: "Operate",
      description:
        "Assign ownership, track remediation progress, and report on risk reduction with automated workflows.",
    },
  ],
  stats: [
    { value: "10x", label: "Faster risk triage" },
    { value: "360\u00B0", label: "Risk visibility" },
    { value: "85%", label: "Reduction in duplicate findings" },
    { value: "24/7", label: "Continuous monitoring" },
  ],
};

// ─── Compliance ───
export const solutionsCompliance: ProductPageContent = {
  hero: {
    badge: "COMPLIANCE",
    heading: "Continuous Compliance,",
    headingAccent: "Zero Manual Effort",
    description:
      "Automate evidence collection, control mapping, and audit preparation across every major compliance framework. Stay audit-ready 365 days a year with Furix AI.",
    primaryCTA: { label: "Request Early Access", href: "/#cta" },
    secondaryCTA: { label: "See All Solutions", href: "/solutions" },
  },
  showcaseItems: [
    {
      badge: "AUTO-MAPPING",
      title: "Map controls to frameworks automatically",
      description:
        "Furix AI continuously maps your security controls to SOC 2, ISO 27001, HIPAA, PCI DSS, NIST, and dozens of other frameworks without manual spreadsheet work.",
      features: [
        "Support for 30+ compliance frameworks",
        "Automatic control-to-requirement mapping",
        "Gap analysis with remediation guidance",
        "Custom framework support",
      ],
    },
    {
      badge: "EVIDENCE ENGINE",
      title: "Automated evidence collection and storage",
      description:
        "Continuously collect, organize, and version evidence artifacts from your connected systems so you are always prepared for your next audit.",
      features: [
        "Automated screenshot and log capture",
        "Version-controlled evidence repository",
        "Auditor-ready export packages",
        "Evidence freshness monitoring",
      ],
    },
    {
      badge: "AUDIT READINESS",
      title: "Walk into every audit with confidence",
      description:
        "Real-time compliance dashboards show your readiness posture at a glance, with drill-down views for every control and requirement.",
      features: [
        "Live compliance scorecards",
        "Control owner accountability tracking",
        "Audit timeline and task management",
        "Auditor collaboration portal",
      ],
    },
  ],
  benefits: [
    {
      icon: "ClipboardCheck",
      title: "Always Audit-Ready",
      description:
        "Continuous monitoring and automated evidence collection means you are prepared for any audit at any time.",
    },
    {
      icon: "FileCheck",
      title: "30+ Frameworks",
      description:
        "Out-of-the-box support for SOC 2, ISO 27001, HIPAA, PCI DSS, NIST CSF, GDPR, and many more.",
    },
    {
      icon: "Zap",
      title: "80% Less Manual Work",
      description:
        "Automate the tedious parts of compliance so your team can focus on building a stronger security program.",
    },
    {
      icon: "Eye",
      title: "Real-Time Visibility",
      description:
        "Track compliance posture in real time with dashboards tailored for security teams, leadership, and auditors.",
    },
    {
      icon: "Settings",
      title: "Custom Frameworks",
      description:
        "Build custom compliance frameworks to meet internal policies or industry-specific regulatory requirements.",
    },
  ],
  processSteps: [
    {
      number: "01",
      title: "Map",
      description:
        "Connect your infrastructure and Furix AI automatically maps existing controls to your target compliance frameworks.",
    },
    {
      number: "02",
      title: "Collect",
      description:
        "Evidence is gathered continuously from connected systems, organized by control, and stored in a versioned repository.",
    },
    {
      number: "03",
      title: "Certify",
      description:
        "Export audit-ready packages, collaborate with auditors in-platform, and close gaps with guided remediation.",
    },
  ],
  stats: [
    { value: "80%", label: "Less audit prep time" },
    { value: "30+", label: "Supported frameworks" },
    { value: "100%", label: "Continuous monitoring" },
    { value: "2x", label: "Faster certifications" },
  ],
};

// ─── Maturity & Risk Assessment ───
export const maturityRiskAssessment: ProductPageContent = {
  hero: {
    badge: "MATURITY & RISK ASSESSMENT",
    heading: "Benchmark Your Security Posture,",
    headingAccent: "Chart Your Growth",
    description:
      "Understand exactly where your security program stands today and get a clear, actionable roadmap to reach your target maturity level with AI-powered assessments.",
    primaryCTA: { label: "Request Early Access", href: "/#cta" },
    secondaryCTA: { label: "See All Solutions", href: "/solutions" },
  },
  showcaseItems: [
    {
      badge: "MATURITY SCORING",
      title: "Quantify your security program maturity",
      description:
        "Furix AI evaluates your security controls, processes, and tooling against industry-standard maturity models to deliver an objective, data-driven maturity score.",
      features: [
        "NIST CSF maturity alignment",
        "Domain-by-domain scoring breakdowns",
        "Peer benchmarking comparisons",
        "Historical maturity trend tracking",
      ],
    },
    {
      badge: "RISK QUANTIFICATION",
      title: "Translate technical risk into business language",
      description:
        "Move beyond heat maps with quantitative risk models that express cyber risk in financial terms leadership can understand and act upon.",
      features: [
        "Annualized loss expectancy modeling",
        "Scenario-based risk simulations",
        "Business impact analysis",
        "Risk reduction ROI projections",
      ],
    },
  ],
  benefits: [
    {
      icon: "BarChart3",
      title: "Data-Driven Benchmarks",
      description:
        "Compare your maturity against industry peers and best-in-class organizations with anonymized benchmarking data.",
    },
    {
      icon: "Target",
      title: "Actionable Roadmaps",
      description:
        "Receive a prioritized roadmap of investments and initiatives to close maturity gaps efficiently.",
    },
    {
      icon: "TrendingUp",
      title: "Progress Tracking",
      description:
        "Measure improvement over time with automated reassessments and maturity trend dashboards.",
    },
    {
      icon: "Brain",
      title: "AI-Powered Analysis",
      description:
        "Machine learning models analyze your environment to surface the highest-impact opportunities for improvement.",
    },
    {
      icon: "Globe",
      title: "Industry Benchmarks",
      description:
        "See how your security program compares against organizations of similar size, industry, and regulatory scope.",
    },
  ],
  processSteps: [
    {
      number: "01",
      title: "Assess",
      description:
        "Furix AI evaluates your current controls, tooling, and processes against industry maturity frameworks automatically.",
    },
    {
      number: "02",
      title: "Benchmark",
      description:
        "Compare your scores against industry peers and identify the gaps with the highest risk-reduction potential.",
    },
    {
      number: "03",
      title: "Improve",
      description:
        "Follow a prioritized roadmap of recommendations, track progress, and reassess continuously.",
    },
  ],
  stats: [
    { value: "5x", label: "Faster assessments" },
    { value: "100+", label: "Controls evaluated" },
    { value: "15+", label: "Industry benchmarks" },
  ],
};

// ─── Remediation ───
export const remediation: ProductPageContent = {
  hero: {
    badge: "REMEDIATION",
    heading: "AI-Powered Remediation,",
    headingAccent: "At Machine Speed",
    description:
      "Stop spending weeks chasing fixes. Furix AI generates context-aware remediation playbooks, automates one-click fixes, and tracks every resolution to completion.",
    primaryCTA: { label: "Request Early Access", href: "/#cta" },
    secondaryCTA: { label: "See All Solutions", href: "/solutions" },
  },
  showcaseItems: [
    {
      badge: "AUTO-REMEDIATION",
      title: "Fix misconfigurations with a single click",
      description:
        "Furix AI generates and validates remediation actions for cloud misconfigurations, IAM drift, and policy violations — then executes them safely with approval workflows.",
      features: [
        "One-click remediation for common misconfigs",
        "Infrastructure-as-code patch generation",
        "Pre-execution impact analysis",
        "Rollback safeguards for every action",
      ],
    },
    {
      badge: "PLAYBOOKS",
      title: "AI-generated runbooks for every finding",
      description:
        "For findings that require human intervention, Furix AI produces detailed, context-aware remediation guides tailored to your specific environment and tooling.",
      features: [
        "Step-by-step remediation instructions",
        "Environment-specific code snippets",
        "Jira and ServiceNow integration",
        "Remediation verification checks",
      ],
    },
  ],
  benefits: [
    {
      icon: "Zap",
      title: "90% Faster Resolution",
      description:
        "Reduce mean time to remediation from weeks to hours with automated fixes and guided playbooks.",
    },
    {
      icon: "ShieldCheck",
      title: "Safe Execution",
      description:
        "Every automated action includes impact analysis, approval workflows, and instant rollback capabilities.",
    },
    {
      icon: "Settings",
      title: "IaC Integration",
      description:
        "Generate Terraform, CloudFormation, and Pulumi patches to fix issues at the source, not just in production.",
    },
    {
      icon: "Activity",
      title: "Verification Built In",
      description:
        "Automated re-scans confirm that remediations resolved the issue and did not introduce new problems.",
    },
    {
      icon: "Users",
      title: "Team Collaboration",
      description:
        "Route findings to the right team, track SLAs, and integrate with existing ticketing workflows.",
    },
  ],
  processSteps: [
    {
      number: "01",
      title: "Detect",
      description:
        "Furix AI identifies misconfigurations, vulnerabilities, and policy violations across your environment.",
    },
    {
      number: "02",
      title: "Remediate",
      description:
        "Choose one-click auto-fix or follow AI-generated playbooks tailored to your infrastructure and tooling.",
    },
    {
      number: "03",
      title: "Verify",
      description:
        "Automated re-scans confirm the fix, update your risk register, and close the finding with a full audit trail.",
    },
  ],
  stats: [
    { value: "90%", label: "Faster mean time to remediation" },
    { value: "1-click", label: "Automated fixes" },
    { value: "100%", label: "Audit trail coverage" },
    { value: "0", label: "Agents required" },
  ],
};

// ─── Threat Protection ───
export const threatProtection: ProductPageContent = {
  hero: {
    badge: "THREAT PROTECTION",
    heading: "Proactive Threat Defense,",
    headingAccent: "Before Impact",
    description:
      "Stay ahead of adversaries with AI-powered threat intelligence, attack surface monitoring, and proactive exposure management — all without deploying a single agent.",
    primaryCTA: { label: "Request Early Access", href: "/#cta" },
    secondaryCTA: { label: "See All Solutions", href: "/solutions" },
  },
  showcaseItems: [
    {
      badge: "ATTACK SURFACE",
      title: "Know your exposure before attackers do",
      description:
        "Furix AI continuously discovers and monitors your external and internal attack surface, identifying exposed assets, shadow IT, and exploitable entry points.",
      features: [
        "Continuous external attack surface discovery",
        "Shadow IT and unknown asset detection",
        "Exposed credential monitoring",
        "Certificate and domain expiry tracking",
      ],
    },
    {
      badge: "THREAT INTELLIGENCE",
      title: "Contextualized threat intelligence at scale",
      description:
        "Correlate global threat feeds with your specific environment to surface the threats that are actually relevant to your organization.",
      features: [
        "Multi-source threat feed aggregation",
        "Environment-specific threat correlation",
        "Vulnerability exploit prediction",
        "Threat actor profile mapping",
      ],
    },
    {
      badge: "EXPOSURE MANAGEMENT",
      title: "Reduce your blast radius proactively",
      description:
        "Identify toxic combinations of misconfigurations, excessive permissions, and unpatched vulnerabilities that create exploitable attack paths.",
      features: [
        "Attack path visualization",
        "Toxic combination detection",
        "Blast radius simulation",
        "Proactive hardening recommendations",
      ],
    },
  ],
  benefits: [
    {
      icon: "Shield",
      title: "Full Attack Surface Visibility",
      description:
        "Discover every asset, service, and exposure point across cloud, on-prem, and SaaS environments.",
    },
    {
      icon: "Eye",
      title: "Real-Time Monitoring",
      description:
        "Continuous scanning detects new exposures and misconfigurations as they appear, not on a schedule.",
    },
    {
      icon: "AlertTriangle",
      title: "Early Warning System",
      description:
        "Correlate threat intelligence with your attack surface to receive alerts before exploitation occurs.",
    },
    {
      icon: "Lock",
      title: "Zero-Agent Architecture",
      description:
        "Full threat protection capabilities without deploying agents that consume resources or create maintenance burden.",
    },
  ],
  processSteps: [
    {
      number: "01",
      title: "Discover",
      description:
        "Continuously map your internal and external attack surface including shadow IT and forgotten assets.",
    },
    {
      number: "02",
      title: "Correlate",
      description:
        "Enrich findings with global threat intelligence to identify which exposures are most likely to be exploited.",
    },
    {
      number: "03",
      title: "Harden",
      description:
        "Receive prioritized hardening recommendations and automated remediation to shrink your attack surface.",
    },
  ],
  stats: [
    { value: "100%", label: "Asset discovery coverage" },
    { value: "50+", label: "Threat intelligence feeds" },
    { value: "< 1hr", label: "New exposure detection" },
    { value: "70%", label: "Attack surface reduction" },
  ],
};

// ─── Anomaly Detection ───
export const anomalyDetection: ProductPageContent = {
  hero: {
    badge: "ANOMALY DETECTION",
    heading: "Behavioral Anomaly Detection,",
    headingAccent: "Powered by AI",
    description:
      "Identify suspicious patterns, insider threats, and zero-day attacks that rule-based systems miss. Furix AI learns what normal looks like and alerts on what does not.",
    primaryCTA: { label: "Request Early Access", href: "/#cta" },
    secondaryCTA: { label: "See All Solutions", href: "/solutions" },
  },
  showcaseItems: [
    {
      badge: "BEHAVIORAL BASELINES",
      title: "Learn normal to detect abnormal",
      description:
        "Furix AI builds dynamic behavioral baselines for users, services, and workloads, adapting continuously to legitimate changes while flagging true anomalies.",
      features: [
        "User behavior analytics (UBA)",
        "Service and workload profiling",
        "Adaptive baseline recalibration",
        "Low false-positive alert tuning",
      ],
    },
    {
      badge: "THREAT DETECTION",
      title: "Catch what signatures cannot",
      description:
        "Machine learning models detect novel attack patterns, lateral movement, privilege escalation, and data exfiltration that static rules would never catch.",
      features: [
        "Zero-day attack pattern recognition",
        "Lateral movement detection",
        "Privilege escalation monitoring",
        "Data exfiltration indicators",
      ],
    },
  ],
  benefits: [
    {
      icon: "Brain",
      title: "Machine Learning Core",
      description:
        "Unsupervised and supervised ML models work together to detect known and unknown threat patterns.",
    },
    {
      icon: "Search",
      title: "Insider Threat Detection",
      description:
        "Identify compromised accounts and malicious insiders through behavioral deviation analysis.",
    },
    {
      icon: "Activity",
      title: "Low False Positives",
      description:
        "Context-aware scoring reduces alert fatigue by surfacing only genuine anomalies that require attention.",
    },
    {
      icon: "Zap",
      title: "Real-Time Alerts",
      description:
        "Detect and alert on anomalies in seconds, not hours, with streaming analysis of security telemetry.",
    },
    {
      icon: "Eye",
      title: "Full Context",
      description:
        "Every alert includes a complete timeline, related entities, and recommended investigation steps.",
    },
  ],
  processSteps: [
    {
      number: "01",
      title: "Baseline",
      description:
        "Furix AI observes your environment and builds dynamic behavioral baselines for every user, service, and workload.",
    },
    {
      number: "02",
      title: "Detect",
      description:
        "ML models continuously compare real-time activity against baselines to identify statistically significant deviations.",
    },
    {
      number: "03",
      title: "Investigate",
      description:
        "Receive enriched alerts with full context, entity timelines, and AI-recommended investigation playbooks.",
    },
  ],
  stats: [
    { value: "95%", label: "Detection accuracy" },
    { value: "< 30s", label: "Anomaly detection time" },
    { value: "80%", label: "Fewer false positives" },
  ],
};

// ─── Automation ───
export const automation: ProductPageContent = {
  hero: {
    badge: "AUTOMATION",
    heading: "Security Workflow Automation,",
    headingAccent: "Without Complexity",
    description:
      "Eliminate repetitive security tasks with intelligent automation. Furix AI orchestrates responses, streamlines operations, and frees your team to focus on strategic initiatives.",
    primaryCTA: { label: "Request Early Access", href: "/#cta" },
    secondaryCTA: { label: "See All Solutions", href: "/solutions" },
  },
  showcaseItems: [
    {
      badge: "WORKFLOW ENGINE",
      title: "Build powerful automations with no code",
      description:
        "Design, test, and deploy security automation workflows using a visual builder or choose from a library of pre-built templates for common security operations.",
      features: [
        "Visual drag-and-drop workflow builder",
        "100+ pre-built automation templates",
        "Conditional logic and branching",
        "Human-in-the-loop approval gates",
      ],
    },
    {
      badge: "ORCHESTRATION",
      title: "Connect your entire security stack",
      description:
        "Furix AI integrates with your existing tools to orchestrate cross-platform responses, eliminating the need to swivel-chair between consoles.",
      features: [
        "Bi-directional tool integrations",
        "Cross-platform response orchestration",
        "Webhook and API triggers",
        "Audit-logged execution history",
      ],
    },
    {
      badge: "INTELLIGENT RESPONSE",
      title: "AI-driven decision making in your workflows",
      description:
        "Embed AI decision nodes in your automations to dynamically adjust responses based on threat severity, asset criticality, and environmental context.",
      features: [
        "AI-powered triage and routing",
        "Dynamic response escalation",
        "Context-aware action selection",
        "Continuous workflow optimization",
      ],
    },
  ],
  benefits: [
    {
      icon: "Zap",
      title: "10x Operational Efficiency",
      description:
        "Automate repetitive tasks like alert triage, ticket creation, and evidence collection to multiply team output.",
    },
    {
      icon: "Settings",
      title: "No-Code Builder",
      description:
        "Security analysts can build and modify automations without writing code or waiting on engineering resources.",
    },
    {
      icon: "Server",
      title: "100+ Integrations",
      description:
        "Connect to SIEMs, ticketing systems, cloud platforms, identity providers, and more out of the box.",
    },
    {
      icon: "Lock",
      title: "Governed Execution",
      description:
        "Every automated action is logged, auditable, and subject to configurable approval policies.",
    },
    {
      icon: "Cloud",
      title: "Cloud-Native Scale",
      description:
        "Workflows execute in a serverless, cloud-native runtime that scales to handle any volume of security events.",
    },
  ],
  processSteps: [
    {
      number: "01",
      title: "Design",
      description:
        "Build automations visually or select from pre-built templates for common security workflows.",
    },
    {
      number: "02",
      title: "Connect",
      description:
        "Integrate your security tools, cloud platforms, and collaboration systems as workflow triggers and actions.",
    },
    {
      number: "03",
      title: "Automate",
      description:
        "Deploy workflows that run 24/7, handling alerts, remediation, and reporting while your team focuses on strategy.",
    },
  ],
  stats: [
    { value: "10x", label: "Operational efficiency gain" },
    { value: "100+", label: "Pre-built templates" },
    { value: "75%", label: "Reduction in manual tasks" },
    { value: "24/7", label: "Always-on automation" },
  ],
};
