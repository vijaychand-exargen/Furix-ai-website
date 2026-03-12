import { MegaMenuItem, NavLink } from "./types";

export const MEGA_MENU: MegaMenuItem[] = [
  {
    label: "Platform",
    href: "/platform",
    columns: [
      {
        title: "Core Capabilities",
        links: [
          { label: "Platform Overview", href: "/platform", description: "AI-powered cybersecurity platform" },
          { label: "Asset Inventory", href: "/platform/asset-inventory", description: "Complete asset discovery & management" },
          { label: "Vulnerability Management", href: "/platform/vulnerability-management", description: "Context-aware vulnerability prioritization" },
          { label: "Compliance", href: "/platform/compliance", description: "Automated compliance mapping" },
        ],
      },
      {
        title: "AI & Detection",
        links: [
          { label: "AI Risk Management", href: "/platform/ai-risk-management", description: "Intelligent risk scoring & analysis" },
          { label: "AI Threat Detection", href: "/platform/ai-threat-detection", description: "Autonomous threat identification" },
          { label: "SIEM", href: "/platform/siem", description: "Security information & event management" },
          { label: "Cloud Security", href: "/platform/cloud-security", description: "Multi-cloud posture management" },
        ],
      },
    ],
  },
  {
    label: "Solutions",
    href: "/solutions",
    columns: [
      {
        title: "Risk & Compliance",
        links: [
          { label: "Solutions Overview", href: "/solutions", description: "End-to-end security solutions" },
          { label: "Risk Operations", href: "/solutions/risk-operations", description: "Unified risk management" },
          { label: "Compliance", href: "/solutions/compliance", description: "Continuous compliance automation" },
          { label: "Maturity & Risk Assessment", href: "/solutions/maturity-risk-assessment", description: "Security posture benchmarking" },
        ],
      },
      {
        title: "Protection & Automation",
        links: [
          { label: "Remediation", href: "/solutions/remediation", description: "AI-powered auto-remediation" },
          { label: "Threat Protection", href: "/solutions/threat-protection", description: "Proactive threat defense" },
          { label: "Anomaly Detection", href: "/solutions/anomaly-detection", description: "Behavioral anomaly identification" },
          { label: "Automation", href: "/solutions/automation", description: "Security workflow automation" },
        ],
      },
    ],
  },
  {
    label: "Services",
    href: "/services",
    columns: [
      {
        title: "Managed & Advisory",
        links: [
          { label: "Services Overview", href: "/services", description: "Expert cybersecurity services" },
          { label: "Managed Services", href: "/services/managed-services", description: "24/7 managed security operations" },
          { label: "vCISO", href: "/services/vciso", description: "Virtual CISO advisory" },
          { label: "Consulting", href: "/services/consulting", description: "Security strategy consulting" },
        ],
      },
      {
        title: "Testing & Response",
        links: [
          { label: "VAPT", href: "/services/vapt", description: "Vulnerability assessment & pen testing" },
          { label: "SOC", href: "/services/soc", description: "Security operations center" },
          { label: "Auditing", href: "/services/auditing", description: "Security audit & assessment" },
          { label: "Incident Response", href: "/services/incident-response", description: "Rapid incident response & recovery" },
        ],
      },
    ],
  },
  {
    label: "Customers",
    href: "/customers",
    columns: [
      {
        title: "By Organization Size",
        links: [
          { label: "Customers Overview", href: "/customers", description: "See how organizations trust Furix" },
          { label: "Small Business", href: "/customers/small-business", description: "Enterprise security for SMBs" },
          { label: "Medium Business", href: "/customers/medium-business", description: "Scale security with your growth" },
          { label: "Enterprise", href: "/customers/enterprise", description: "Security at enterprise scale" },
          { label: "Government", href: "/customers/government", description: "Compliance-first government security" },
        ],
      },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    columns: [
      {
        title: "Threat Intelligence",
        links: [
          { label: "Resources Hub", href: "/resources", description: "All resources in one place" },
          { label: "Security Alerts", href: "/resources/security-alerts", description: "Latest threat alerts" },
          { label: "Security Advisories", href: "/resources/security-advisories", description: "Expert security advisories" },
          { label: "Global Threat Report", href: "/resources/global-threat-report", description: "Annual threat landscape" },
        ],
      },
      {
        title: "Learn & Explore",
        links: [
          { label: "AI Security Hub", href: "/resources/ai-security-hub", description: "AI in cybersecurity insights" },
          { label: "Blog", href: "/resources/blogs", description: "Latest news & articles" },
          { label: "Customer Stories", href: "/resources/customer-stories", description: "Success stories & case studies" },
        ],
      },
    ],
  },
];

export const UTILITY_LINKS: NavLink[] = [
  { label: "Compliance Frameworks", href: "/compliance-frameworks" },
  { label: "Partners", href: "/partners" },
  { label: "Pricing", href: "/pricing" },
];

export const FOOTER_SECTIONS = [
  {
    title: "Platform",
    links: [
      { label: "Overview", href: "/platform" },
      { label: "Asset Inventory", href: "/platform/asset-inventory" },
      { label: "Vulnerability Management", href: "/platform/vulnerability-management" },
      { label: "Compliance", href: "/platform/compliance" },
      { label: "AI Risk Management", href: "/platform/ai-risk-management" },
      { label: "AI Threat Detection", href: "/platform/ai-threat-detection" },
      { label: "SIEM", href: "/platform/siem" },
      { label: "Cloud Security", href: "/platform/cloud-security" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Overview", href: "/solutions" },
      { label: "Risk Operations", href: "/solutions/risk-operations" },
      { label: "Compliance", href: "/solutions/compliance" },
      { label: "Remediation", href: "/solutions/remediation" },
      { label: "Threat Protection", href: "/solutions/threat-protection" },
      { label: "Anomaly Detection", href: "/solutions/anomaly-detection" },
      { label: "Automation", href: "/solutions/automation" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Overview", href: "/services" },
      { label: "Managed Services", href: "/services/managed-services" },
      { label: "vCISO", href: "/services/vciso" },
      { label: "VAPT", href: "/services/vapt" },
      { label: "SOC", href: "/services/soc" },
      { label: "Consulting", href: "/services/consulting" },
      { label: "Auditing", href: "/services/auditing" },
      { label: "Incident Response", href: "/services/incident-response" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Resources Hub", href: "/resources" },
      { label: "Security Alerts", href: "/resources/security-alerts" },
      { label: "AI Security Hub", href: "/resources/ai-security-hub" },
      { label: "Blog", href: "/resources/blogs" },
      { label: "Customer Stories", href: "/resources/customer-stories" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Customers", href: "/customers" },
      { label: "Partners", href: "/partners" },
      { label: "Compliance Frameworks", href: "/compliance-frameworks" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
];
