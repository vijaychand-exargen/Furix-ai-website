import type { ContentListingContent } from "@/lib/types";

export const resourcesHub: ContentListingContent = {
  hero: {
    badge: "RESOURCES",
    heading: "Security knowledge",
    headingAccent: "at your fingertips",
    description:
      "Explore our library of security research, threat intelligence, customer stories, and expert insights to stay ahead of evolving cyber threats.",
  },
  items: [
    {
      title: "Security Alerts",
      description: "Real-time notifications about critical vulnerabilities and active exploits affecting your stack.",
      href: "/resources/security-alerts",
      category: "Threat Intel",
    },
    {
      title: "Security Advisories",
      description: "In-depth analysis and remediation guidance for significant security vulnerabilities.",
      href: "/resources/security-advisories",
      category: "Advisories",
    },
    {
      title: "AI Security Hub",
      description: "Research and best practices for securing AI/ML systems and using AI for defense.",
      href: "/resources/ai-security-hub",
      category: "AI Security",
    },
    {
      title: "Global Threat Report",
      description: "Annual analysis of the global threat landscape with trends, statistics, and forecasts.",
      href: "/resources/global-threat-report",
      category: "Research",
    },
    {
      title: "Blog",
      description: "Expert perspectives on cybersecurity strategy, technology, and industry trends.",
      href: "/resources/blogs",
      category: "Blog",
    },
    {
      title: "Customer Stories",
      description: "See how organizations use Furix AI to strengthen their security posture and achieve compliance.",
      href: "/resources/customer-stories",
      category: "Case Studies",
    },
  ],
};

export const securityAlerts: ContentListingContent = {
  hero: {
    badge: "SECURITY ALERTS",
    heading: "Critical threat",
    headingAccent: "notifications",
    description:
      "Stay informed about the latest vulnerabilities, zero-days, and active exploitation campaigns that could impact your environment.",
  },
  items: [
    {
      title: "Critical RCE Vulnerability in Apache Struts (CVE-2025-0001)",
      description: "A critical remote code execution vulnerability has been discovered in Apache Struts 6.x. Immediate patching recommended.",
      href: "/resources/security-alerts",
      category: "Critical",
      date: "2025-12-15",
    },
    {
      title: "Zero-Day in Widely-Used VPN Appliances Under Active Exploitation",
      description: "Threat actors are actively exploiting an authentication bypass in multiple enterprise VPN products.",
      href: "/resources/security-alerts",
      category: "Zero-Day",
      date: "2025-12-10",
    },
    {
      title: "Supply Chain Attack Targeting Popular NPM Packages",
      description: "Malicious code injected into widely-used NPM packages affecting thousands of downstream applications.",
      href: "/resources/security-alerts",
      category: "Supply Chain",
      date: "2025-12-05",
    },
    {
      title: "New Ransomware Variant Bypassing EDR Solutions",
      description: "A sophisticated ransomware strain uses kernel-level techniques to evade endpoint detection tools.",
      href: "/resources/security-alerts",
      category: "Ransomware",
      date: "2025-11-28",
    },
    {
      title: "Critical Kubernetes API Server Privilege Escalation",
      description: "Vulnerability allows authenticated users to escalate privileges to cluster-admin in default configurations.",
      href: "/resources/security-alerts",
      category: "Critical",
      date: "2025-11-20",
    },
  ],
};

export const securityAdvisories: ContentListingContent = {
  hero: {
    badge: "SECURITY ADVISORIES",
    heading: "Expert remediation",
    headingAccent: "guidance",
    description:
      "Detailed technical advisories with root cause analysis, impact assessment, and step-by-step remediation instructions.",
  },
  items: [
    {
      title: "Advisory: Hardening Cloud IAM Configurations Against Lateral Movement",
      description: "Comprehensive guide to preventing privilege escalation and lateral movement through misconfigured IAM policies.",
      href: "/resources/security-advisories",
      category: "Cloud Security",
      date: "2025-12-12",
    },
    {
      title: "Advisory: Securing Container Orchestration Platforms",
      description: "Best practices for hardening Kubernetes, Docker Swarm, and other container orchestration platforms against known attack vectors.",
      href: "/resources/security-advisories",
      category: "Container Security",
      date: "2025-12-01",
    },
    {
      title: "Advisory: TLS 1.3 Migration Guide for Legacy Systems",
      description: "Step-by-step guide to migrating legacy systems from TLS 1.0/1.1 to TLS 1.3 while maintaining backward compatibility.",
      href: "/resources/security-advisories",
      category: "Encryption",
      date: "2025-11-18",
    },
    {
      title: "Advisory: Mitigating SSRF Vulnerabilities in Microservice Architectures",
      description: "Techniques for preventing server-side request forgery in complex microservice environments with internal service meshes.",
      href: "/resources/security-advisories",
      category: "Application Security",
      date: "2025-11-05",
    },
    {
      title: "Advisory: Active Directory Certificate Services Attack Surface Reduction",
      description: "Reducing the attack surface of AD CS deployments against ESC1-ESC13 attack techniques.",
      href: "/resources/security-advisories",
      category: "Identity Security",
      date: "2025-10-22",
    },
  ],
};

export const aiSecurityHub: ContentListingContent = {
  hero: {
    badge: "AI SECURITY HUB",
    heading: "Securing the future",
    headingAccent: "of AI",
    description:
      "Research, frameworks, and practical guidance for securing AI/ML systems and leveraging artificial intelligence for cyber defense.",
  },
  items: [
    {
      title: "The CISO Guide to AI Risk Management",
      description: "A practical framework for identifying, assessing, and mitigating risks introduced by AI/ML systems in the enterprise.",
      href: "/resources/ai-security-hub",
      category: "Framework",
      date: "2025-12-08",
    },
    {
      title: "Adversarial Machine Learning: Threats and Defenses",
      description: "Understanding prompt injection, model poisoning, data extraction, and other adversarial attacks on AI systems.",
      href: "/resources/ai-security-hub",
      category: "Research",
      date: "2025-11-25",
    },
    {
      title: "Using LLMs for Automated Vulnerability Triage",
      description: "How Furix AI leverages large language models to prioritize and contextualize vulnerability findings at scale.",
      href: "/resources/ai-security-hub",
      category: "Product",
      date: "2025-11-10",
    },
    {
      title: "AI Supply Chain Security: Risks in Model Marketplaces",
      description: "Analyzing the security risks of third-party models, datasets, and the emerging AI supply chain ecosystem.",
      href: "/resources/ai-security-hub",
      category: "Research",
      date: "2025-10-28",
    },
    {
      title: "Regulatory Landscape for AI Security: EU AI Act and Beyond",
      description: "Navigating the evolving regulatory requirements for AI systems across major jurisdictions.",
      href: "/resources/ai-security-hub",
      category: "Compliance",
      date: "2025-10-15",
    },
    {
      title: "Building Secure RAG Pipelines",
      description: "Security considerations for retrieval-augmented generation architectures, from data ingestion to output validation.",
      href: "/resources/ai-security-hub",
      category: "Engineering",
      date: "2025-09-30",
    },
  ],
};

export const globalThreatReport: ContentListingContent = {
  hero: {
    badge: "GLOBAL THREAT REPORT",
    heading: "Understanding the",
    headingAccent: "threat landscape",
    description:
      "Our annual analysis of global cyber threats, attack trends, and predictions to help you prepare for what is ahead.",
  },
  items: [
    {
      title: "2025 Global Threat Report: Executive Summary",
      description: "Key findings from our analysis of over 10 million security events across 500+ organizations worldwide.",
      href: "/resources/global-threat-report",
      category: "Annual Report",
      date: "2025-03-01",
    },
    {
      title: "Ransomware Trends: From Big Game Hunting to Mass Exploitation",
      description: "How ransomware groups shifted tactics in 2025, leveraging zero-days and supply chain attacks at scale.",
      href: "/resources/global-threat-report",
      category: "Ransomware",
      date: "2025-03-01",
    },
    {
      title: "Nation-State Activity: Evolving TTPs and Targets",
      description: "Analysis of advanced persistent threat groups and their evolving techniques, tactics, and procedures.",
      href: "/resources/global-threat-report",
      category: "APT",
      date: "2025-03-01",
    },
    {
      title: "Cloud Security Trends: Misconfigurations Remain the Top Threat",
      description: "Analysis of the most common cloud security failures and how organizations are addressing them.",
      href: "/resources/global-threat-report",
      category: "Cloud",
      date: "2025-03-01",
    },
    {
      title: "2025 Predictions: AI-Powered Attacks and Defenses",
      description: "How artificial intelligence is reshaping both offensive and defensive cybersecurity operations.",
      href: "/resources/global-threat-report",
      category: "Predictions",
      date: "2025-03-01",
    },
  ],
};

export const blogs: ContentListingContent = {
  hero: {
    badge: "BLOG",
    heading: "Insights from the",
    headingAccent: "security frontline",
    description:
      "Expert perspectives on cybersecurity strategy, emerging threats, and technology trends from the Furix AI team.",
  },
  items: [
    {
      title: "Why Continuous Compliance Beats Point-in-Time Audits",
      description: "The shift from periodic compliance checks to real-time compliance monitoring and what it means for your security program.",
      href: "/resources/blogs/continuous-compliance",
      category: "Compliance",
      date: "2025-12-10",
    },
    {
      title: "The True Cost of a Data Breach in 2025",
      description: "Breaking down the direct and hidden costs of data breaches, and how proactive security reduces total cost of ownership.",
      href: "/resources/blogs/cost-of-data-breach-2025",
      category: "Industry",
      date: "2025-11-28",
    },
    {
      title: "Building a Security Champions Program That Actually Works",
      description: "Practical steps to embed security into engineering teams without creating bottlenecks or friction.",
      href: "/resources/blogs/security-champions-program",
      category: "Strategy",
      date: "2025-11-15",
    },
    {
      title: "Zero Trust Architecture: Moving Beyond the Buzzword",
      description: "A pragmatic approach to implementing zero trust principles across hybrid cloud environments.",
      href: "/resources/blogs/zero-trust-architecture",
      category: "Architecture",
      date: "2025-10-30",
    },
    {
      title: "From CVSS to Context: Rethinking Vulnerability Prioritization",
      description: "Why CVSS scores alone are insufficient and how AI-driven risk scoring delivers better remediation outcomes.",
      href: "/resources/blogs/rethinking-vulnerability-prioritization",
      category: "Product",
      date: "2025-10-18",
    },
    {
      title: "Securing Multi-Cloud Environments at Scale",
      description: "Strategies and tools for maintaining consistent security posture across AWS, Azure, and GCP deployments.",
      href: "/resources/blogs/securing-multi-cloud",
      category: "Cloud Security",
      date: "2025-10-05",
    },
  ],
};

export const customerStories: ContentListingContent = {
  hero: {
    badge: "CUSTOMER STORIES",
    heading: "Trusted by security",
    headingAccent: "leaders worldwide",
    description:
      "See how organizations across industries use Furix AI to reduce risk, achieve compliance, and strengthen their security posture.",
  },
  items: [
    {
      title: "How a Fortune 500 Bank Achieved Continuous PCI-DSS Compliance",
      description: "A leading financial institution reduced audit preparation time by 80% and achieved real-time compliance visibility across 10,000+ assets.",
      href: "/resources/customer-stories/fortune-500-bank-pci-dss",
      category: "Financial Services",
      date: "2025-11-20",
    },
    {
      title: "Healthcare Provider Secures 50,000 Endpoints with Furix AI",
      description: "A major hospital network achieved HIPAA compliance and reduced vulnerability remediation time from weeks to hours.",
      href: "/resources/customer-stories/healthcare-provider-hipaa",
      category: "Healthcare",
      date: "2025-10-15",
    },
    {
      title: "SaaS Startup Scales Security from 10 to 1,000 Assets",
      description: "A fast-growing SaaS company automated their security operations to keep pace with rapid infrastructure expansion.",
      href: "/resources/customer-stories/saas-startup-scaling",
      category: "Technology",
      date: "2025-09-28",
    },
    {
      title: "Government Agency Meets FedRAMP and NIST CSF Requirements",
      description: "A federal agency streamlined compliance across multiple frameworks while reducing manual assessment effort by 70%.",
      href: "/resources/customer-stories/government-agency-fedramp",
      category: "Government",
      date: "2025-09-10",
    },
    {
      title: "Financial Services Firm Achieves COBIT Governance in 90 Days",
      description: "A mid-market financial services firm used Furix AI to rapidly implement COBIT governance controls across their IT organization.",
      href: "/resources/customer-stories/financial-firm-cobit",
      category: "Financial Services",
      date: "2025-08-22",
    },
  ],
};
