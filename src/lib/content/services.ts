import type { ProductPageContent, ServicePageContent } from "@/lib/types";

// ─── Services Overview ───
export const servicesOverview: ProductPageContent = {
  hero: {
    badge: "SERVICES",
    heading: "Expert cybersecurity",
    headingAccent: "services",
    description:
      "From managed security operations to strategic advisory, our team delivers end-to-end cybersecurity services tailored to your risk profile and business objectives.",
    primaryCTA: { label: "Request Early Access", href: "/#cta" },
    secondaryCTA: { label: "View Platform", href: "/platform" },
  },
  showcaseItems: [
    {
      badge: "MANAGED SECURITY",
      title: "24/7 managed security operations",
      description:
        "Our security analysts monitor your environment around the clock, triaging alerts, hunting for threats, and responding to incidents so your team can focus on the business.",
      features: [
        "Continuous threat monitoring & detection",
        "Alert triage and escalation",
        "Proactive threat hunting",
        "Monthly security posture reports",
      ],
      imagePosition: "right",
    },
    {
      badge: "STRATEGIC ADVISORY",
      title: "Virtual CISO & consulting",
      description:
        "Get executive-level security leadership without the full-time cost. Our vCISO and consulting engagements align your security program with business goals and compliance requirements.",
      features: [
        "Security roadmap development",
        "Board-level reporting",
        "Policy & governance frameworks",
        "Risk assessment & prioritization",
      ],
      imagePosition: "left",
    },
    {
      badge: "OFFENSIVE SECURITY",
      title: "Vulnerability assessment & penetration testing",
      description:
        "Identify and remediate weaknesses before attackers do. Our VAPT engagements combine automated scanning with expert manual testing for comprehensive coverage.",
      features: [
        "Network & application penetration testing",
        "Cloud configuration review",
        "Red team exercises",
        "Detailed remediation guidance",
      ],
      imagePosition: "right",
    },
  ],
  benefits: [
    {
      icon: "Shield",
      title: "End-to-end coverage",
      description:
        "From prevention and detection to response and recovery, our services cover every stage of the security lifecycle.",
    },
    {
      icon: "Users",
      title: "Certified experts",
      description:
        "Our team holds CISSP, OSCP, CISA, and other industry-leading certifications across every discipline.",
    },
    {
      icon: "Zap",
      title: "Rapid deployment",
      description:
        "Engagements kick off within days, not months. We integrate with your existing tools and workflows from day one.",
    },
    {
      icon: "Target",
      title: "Business-aligned approach",
      description:
        "We tailor every engagement to your industry, regulatory environment, and risk appetite for maximum impact.",
    },
    {
      icon: "BarChart3",
      title: "Measurable outcomes",
      description:
        "Clear KPIs, regular reporting, and continuous improvement ensure you see tangible security gains.",
    },
    {
      icon: "Globe",
      title: "Global reach",
      description:
        "Serving organizations across industries and geographies with 24/7 follow-the-sun support capabilities.",
    },
  ],
  processSteps: [
    {
      number: "01",
      title: "Discovery & assessment",
      description:
        "We begin with a thorough assessment of your current security posture, risk landscape, and business requirements.",
    },
    {
      number: "02",
      title: "Tailored engagement",
      description:
        "Based on findings, we design a service plan that addresses your most critical gaps and aligns with your budget.",
    },
    {
      number: "03",
      title: "Continuous improvement",
      description:
        "Through ongoing monitoring, reporting, and optimization, we ensure your security program matures over time.",
    },
  ],
  stats: [
    { value: "500+", label: "Engagements delivered" },
    { value: "99.9%", label: "SLA uptime" },
    { value: "<15 min", label: "Avg. response time" },
    { value: "50+", label: "Certified analysts" },
  ],
};

// ─── Managed Services ───
export const managedServices: ServicePageContent = {
  hero: {
    badge: "MANAGED SERVICES",
    heading: "24/7 managed",
    headingAccent: "security operations",
    description:
      "Extend your security team with around-the-clock monitoring, detection, and response. Our managed services deliver enterprise-grade protection without the overhead of building an in-house SOC.",
    primaryCTA: { label: "Request Early Access", href: "/#cta" },
    secondaryCTA: { label: "View All Services", href: "/services" },
  },
  scope: [
    {
      title: "Monitoring & Detection",
      items: [
        "24/7/365 security event monitoring",
        "Real-time threat detection and alerting",
        "Log aggregation and correlation",
        "Endpoint detection and response (EDR)",
        "Network traffic analysis",
      ],
    },
    {
      title: "Response & Management",
      items: [
        "Incident triage and escalation",
        "Threat containment and remediation",
        "Vulnerability management lifecycle",
        "Security tool administration",
        "Monthly executive reporting",
      ],
    },
    {
      title: "Proactive Security",
      items: [
        "Threat intelligence integration",
        "Proactive threat hunting",
        "Attack surface monitoring",
        "Compliance posture tracking",
      ],
    },
  ],
  processSteps: [
    {
      number: "01",
      title: "Onboarding & integration",
      description:
        "We connect to your existing infrastructure, deploy necessary agents, and establish communication workflows within the first week.",
    },
    {
      number: "02",
      title: "Baseline & tuning",
      description:
        "Our analysts establish behavioral baselines and tune detection rules to minimize false positives and maximize threat coverage.",
    },
    {
      number: "03",
      title: "Steady-state operations",
      description:
        "Continuous monitoring, regular threat hunts, and monthly reviews ensure your security posture improves over time.",
    },
  ],
  differentiators: [
    {
      icon: "Eye",
      title: "Full-spectrum visibility",
      description:
        "We monitor endpoints, networks, cloud workloads, and SaaS applications from a single pane of glass.",
    },
    {
      icon: "Zap",
      title: "15-minute SLA",
      description:
        "Critical alerts are triaged and escalated within 15 minutes, ensuring threats are contained before they spread.",
    },
    {
      icon: "Brain",
      title: "AI-augmented analysts",
      description:
        "Our team leverages AI-powered automation for alert enrichment and correlation, freeing analysts to focus on real threats.",
    },
    {
      icon: "Settings",
      title: "Tool-agnostic approach",
      description:
        "We integrate with your existing security stack — no rip-and-replace required. We work with what you have.",
    },
    {
      icon: "BarChart3",
      title: "Transparent reporting",
      description:
        "Real-time dashboards and monthly executive reports give you complete visibility into your security posture.",
    },
  ],
};

// ─── vCISO ───
export const vciso: ServicePageContent = {
  hero: {
    badge: "VIRTUAL CISO",
    heading: "Executive security",
    headingAccent: "leadership on demand",
    description:
      "Access seasoned CISO-level expertise without the full-time executive hire. Our vCISO service provides strategic security leadership tailored to your organization's stage and goals.",
    primaryCTA: { label: "Request Early Access", href: "/#cta" },
    secondaryCTA: { label: "View All Services", href: "/services" },
  },
  scope: [
    {
      title: "Strategy & Governance",
      items: [
        "Security program roadmap development",
        "Policy and standards creation",
        "Risk management framework design",
        "Security budget planning and optimization",
        "Board and executive reporting",
      ],
    },
    {
      title: "Compliance & Risk",
      items: [
        "Regulatory compliance guidance (SOC 2, ISO 27001, HIPAA)",
        "Third-party vendor risk assessments",
        "Risk register development and maintenance",
        "Audit preparation and liaison",
        "Data protection and privacy strategy",
      ],
    },
    {
      title: "Team & Culture",
      items: [
        "Security team hiring and structure planning",
        "Security awareness program design",
        "Incident response plan development",
        "Cross-functional stakeholder alignment",
      ],
    },
  ],
  processSteps: [
    {
      number: "01",
      title: "Security program assessment",
      description:
        "We evaluate your current security maturity, identify gaps, and understand your business context and regulatory obligations.",
    },
    {
      number: "02",
      title: "Roadmap & prioritization",
      description:
        "We develop a phased security roadmap that balances risk reduction with budget constraints and business priorities.",
    },
    {
      number: "03",
      title: "Ongoing advisory",
      description:
        "Regular cadence of strategic meetings, board reporting, and hands-on guidance as your security program evolves.",
    },
  ],
  differentiators: [
    {
      icon: "Shield",
      title: "Battle-tested leaders",
      description:
        "Our vCISOs bring 15+ years of experience leading security programs at Fortune 500 companies and high-growth startups.",
    },
    {
      icon: "Target",
      title: "Business-first mindset",
      description:
        "We translate security risk into business language, enabling better decision-making at the board and executive level.",
    },
    {
      icon: "TrendingUp",
      title: "Scalable engagement",
      description:
        "From a few hours per month to near full-time presence, we scale our involvement to match your evolving needs.",
    },
    {
      icon: "FileCheck",
      title: "Compliance expertise",
      description:
        "Deep knowledge of SOC 2, ISO 27001, HIPAA, PCI DSS, and GDPR ensures your program meets regulatory expectations.",
    },
    {
      icon: "Users",
      title: "Team development",
      description:
        "We help you build and mentor internal security talent so your organization grows its own capabilities over time.",
    },
  ],
};

// ─── VAPT ───
export const vapt: ServicePageContent = {
  hero: {
    badge: "VAPT",
    heading: "Find vulnerabilities",
    headingAccent: "before attackers do",
    description:
      "Our vulnerability assessment and penetration testing services combine automated scanning with expert manual testing to uncover security weaknesses across your entire attack surface.",
    primaryCTA: { label: "Request Early Access", href: "/#cta" },
    secondaryCTA: { label: "View All Services", href: "/services" },
  },
  scope: [
    {
      title: "Assessment Types",
      items: [
        "External network penetration testing",
        "Internal network penetration testing",
        "Web application security testing",
        "Mobile application security testing",
        "API security assessment",
        "Cloud infrastructure review",
      ],
    },
    {
      title: "Advanced Testing",
      items: [
        "Red team exercises",
        "Social engineering campaigns",
        "Wireless network assessment",
        "Physical security testing",
        "Source code review",
      ],
    },
  ],
  processSteps: [
    {
      number: "01",
      title: "Scoping & reconnaissance",
      description:
        "We define the engagement scope, rules of engagement, and perform passive and active reconnaissance of target systems.",
    },
    {
      number: "02",
      title: "Testing & exploitation",
      description:
        "Our testers combine automated tools with manual techniques to identify and validate vulnerabilities across the target environment.",
    },
    {
      number: "03",
      title: "Reporting & remediation",
      description:
        "You receive a detailed report with risk-rated findings, proof-of-concept exploits, and prioritized remediation guidance.",
    },
  ],
  differentiators: [
    {
      icon: "Search",
      title: "Manual-first methodology",
      description:
        "Automated scans miss business logic flaws. Our testers perform deep manual testing to uncover what scanners cannot.",
    },
    {
      icon: "ClipboardCheck",
      title: "Actionable reporting",
      description:
        "Every finding includes step-by-step remediation guidance, risk scoring, and business impact analysis your dev team can act on.",
    },
    {
      icon: "ShieldCheck",
      title: "Retest included",
      description:
        "We include a free retest within 90 days to validate that identified vulnerabilities have been properly remediated.",
    },
    {
      icon: "AlertTriangle",
      title: "Zero-day research",
      description:
        "Our researchers actively discover zero-day vulnerabilities, bringing cutting-edge offensive knowledge to every engagement.",
    },
    {
      icon: "Lock",
      title: "Safe & controlled",
      description:
        "Rigorous rules of engagement and careful testing procedures ensure no disruption to your production environment.",
    },
    {
      icon: "Layers",
      title: "Full-stack coverage",
      description:
        "From infrastructure and networks to applications and APIs, we test every layer of your technology stack.",
    },
  ],
};

// ─── SOC ───
export const soc: ServicePageContent = {
  hero: {
    badge: "SOC",
    heading: "Security operations",
    headingAccent: "center as a service",
    description:
      "Get a fully operational security operations center without the cost and complexity of building one. Our SOC analysts detect, investigate, and respond to threats in real time.",
    primaryCTA: { label: "Request Early Access", href: "/#cta" },
    secondaryCTA: { label: "View All Services", href: "/services" },
  },
  scope: [
    {
      title: "Core SOC Operations",
      items: [
        "24/7 security monitoring and alerting",
        "SIEM management and optimization",
        "Security event investigation",
        "Incident detection and response",
        "Threat intelligence correlation",
      ],
    },
    {
      title: "Advanced Capabilities",
      items: [
        "Proactive threat hunting campaigns",
        "Malware analysis and reverse engineering",
        "Digital forensics support",
        "Automated playbook execution",
        "Custom detection rule development",
      ],
    },
    {
      title: "Reporting & Compliance",
      items: [
        "Real-time security dashboards",
        "Weekly and monthly trend reports",
        "Compliance evidence collection",
        "Incident post-mortem documentation",
      ],
    },
  ],
  processSteps: [
    {
      number: "01",
      title: "Environment onboarding",
      description:
        "We integrate with your log sources, deploy detection agents, and configure SIEM rules tailored to your environment.",
    },
    {
      number: "02",
      title: "Detection engineering",
      description:
        "Our team builds and tunes custom detection rules, reducing noise and ensuring high-fidelity alerting for real threats.",
    },
    {
      number: "03",
      title: "Operationalize & optimize",
      description:
        "Continuous tuning, regular threat hunts, and process refinement keep your SOC operating at peak effectiveness.",
    },
  ],
  differentiators: [
    {
      icon: "Activity",
      title: "Real-time detection",
      description:
        "Sub-minute detection times powered by advanced correlation engines and AI-driven anomaly detection.",
    },
    {
      icon: "Brain",
      title: "Threat intelligence",
      description:
        "We integrate multiple threat intelligence feeds to enrich alerts and identify emerging threats targeting your industry.",
    },
    {
      icon: "Settings",
      title: "Custom detection rules",
      description:
        "Every environment is different. We build bespoke detection content tailored to your specific tech stack and threat model.",
    },
    {
      icon: "Server",
      title: "Multi-platform coverage",
      description:
        "On-premises, cloud, hybrid, or multi-cloud — our SOC monitors your entire environment regardless of architecture.",
    },
    {
      icon: "Zap",
      title: "Automated response",
      description:
        "Pre-approved automated playbooks contain common threats instantly while analysts investigate higher-complexity incidents.",
    },
  ],
};

// ─── Consulting ───
export const consulting: ServicePageContent = {
  hero: {
    badge: "CONSULTING",
    heading: "Security strategy",
    headingAccent: "& consulting",
    description:
      "Our security consultants help you design, build, and mature your security program with pragmatic strategies grounded in real-world experience and industry best practices.",
    primaryCTA: { label: "Request Early Access", href: "/#cta" },
    secondaryCTA: { label: "View All Services", href: "/services" },
  },
  scope: [
    {
      title: "Strategy & Architecture",
      items: [
        "Security program maturity assessment",
        "Zero trust architecture design",
        "Cloud security strategy",
        "Identity and access management planning",
        "Data protection strategy",
      ],
    },
    {
      title: "Risk & Compliance",
      items: [
        "Enterprise risk assessment",
        "Compliance gap analysis",
        "Third-party risk management program",
        "Business continuity planning",
        "Regulatory readiness assessment",
      ],
    },
    {
      title: "Operations & Process",
      items: [
        "Security operations optimization",
        "Incident response planning",
        "Security tool evaluation and selection",
        "Process automation and orchestration",
      ],
    },
  ],
  processSteps: [
    {
      number: "01",
      title: "Discovery workshops",
      description:
        "Interactive sessions with key stakeholders to understand your business context, current capabilities, and desired outcomes.",
    },
    {
      number: "02",
      title: "Analysis & recommendations",
      description:
        "Our consultants analyze findings against industry frameworks and deliver a prioritized set of actionable recommendations.",
    },
    {
      number: "03",
      title: "Implementation support",
      description:
        "We provide hands-on guidance through implementation, ensuring recommendations translate into meaningful security improvements.",
    },
  ],
  differentiators: [
    {
      icon: "Target",
      title: "Outcome-driven",
      description:
        "We focus on measurable security outcomes rather than checkbox compliance, ensuring real risk reduction.",
    },
    {
      icon: "Layers",
      title: "Framework-aligned",
      description:
        "Our methodologies align with NIST CSF, CIS Controls, ISO 27001, and other leading frameworks for consistent results.",
    },
    {
      icon: "Globe",
      title: "Industry expertise",
      description:
        "Deep experience across financial services, healthcare, technology, and other regulated industries.",
    },
    {
      icon: "TrendingUp",
      title: "Pragmatic approach",
      description:
        "We balance security ideals with business reality, delivering recommendations your team can actually implement.",
    },
    {
      icon: "Users",
      title: "Knowledge transfer",
      description:
        "Every engagement includes knowledge transfer to build internal capabilities and reduce long-term dependency.",
    },
    {
      icon: "Shield",
      title: "Vendor-neutral advice",
      description:
        "We recommend the best solutions for your needs, not the ones that pay us the highest commission.",
    },
  ],
};

// ─── Auditing ───
export const auditing: ServicePageContent = {
  hero: {
    badge: "AUDITING",
    heading: "Security audit",
    headingAccent: "& assessment",
    description:
      "Gain clear visibility into your security posture with comprehensive audits that evaluate controls, identify gaps, and provide a roadmap to compliance and risk reduction.",
    primaryCTA: { label: "Request Early Access", href: "/#cta" },
    secondaryCTA: { label: "View All Services", href: "/services" },
  },
  scope: [
    {
      title: "Audit Types",
      items: [
        "SOC 2 Type I & Type II readiness",
        "ISO 27001 gap analysis and preparation",
        "HIPAA security risk assessment",
        "PCI DSS compliance audit",
        "GDPR data protection assessment",
        "NIST CSF maturity assessment",
      ],
    },
    {
      title: "Technical Assessments",
      items: [
        "Infrastructure security review",
        "Cloud configuration audit",
        "Access control and IAM review",
        "Data flow and encryption assessment",
        "Logging and monitoring evaluation",
      ],
    },
    {
      title: "Governance Review",
      items: [
        "Policy and procedure evaluation",
        "Security awareness program review",
        "Vendor management assessment",
        "Business continuity plan review",
      ],
    },
  ],
  processSteps: [
    {
      number: "01",
      title: "Scope & planning",
      description:
        "We define the audit scope, select applicable control frameworks, and establish timelines and stakeholder responsibilities.",
    },
    {
      number: "02",
      title: "Evidence collection & testing",
      description:
        "Our auditors gather documentation, interview key personnel, and test controls to evaluate their design and operating effectiveness.",
    },
    {
      number: "03",
      title: "Findings & roadmap",
      description:
        "You receive a detailed report with risk-rated findings, compliance gaps, and a prioritized remediation roadmap.",
    },
  ],
  differentiators: [
    {
      icon: "FileCheck",
      title: "Multi-framework expertise",
      description:
        "Our auditors hold certifications across SOC 2, ISO 27001, HIPAA, PCI DSS, and GDPR, covering all major frameworks.",
    },
    {
      icon: "ClipboardCheck",
      title: "Audit-ready deliverables",
      description:
        "Our reports are structured to satisfy external auditor requirements, accelerating your path to certification.",
    },
    {
      icon: "Eye",
      title: "Beyond compliance",
      description:
        "We go beyond checkbox auditing to assess real-world security effectiveness, not just policy existence.",
    },
    {
      icon: "BarChart3",
      title: "Maturity scoring",
      description:
        "Quantitative maturity scores across control domains give you a clear baseline and measurable improvement targets.",
    },
    {
      icon: "TrendingUp",
      title: "Continuous audit support",
      description:
        "We offer ongoing audit readiness monitoring so you maintain compliance between formal audit cycles.",
    },
  ],
};

// ─── Incident Response ───
export const incidentResponse: ServicePageContent = {
  hero: {
    badge: "INCIDENT RESPONSE",
    heading: "Rapid incident",
    headingAccent: "response & recovery",
    description:
      "When a security incident strikes, every minute counts. Our incident response team provides swift containment, thorough investigation, and complete recovery to minimize business impact.",
    primaryCTA: { label: "Request Early Access", href: "/#cta" },
    secondaryCTA: { label: "View All Services", href: "/services" },
  },
  scope: [
    {
      title: "Response & Containment",
      items: [
        "Emergency incident triage",
        "Threat containment and isolation",
        "Malware removal and system recovery",
        "Ransomware negotiation support",
        "Business continuity coordination",
      ],
    },
    {
      title: "Investigation & Forensics",
      items: [
        "Digital forensic analysis",
        "Root cause investigation",
        "Threat actor attribution",
        "Data exfiltration assessment",
        "Timeline reconstruction",
        "Evidence preservation for legal proceedings",
      ],
    },
    {
      title: "Recovery & Hardening",
      items: [
        "System restoration and validation",
        "Security control hardening",
        "Post-incident monitoring",
        "Lessons learned documentation",
      ],
    },
  ],
  processSteps: [
    {
      number: "01",
      title: "Triage & containment",
      description:
        "Within minutes of engagement, our team assesses the situation, contains the threat, and prevents further damage to your environment.",
    },
    {
      number: "02",
      title: "Investigation & analysis",
      description:
        "We perform deep forensic analysis to determine the attack vector, scope of compromise, and data impact for a complete picture.",
    },
    {
      number: "03",
      title: "Recovery & hardening",
      description:
        "We restore affected systems, implement security improvements to prevent recurrence, and deliver a comprehensive incident report.",
    },
  ],
  differentiators: [
    {
      icon: "Zap",
      title: "1-hour response SLA",
      description:
        "Our on-call IR team responds within 60 minutes, 24/7/365, ensuring rapid containment when every second matters.",
    },
    {
      icon: "Search",
      title: "Deep forensic capability",
      description:
        "Certified forensic examiners use industry-leading tools to uncover the full scope of compromise and preserve evidence.",
    },
    {
      icon: "Shield",
      title: "Battle-tested playbooks",
      description:
        "Proven response procedures refined across hundreds of incidents ensure consistent, effective handling of any scenario.",
    },
    {
      icon: "Lock",
      title: "Legal & regulatory support",
      description:
        "We coordinate with legal counsel and assist with regulatory notification requirements including GDPR breach reporting.",
    },
    {
      icon: "Activity",
      title: "Post-incident monitoring",
      description:
        "Extended monitoring after recovery ensures the threat actor does not regain access through secondary footholds.",
    },
    {
      icon: "AlertTriangle",
      title: "Retainer options",
      description:
        "Pre-negotiated retainer agreements guarantee priority response and reduced rates when you need us most.",
    },
  ],
};
