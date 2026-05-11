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
  aisha: { initials: "FX", name: "Furix AI Team", role: "Lead Threat Analyst" },
  priya: { initials: "FX", name: "Furix AI Team", role: "Vulnerability Research" },
  maya: { initials: "FX", name: "Furix AI Team", role: "AI Security Lead" },
};


export const ARTICLES: Article[] = [
  // ─── Article 1: Apache HTTP Server RCE ───────────────────────────────────
  {
    slug: "apache-http-server-critical-rce-cve-2026-23918",
    category: "Vulnerability Research",
    title: "Critical Apache HTTP Server Flaw Exposes Millions of Servers to Remote Code Execution",
    description:
      "A high-severity double-free memory corruption bug in Apache HTTP Server 2.4.66's HTTP/2 implementation enables unauthenticated RCE. Five CVEs patched in version 2.4.67 — here is what your team needs to do now.",
    publishedAt: "2026-05-11",
    updatedAt: "2026-05-11T08:00:00Z",
    readTime: "7 min read",
    author: AUTHORS.priya,
    intelCode: "FX-VULN-2026-0505",
    classification: "TLP:CLEAR",
    hero: {
      src: "https://cybersecuritynews.com/wp-content/uploads/2026/05/Apache-HTTP-Server-RCE.webp",
      alt: "Apache HTTP Server RCE vulnerability",
    },
    body: [
      {
        type: "p",
        text: "The Apache Software Foundation released a critical security update on May 4, 2026, patching five vulnerabilities across Apache HTTP Server, the world's most widely deployed web server software. Version 2.4.67 contains all fixes. Any organization still running version 2.4.66 or earlier is exposed to a chain of vulnerabilities that range from denial-of-service to full unauthenticated remote code execution.",
      },
      {
        type: "callout",
        tone: "critical",
        title: "Immediate action required",
        text: "CVE-2026-23918 (CVSS 8.8) enables remote code execution via a double-free memory corruption bug in the HTTP/2 stack. If you are running Apache 2.4.66, upgrade to 2.4.67 now or disable HTTP/2 as an interim measure.",
      },
      {
        type: "h2",
        id: "primary-vulnerability",
        text: "CVE-2026-23918: The Critical Double-Free in HTTP/2",
      },
      {
        type: "p",
        text: "CVE-2026-23918 is the most severe of the five disclosures, carrying a CVSS base score of 8.8 (High). The bug is a double-free memory corruption flaw residing exclusively in Apache HTTP Server version 2.4.66, within the HTTP/2 protocol implementation. It is triggered during early stream reset sequences — a standard HTTP/2 flow control operation — meaning no special permissions or authentication are required to reach the vulnerable code path from the network.",
      },
      {
        type: "p",
        text: "Double-free vulnerabilities corrupt heap memory structures by freeing the same memory allocation twice. On modern systems, this class of bug can be weaponized by sophisticated attackers to redirect execution flow to attacker-controlled code, achieving remote code execution with the privileges of the httpd process. The vulnerability was first reported on December 10, 2025, by researchers from striga.ai and isec.pl, with a patch committed the following day.",
      },
      {
        type: "pullquote",
        text: "A double-free in a default-enabled protocol handler like HTTP/2 represents the highest-impact class of web server vulnerability. No authentication barrier, no special endpoint — just a malformed stream reset sequence is sufficient.",
        attribution: "Furix AI Team, Vulnerability Research · Furix Feed",
      },
      {
        type: "h2",
        id: "secondary-vulnerabilities",
        text: "Four Additional CVEs: Privilege Escalation, Buffer Overflow, and DoS",
      },
      {
        type: "p",
        text: "Beyond the critical RCE flaw, Apache 2.4.67 addresses four additional vulnerabilities covering privilege escalation, buffer overflow, resource exhaustion, and denial-of-service. While individually rated lower severity, these can be combined with the primary CVE or exploited independently against hardened environments.",
      },
      {
        type: "p",
        text: "CVE-2026-24072 (Moderate) affects mod_rewrite's ap_expr evaluation engine. Local .htaccess authors — users with write access to server configuration files — can exploit this flaw to read arbitrary files on the server with the privileges of the httpd process. In shared hosting environments where multiple tenants can modify .htaccess files, this represents a meaningful lateral-movement risk. The flaw was reported January 20, 2026.",
      },
      {
        type: "p",
        text: "CVE-2026-28780 (Low) is a heap-based buffer overflow in mod_proxy_ajp, exploitable when Apache is configured to proxy requests to a backend AJP server. A malicious backend — or an attacker who has compromised a backend — can send crafted AJP responses that trigger a 4-byte heap overwrite on the Apache frontend. While limited in scope without backend access, it is a relevant vector in microservice architectures.",
      },
      {
        type: "p",
        text: "CVE-2026-29168 (Low) affects mod_md — the module responsible for automatic TLS certificate management via ACME/Let's Encrypt — in versions 2.4.30 through 2.4.66. The OCSP response handler performs no cap on resource allocation, allowing a malicious OCSP responder to exhaust server memory and trigger a denial-of-service condition. CVE-2026-29169 (Low) is a NULL pointer dereference in mod_dav_lock that causes an httpd worker crash, similarly resulting in denial-of-service.",
      },
      {
        type: "callout",
        tone: "warning",
        title: "Shared hosting and cloud environments",
        text: "CVE-2026-24072 is particularly relevant for managed hosting providers. Any environment where tenants control .htaccess files should treat this as a high-severity privilege escalation, regardless of the Moderate NVD rating.",
      },
      {
        type: "h2",
        id: "affected-versions",
        text: "Affected Versions at a Glance",
      },
      {
        type: "p",
        text: "CVE-2026-23918 exclusively affects version 2.4.66. All four remaining CVEs affect versions 2.4.66 and earlier, with CVE-2026-29168 further scoped to versions 2.4.30 and above. Every supported Apache HTTP Server installation below 2.4.67 is vulnerable to at least one of the five patched flaws.",
      },
      {
        type: "h2",
        id: "remediation",
        text: "Remediation and Interim Mitigations",
      },
      {
        type: "actions",
        items: [
          "Upgrade to Apache HTTP Server 2.4.67 immediately — this is the only complete remediation for all five CVEs.",
          "If immediate upgrade is operationally blocked, disable HTTP/2 (Protocols h2 h2c directive) to eliminate the CVE-2026-23918 RCE vector.",
          "Remove the mod_dav_lock module from active configurations if WebDAV locking is not in use — this eliminates the DoS vector from CVE-2026-29169.",
          "Audit .htaccess permissions and restrict write access to trusted users only to mitigate CVE-2026-24072 in shared environments.",
          "Review mod_proxy_ajp configurations and ensure AJP backend endpoints are locked down to trusted internal infrastructure only.",
        ],
      },
      {
        type: "note",
        text: "Full YARA detection rules for CVE-2026-23918 exploitation attempts, Sigma queries for httpd crash telemetry, and IOC sets are available to Furix Feed subscribers in the Threat Portal.",
      },
    ],
  },

  // ─── Article 2: Palo Alto PAN-OS Active Exploitation ─────────────────────
  {
    slug: "palo-alto-pan-os-rce-cve-2026-0300-active-exploitation",
    category: "Threat Intel",
    title: "Palo Alto PAN-OS Zero-Day Under Active Exploitation: CVSS 9.3 RCE via Authentication Portal",
    description:
      "CVE-2026-0300 is a buffer overflow in PAN-OS's User-ID Authentication Portal enabling unauthenticated root-level RCE on PA-Series and VM-Series firewalls. CISA has added it to the KEV catalog with a federal compliance deadline.",
    publishedAt: "2026-05-11",
    updatedAt: "2026-05-11T09:00:00Z",
    readTime: "8 min read",
    author: AUTHORS.aisha,
    intelCode: "FX-INTEL-2026-0506",
    classification: "TLP:CLEAR",
    hero: {
      src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgF11tAg5Rdf8st9TeSlgPkW_Rn1I3Xi4Xl6wJjNMThFLB0oYYl2kKURYxYxgtnEphAJkeHzRxVrm8LX_7i8RDXgdLQhq4HM5ecZCrv3biRciuLM2JufgdxHqJR3eNTcTsIBWJBAz1Nv8Gac1fhW0vZ8Kgb7RFOC7_9zkL7Uy_SCrFOKps1scenY4c_LPSH/s1700-e365/paloalto.jpg",
      alt: "Palo Alto PAN-OS firewall vulnerability",
    },
    body: [
      {
        type: "p",
        text: "Palo Alto Networks disclosed on May 6, 2026, that CVE-2026-0300 — a critical buffer overflow vulnerability in the User-ID Authentication Portal (Captive Portal) component of PAN-OS — is under active, limited exploitation in the wild. The flaw enables unauthenticated remote code execution with root privileges on PA-Series physical firewalls and VM-Series virtual firewalls, making it one of the most severe network security vulnerabilities disclosed in 2026.",
      },
      {
        type: "callout",
        tone: "critical",
        title: "CISA KEV — active exploitation confirmed",
        text: "CISA added CVE-2026-0300 to its Known Exploited Vulnerabilities catalog on May 6, 2026. Federal agencies have a compliance deadline of May 9, 2026. Patches are releasing May 13, 2026 — interim mitigations must be applied immediately.",
      },
      {
        type: "h2",
        id: "vulnerability-breakdown",
        text: "CVE-2026-0300: Technical Breakdown",
      },
      {
        type: "p",
        text: "The vulnerability is a classic buffer overflow in the User-ID Authentication Portal, a PAN-OS component used to map IP addresses to user identities for policy enforcement. When the portal is reachable from untrusted networks or the public internet, an unauthenticated attacker can send a specially crafted request that overflows a stack buffer, corrupting adjacent memory and hijacking control flow. Successful exploitation yields root-level code execution on the firewall itself.",
      },
      {
        type: "p",
        text: "The CVSS base score varies by deployment configuration: 9.3 when the Authentication Portal is exposed to the internet or untrusted networks, and 8.7 when access is restricted to trusted internal IP ranges. This scoring difference reflects the attack vector component — but organizations that have restricted access are not immune; they remain vulnerable to exploitation from any compromised internal asset that can reach the portal.",
      },
      {
        type: "pullquote",
        text: "This vulnerability is specific to a limited number of customers with their User-ID Authentication Portal exposed to the public internet or untrusted IP addresses. We have observed limited exploitation.",
        attribution: "Palo Alto Networks Security Advisory · May 2026",
      },
      {
        type: "h2",
        id: "affected-versions",
        text: "Affected PAN-OS Versions",
      },
      {
        type: "p",
        text: "The vulnerability spans multiple PAN-OS release trains. PAN-OS 12.1 is affected in all builds prior to 12.1.4-h5 and 12.1.7. PAN-OS 11.2 is affected prior to 11.2.4-h17, 11.2.7-h13, 11.2.10-h6, and 11.2.12. PAN-OS 11.1 requires upgrade to 11.1.4-h33, 11.1.6-h32, 11.1.7-h6, 11.1.10-h25, 11.1.13-h5, or 11.1.15. PAN-OS 10.2 requires 10.2.7-h34, 10.2.10-h36, 10.2.13-h21, 10.2.16-h7, or 10.2.18-h6 minimum.",
      },
      {
        type: "p",
        text: "Cloud NGFW and Panorama appliances are not affected. Organizations running only these deployment types do not need to take emergency action for this specific vulnerability, though general PAN-OS hygiene reviews remain advisable.",
      },
      {
        type: "callout",
        tone: "warning",
        title: "Patch timeline gap",
        text: "Palo Alto Networks patches are not scheduled for release until May 13, 2026. With CISA's federal deadline of May 9, the seven-day window between confirmation and patch availability means every organization must implement interim mitigations immediately.",
      },
      {
        type: "h2",
        id: "exploitation-context",
        text: "Exploitation Context and Threat Actor Activity",
      },
      {
        type: "p",
        text: "The exploitation observed to date has been described as 'limited' — targeting organizations with authentication portals directly exposed to the public internet. This pattern is consistent with early-phase reconnaissance and targeted intrusion attempts rather than broad opportunistic mass-exploitation. However, the window before broader exploitation tooling emerges is narrow. Historically, firewall vulnerabilities at this severity level transition from limited to widespread exploitation within days of CISA KEV listing.",
      },
      {
        type: "p",
        text: "Network perimeter devices like next-generation firewalls represent a particularly high-value target for threat actors. Compromising the firewall itself — rather than a system behind it — grants an attacker a persistent, privileged vantage point inside the network perimeter with the ability to intercept, modify, or redirect traffic, disable security controls, and conduct lateral movement with minimal friction.",
      },
      {
        type: "h2",
        id: "remediation",
        text: "Immediate Mitigations and Remediation Plan",
      },
      {
        type: "actions",
        items: [
          "Disable the User-ID Authentication Portal entirely on all internet-facing PAN-OS interfaces if it is not operationally required.",
          "Restrict Authentication Portal access to trusted internal IP address ranges using Palo Alto's management access controls — eliminate all untrusted network exposure.",
          "Audit all PA-Series and VM-Series firewall configurations to identify any internet-exposed portal instances; assume breach posture on exposed devices until mitigated.",
          "Apply the vendor patch for your release train on May 13, 2026, as the only complete remediation for CVE-2026-0300.",
          "Enable Furix real-time threat monitoring for PAN-OS exploitation IOCs and watch for anomalous authentication events in firewall logs from the past 30 days.",
        ],
      },
      {
        type: "note",
        text: "Furix Feed subscribers can access live IOC sets, Sigma detection rules for PAN-OS authentication anomalies, and tactical response playbooks for CVE-2026-0300 in the Threat Portal.",
      },
    ],
  },

  // ─── Article 3: AI Uncovers 20-Year-Old Database Bugs ────────────────────
  {
    slug: "ai-uncovers-20-year-old-vulnerabilities-postgresql-mariadb",
    category: "AI Security",
    title: "AI Surfaces 20-Year-Old Critical Bugs in PostgreSQL and MariaDB Used by 80% of Cloud Environments",
    description:
      "An AI-powered code analysis tool named Xint Code discovered high and critical-severity buffer overflow vulnerabilities in PostgreSQL's pgcrypto extension and MariaDB's JSON schema engine — some dormant for over two decades. All flaws are now patched.",
    publishedAt: "2026-05-11",
    updatedAt: "2026-05-11T10:00:00Z",
    readTime: "9 min read",
    author: AUTHORS.maya,
    intelCode: "FX-AI-2026-0505",
    classification: "TLP:CLEAR",
    hero: {
      src: "https://www.infoworld.com/wp-content/uploads/2026/05/4167143-0-66667700-1777982287-shutterstock_258191603-100948394-orig.jpg?quality=50&strip=all&w=1024",
      alt: "AI finds 20-year-old bugs in PostgreSQL and MariaDB",
    },
    body: [
      {
        type: "p",
        text: "Security researchers have disclosed a set of high and critical-severity vulnerabilities in two of the world's most widely deployed open-source databases — PostgreSQL and MariaDB — discovered using an AI-powered static analysis tool called Xint Code during the Wiz zeroday.cloud hacking event. Some of the vulnerable code has been present in production systems for more than twenty years, illustrating the scale of the technical debt that AI-assisted security tooling is now beginning to surface at speed.",
      },
      {
        type: "p",
        text: "All flaws were fixed in February 2026, but public disclosure of the vulnerabilities — alongside the availability of exploit code — means organizations running unpatched database versions are acutely exposed. PostgreSQL maintainers estimate that 80% of cloud environments use PostgreSQL, with 45% directly internet-exposed, translating to tens of millions of potentially vulnerable database instances globally.",
      },
      {
        type: "callout",
        tone: "critical",
        title: "Patch immediately",
        text: "PostgreSQL CVE-2026-2005 and CVE-2026-2006 are fixed in v18.2, v17.8, v16.12, v15.16, and v14.21. MariaDB CVE-2026-32710 is fixed in 11.4.10 and 11.8.6. Exploit code is publicly available — treat unpatched instances as compromised.",
      },
      {
        type: "h2",
        id: "ai-discovery",
        text: "How AI Found What Human Auditors Missed for Two Decades",
      },
      {
        type: "p",
        text: "Xint Code, the AI security analysis tool used to discover these vulnerabilities, represents a new class of automated security tooling capable of performing deep semantic analysis of large, complex codebases at a speed and scale that is impractical for human researchers alone. Traditional manual code review and fuzzing approaches have historically struggled with mature open-source projects like PostgreSQL and MariaDB, where millions of lines of code span decades of development history and deeply nested call chains obscure dangerous patterns.",
      },
      {
        type: "p",
        text: "The discovery of bugs in code contributed to PostgreSQL in 2005 — over twenty years ago — demonstrates that AI-assisted analysis is not merely finding low-hanging fruit in new code. It is retroactively auditing established, battle-tested codebases with fresh eyes and without the cognitive anchoring biases that affect human reviewers who assume widely-used, long-standing code is safe by virtue of its longevity.",
      },
      {
        type: "pullquote",
        text: "The vulnerable code has been present since pgcrypto was first contributed in 2005 — more than 20 years ago. AI-assisted analysis is now surfacing legacy technical debt at a rate that the security industry must be prepared to respond to.",
        attribution: "Xint Code Research Team · Wiz zeroday.cloud Event, 2026",
      },
      {
        type: "h2",
        id: "postgresql-vulnerabilities",
        text: "PostgreSQL: Two High-Severity Buffer Overflows in pgcrypto",
      },
      {
        type: "p",
        text: "CVE-2026-2005 is a heap-based buffer overflow residing in PostgreSQL's pgcrypto extension — the module that provides cryptographic functions including PGP encryption, hashing, and password hashing utilities. The flaw carries a CVSS base score of 8.8 (High) and is exploitable when the pgcrypto functions process user-controlled input without adequate bounds checking. Successful exploitation enables remote code execution in the context of the PostgreSQL server process.",
      },
      {
        type: "p",
        text: "CVE-2026-2006 is a related missing-validation vulnerability, rated slightly higher at CVSS 8.9, also allowing arbitrary code execution. Both CVEs were discovered by the research team Bugz Bunnies and affect all supported PostgreSQL versions through v14.21. Fixes are available in v18.2, v17.8, v16.12, v15.16, and v14.21.",
      },
      {
        type: "p",
        text: "The exposure is significant. pgcrypto is widely enabled in cloud-hosted PostgreSQL deployments — particularly on AWS RDS, Google Cloud SQL, and Azure Database for PostgreSQL — because applications commonly use it for column-level encryption of sensitive data. Organizations that have enabled pgcrypto believing they were adding a security layer may inadvertently be running the vulnerable code path against user-supplied input.",
      },
      {
        type: "callout",
        tone: "warning",
        title: "pgcrypto in cloud environments",
        text: "If your PostgreSQL instance has the pgcrypto extension enabled and processes any user-controlled input through functions like pgp_sym_encrypt, pgp_pub_encrypt, or gen_salt, treat this as a high-priority patch. Cloud providers are pushing updates — verify your managed instance version.",
      },
      {
        type: "h2",
        id: "mariadb-vulnerability",
        text: "MariaDB: Critical JSON Schema Validation Buffer Overflow",
      },
      {
        type: "p",
        text: "CVE-2026-32710 is a buffer overflow in MariaDB's JSON_SCHEMA_VALID() function — the built-in SQL function used to validate JSON documents against JSON Schema definitions. NIST rates this vulnerability at CVSS 9.9 (Critical), though GitHub's advisory assigns CVSS 8.5 (High). The discrepancy stems from differing assessments of the attack prerequisites: the vulnerability requires an authenticated SQL session, which NIST treats as a lower bar than GitHub's scoring reflects.",
      },
      {
        type: "p",
        text: "In practice, the authentication barrier is less protective than it appears. The Xint Code team observed that any user capable of opening a SQL session 'can reach this code path with a single function call.' Attack vectors for obtaining a SQL session in a targeted environment are numerous: stolen credentials, SQL injection in an upstream application layer, lateral movement from a compromised adjacent service, or exploitation of other lower-severity database vulnerabilities. Affected versions are MariaDB 11.4.1 through 11.4.9 and 11.8.1 through 11.8.5. Fixed versions are 11.4.10 and 11.8.6.",
      },
      {
        type: "p",
        text: "The research team noted that while successful code execution would require manipulation of the memory layout — achievable in controlled lab environments — real-world exploitation complexity varies by deployment. Hardened deployments with address space layout randomization and stack canaries reduce exploitability, but do not eliminate risk entirely, particularly for advanced persistent threat actors with time to develop targeted exploits.",
      },
      {
        type: "h2",
        id: "broader-implications",
        text: "The Broader Implication: AI Is Changing the Vulnerability Discovery Landscape",
      },
      {
        type: "p",
        text: "These disclosures are a signal, not an anomaly. AI-powered security analysis is maturing rapidly, and the industry should expect an accelerating cadence of vulnerability disclosures in long-established open-source and commercial software. Code that has been implicitly trusted for years by virtue of its age and widespread adoption is now being systematically re-analyzed by tools that do not carry assumptions about what should be safe.",
      },
      {
        type: "p",
        text: "For security teams, this means patch management programs must be designed to handle unexpected disclosures in deeply embedded dependencies — not just newly released software. Database engines, cryptographic libraries, and infrastructure components that have been stable for years are now in scope for active vulnerability research in a way that traditional tooling could not make economically viable.",
      },
      {
        type: "h2",
        id: "remediation",
        text: "Remediation Actions",
      },
      {
        type: "actions",
        items: [
          "Upgrade PostgreSQL to v18.2, v17.8, v16.12, v15.16, or v14.21 immediately to patch CVE-2026-2005 and CVE-2026-2006.",
          "Upgrade MariaDB to 11.4.10 or 11.8.6 immediately to patch CVE-2026-32710.",
          "Audit all PostgreSQL deployments for pgcrypto extension usage — run SELECT extname FROM pg_extension WHERE extname = 'pgcrypto'; — and prioritize patching those instances.",
          "For cloud-managed PostgreSQL (AWS RDS, GCP Cloud SQL, Azure), verify the maintenance window schedule and manually initiate the minor version upgrade if auto-update is not enabled.",
          "Review database access controls and reduce the number of users with SQL session access to the minimum necessary to limit CVE-2026-32710 exposure.",
          "Implement anomaly detection on database query patterns — single-function calls to JSON_SCHEMA_VALID with unusual input sizes are a potential exploitation indicator.",
        ],
      },
      {
        type: "note",
        text: "Furix Feed subscribers have access to full exploit signatures, database query anomaly detection rules, and a cloud inventory scanner to identify vulnerable PostgreSQL and MariaDB instances across your environment.",
      },
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getAllArticleSummaries(): ArticleSummary[] {
  return ARTICLES.map(({ body, ...rest }) => {
    void body;
    return rest as ArticleSummary;
  });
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
