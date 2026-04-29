export const FEATURES = [
  {
    icon: "Search",
    title: "Agentless Scanning",
    description:
      "Zero software on your endpoints. Connect with read-only credentials and scan your entire infrastructure in minutes.",
  },
  {
    icon: "Brain",
    title: "AI Risk Scoring",
    description:
      "Go beyond CVSS. Our AI agents analyze business context, asset criticality, and exploit likelihood to prioritize what actually matters.",
  },
  {
    icon: "ClipboardCheck",
    title: "Compliance Mapping",
    description:
      "Auto-map findings to 25+ frameworks including CIS, PCI-DSS, ISO 27001, and NIST CSF. No more spreadsheet nightmares.",
  },
  {
    icon: "ShieldCheck",
    title: "Auto Remediation",
    description:
      "AI-generated fix recommendations with one-click remediation. Human-in-the-loop for critical changes.",
  },
  {
    icon: "BarChart3",
    title: "SIEM & Anomaly Detection",
    description:
      "Ingest logs, detect anomalies, and correlate events across your stack. AI cuts through the noise.",
  },
  {
    icon: "Lock",
    title: "Governed AI Actions",
    description:
      "4-tier governance model. Auto-execute low-risk. Approve standard. Escalate critical. Hard-block dangerous.",
  },
] as const;

export const PAIN_POINTS = [
  "Legacy scanners dump 10,000 CVEs on your team. No context. No priority.",
  "Compliance mapping is still a manual spreadsheet nightmare.",
  "Deploying agents on every endpoint takes weeks and breaks things.",
] as const;

export const STEPS = [
  {
    number: "1",
    title: "Connect",
    description:
      "Read-only creds, no agents installed. Scan starts in minutes.",
  },
  {
    number: "2",
    title: "Analyze",
    description:
      "AI agents reason over findings, prioritize by real business risk.",
  },
  {
    number: "3",
    title: "Act",
    description:
      "Auto-remediation with human-in-the-loop for critical actions.",
  },
] as const;

export const DIFFERENTIATORS = [
  {
    metric: "0 agents",
    description:
      "Zero software on your endpoints. Deploy with read-only credentials in under 5 minutes.",
  },
  {
    metric: "Beyond CVSS",
    description:
      "A CVSS 7.0 on your payment gateway ranks above a CVSS 9.8 on an isolated dev box. Context matters.",
  },
  {
    metric: "4-tier AI",
    description:
      "Auto-execute low-risk. Approve standard. Escalate critical. Hard-block dangerous. You stay in control.",
  },
] as const;

export const COMPLIANCE_FRAMEWORKS = [
  "GDPR",
  "CMMC",
  "COBIT",
  "CCPA",
  "CSPM",
  "SOC 2",
  "NIST CSF 2.0",
  "NIST 800-53",
  "ISO 27001",
  "PCI-DSS 4.0",
  "HIPAA",
  "CIS v8.1",
] as const;

export const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Why Furix", href: "#differentiators" },
] as const;

// ─── Conversion / contact ───
// Single source of truth for every "Request Early Access" / "Email Us" CTA
// across the marketing site. Change the address here to update everywhere.
export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@furix.ai";

/** Homepage anchor that hosts the "Request Early Access" waitlist form. */
export const EARLY_ACCESS_HREF = "/#cta";

/** mailto: link for the secondary "Email Us" CTA, with a Furix-tagged subject. */
export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
  "Furix AI — Request Early Access",
)}`;
