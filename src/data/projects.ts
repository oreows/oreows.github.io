// Structured project entries powering `/projects/` and its 4 track pages.
// Any project with `caseStudySlug` automatically gets a Boilermaker Gold "Read Case Study →" CTA
// linking to `/projects/<track>/<caseStudySlug>/`.

export type ProjectTrack = 'security' | 'cloud' | 'ai' | 'economics';

export type SecuritySubcategory =
  | 'Networking'
  | 'Active Directory'
  | 'Defense / SIEM'
  | 'Offensive';

export interface ProjectItem {
  id: string;
  title: string;
  track: ProjectTrack;
  /** Featured items appear in the Flagship Showcase on `/projects/` (1 per track). */
  featured?: boolean;
  /** Used for filter pills on `/projects/security/`. */
  securityCategory?: SecuritySubcategory;
  problem: string;
  setup: string;
  outcome: string;
  techStack: string[];
  /** Optional diagram/image path in `public/images/...` */
  diagramImage?: string;
  diagramAlt?: string;
  diagramLabel?: string;
  githubUrl?: string;
  demoUrl?: string;
  /** Slug matching a Markdown file in `src/content/projects/` (without `.md`). */
  caseStudySlug?: string;
  date: string;
}

export interface TrackMeta {
  slug: ProjectTrack;
  title: string;
  shortTitle: string;
  eyebrow: string;
  description: string;
  previewTopics: string[];
}

export const TRACKS: Record<ProjectTrack, TrackMeta> = {
  security: {
    slug: 'security',
    title: 'Security & Networking',
    shortTitle: 'Security & Networking',
    eyebrow: 'Track 01 / Defensive & Offensive Systems',
    description:
      'Enterprise Active Directory hardening, packet telemetry, SIEM detection engineering, and segmented network architectures.',
    previewTopics: ['Active Directory', 'Wireshark', 'SIEM / Sysmon', 'Cisco IOS'],
  },
  cloud: {
    slug: 'cloud',
    title: 'Cloud & Infrastructure',
    shortTitle: 'Cloud',
    eyebrow: 'Track 02 / Automated Infrastructure',
    description:
      'Reproducible cloud environments built with Infrastructure as Code, least-privilege IAM, and containerized deployment pipelines.',
    previewTopics: ['AWS', 'Azure', 'Terraform', 'Docker'],
  },
  ai: {
    slug: 'ai',
    title: 'AI & Machine Learning',
    shortTitle: 'AI',
    eyebrow: 'Track 03 / Applied Intelligence',
    description:
      'Grounded retrieval pipelines, anomaly scoring models, and evaluation-driven ML systems built with Python and PyTorch.',
    previewTopics: ['PyTorch', 'LLMs & RAG', 'Python', 'Evals'],
  },
  economics: {
    slug: 'economics',
    title: 'Economics & Quantitative Policy',
    shortTitle: 'Economics',
    eyebrow: 'Track 04 / Empirical Analysis',
    description:
      'Econometric studies, causal inference models, and quantitative briefs connecting macro markets, tech regulation, and incentives.',
    previewTopics: ['R', 'Econometrics', 'Stata', 'Python'],
  },
};

export const PROJECTS: ProjectItem[] = [
  // =========================================================================
  // TRACK 1: SECURITY & NETWORKING
  // =========================================================================
  {
    id: 'ad-telemetry-hardening',
    title: 'Tiered Active Directory & Sysmon Telemetry Lab',
    track: 'security',
    featured: true,
    securityCategory: 'Active Directory',
    problem:
      'Flat Active Directory domains allow rapid lateral movement and credential dumping when Tier-0 assets share sessions with standard workstations.',
    setup:
      'Built an isolated multi-VM Windows Server 2022 + Windows 11 lab enforcing tiered GPO boundaries, LAPS, SMB signing, and a tuned Sysmon configuration shipping logs to a central SIEM.',
    outcome:
      'Reduced simulated Kerberoasting and lateral-movement blast radius and surfaced 100% of test credential-access events in custom correlation alerts.',
    techStack: ['Active Directory', 'Windows Server', 'Sysmon', 'PowerShell', 'Splunk'],
    diagramLabel: 'Architecture: Tier-0 / Tier-1 / Tier-2 AD Forest + Log Forwarder',
    githubUrl: 'https://github.com/oreows',
    caseStudySlug: 'tiered-active-directory-telemetry-lab',
    date: '2026',
  },
  {
    id: 'enterprise-vlan-segmentation',
    title: 'Zero-Trust Campus VLAN & Firewall Segmentation',
    track: 'security',
    securityCategory: 'Networking',
    problem:
      'Unsegmented lab subnets expose management interfaces and IoT endpoints directly to workstation broadcast domains.',
    setup:
      'Designed an 802.1Q trunked topology with dedicated Management, User, DMZ, and Telemetry VLANs enforced by stateful pfSense rules and Cisco ACLs.',
    outcome:
      'Eliminated cross-VLAN east-west reachability for non-whitelisted ports while maintaining sub-millisecond routed throughput in packet captures.',
    techStack: ['Cisco IOS', 'pfSense', 'Wireshark', '802.1Q VLANs', 'ACLs'],
    githubUrl: 'https://github.com/oreows',
    date: '2025',
  },
  {
    id: 'pcap-beacon-detector',
    title: 'Automated PCAP C2 Beaconing & DNS Tunnel Triage',
    track: 'security',
    securityCategory: 'Defense / SIEM',
    problem:
      'Manual packet inspection during incident response is slow when low-and-slow periodic beacons hide inside noisy HTTP/DNS traffic.',
    setup:
      'Authored a Python + Scapy pipeline computing inter-arrival jitter variance, payload Shannon entropy, and NXDOMAIN bursts across exported PCAPs.',
    outcome:
      'Flagged synthetic Cobalt-style jitter beacons and high-entropy DNS exfiltration flows in under 3 seconds per 250 MB capture.',
    techStack: ['Python', 'Wireshark', 'Scapy', 'TShark', 'DNS'],
    githubUrl: 'https://github.com/oreows',
    date: '2025',
  },
  {
    id: 'purple-team-enumeration-harness',
    title: 'Controlled Enumeration & Hardening Audit Suite',
    track: 'security',
    securityCategory: 'Offensive',
    problem:
      'Competition checklists often miss subtle privilege-escalation paths such as unquoted service paths, weak sudoers rules, and stale cron permissions.',
    setup:
      'Combined Nmap service profiling with custom Bash/PowerShell audit scripts to validate posture before and after system hardening.',
    outcome:
      'Cut baseline host audit turnaround time by ~65% across multi-OS Linux and Windows competition images.',
    techStack: ['Nmap', 'Linux', 'Bash', 'PowerShell', 'CIS Benchmarks'],
    githubUrl: 'https://github.com/oreows',
    date: '2025',
  },

  // =========================================================================
  // TRACK 2: CLOUD & INFRASTRUCTURE
  // =========================================================================
  {
    id: 'terraform-zero-trust-vpc',
    title: 'Terraform Multi-Tier AWS VPC & GuardDuty Pipeline',
    track: 'cloud',
    featured: true,
    problem:
      'Manually provisioned cloud sandboxes frequently drift into overly permissive security groups, public S3 buckets, and unlogged IAM actions.',
    setup:
      'Codified a reusable Terraform module deploying public/private subnets, NAT gateway routing, least-privilege IAM roles, VPC Flow Logs, and encrypted S3 state.',
    outcome:
      'Delivered deterministic spin-up and teardown in under 4 minutes with automated static policy checks blocking public ingress misconfigurations.',
    techStack: ['Terraform', 'AWS VPC', 'IAM', 'CloudTrail', 'GitHub Actions'],
    diagramLabel: 'Architecture: Public ALB → Private App Subnets → Isolated Data Tier',
    githubUrl: 'https://github.com/oreows',
    caseStudySlug: 'terraform-zero-trust-vpc',
    date: '2026',
  },
  {
    id: 'containerized-honeypot-stack',
    title: 'Dockerized Telemetry & Honeypot Collector Stack',
    track: 'cloud',
    problem:
      'Spinning up reproducible security observation nodes across cloud VMs requires consistent isolation and log forwarding.',
    setup:
      'Packaged Cowrie SSH/Telnet traps, Filebeat shippers, and a lightweight dashboard inside hardened rootless Docker Compose definitions.',
    outcome:
      'Deployed clean observation nodes in minutes with automated log rotation and zero host-level package clutter.',
    techStack: ['Docker', 'Linux', 'Filebeat', 'YAML', 'Networking'],
    githubUrl: 'https://github.com/oreows',
    date: '2025',
  },
  {
    id: 'azure-hybrid-identity-sandbox',
    title: 'Azure Entra ID & Conditional Access Lab Blueprint',
    track: 'cloud',
    problem:
      'Hybrid organizations struggle to enforce MFA and device-compliance policies uniformly across cloud SaaS and on-prem resources.',
    setup:
      'Modeled an Azure Virtual Network paired with Entra ID role-based access control, conditional access policy templates, and resource-lock guardrails.',
    outcome:
      'Produced a documented reference architecture aligned with AZ-900 governance and zero-trust identity principles.',
    techStack: ['Microsoft Azure', 'Entra ID', 'RBAC', 'VNets'],
    githubUrl: 'https://github.com/oreows',
    date: '2026',
  },

  // =========================================================================
  // TRACK 3: AI & MACHINE LEARNING
  // =========================================================================
  {
    id: 'sec-compliance-rag',
    title: 'Citation-Grounded Security Policy & NIST RAG Assistant',
    track: 'ai',
    featured: true,
    problem:
      'General-purpose LLMs frequently hallucinate control IDs when engineers query dense NIST SP 800-53 or CIS benchmark PDFs.',
    setup:
      'Implemented a hybrid BM25 + dense-vector retrieval pipeline with section-aware chunking, strict citation formatting, and an automated faithfulness eval suite.',
    outcome:
      'Achieved high citation precision across test compliance queries while rejecting out-of-scope prompts with explicit abstention.',
    techStack: ['Python', 'PyTorch', 'RAG', 'Vector Search', 'Evaluations'],
    diagramLabel: 'Pipeline: Document Chunker → Hybrid Retriever → Grounded Generator',
    githubUrl: 'https://github.com/oreows',
    date: '2026',
  },
  {
    id: 'netflow-anomaly-autoencoder',
    title: 'Unsupervised NetFlow Anomaly Scoring with PyTorch',
    track: 'ai',
    problem:
      'Signature-based IDS rules miss novel volumetric or timing anomalies when labeled attack telemetry is scarce.',
    setup:
      'Trained a PyTorch tabular autoencoder on normalized benign flow features (bytes, packet rates, duration, flag ratios) to score reconstruction error.',
    outcome:
      'Separated synthetic scan and exfiltration bursts from baseline traffic with calibrated precision-recall thresholds.',
    techStack: ['PyTorch', 'Python', 'scikit-learn', 'Pandas'],
    githubUrl: 'https://github.com/oreows',
    date: '2025',
  },

  // =========================================================================
  // TRACK 4: ECONOMICS & QUANTITATIVE POLICY
  // =========================================================================
  {
    id: 'cloud-concentration-market-power',
    title: 'Empirical Analysis of Cloud Hyperscaler Pricing & Switching Costs',
    track: 'economics',
    featured: true,
    problem:
      'Egress fee structures and proprietary managed services create lock-in dynamics that complicate antitrust and enterprise procurement modeling.',
    setup:
      'Constructed a panel dataset of regional compute, storage, and egress pricing schedules and modeled multi-cloud switching cost elasticity in R.',
    outcome:
      'Delivered a reproducible quantitative brief illustrating how data-gravity thresholds alter optimal multi-cloud allocation.',
    techStack: ['R', 'Econometrics', 'Tidyverse', 'Panel Data', 'LaTeX'],
    diagramLabel: 'Empirical Report: Cross-Region Egress Elasticity & Lock-In Curves',
    githubUrl: 'https://github.com/oreows',
    date: '2026',
  },
  {
    id: 'breach-disclosure-event-study',
    title: 'Cyber Breach Disclosure Timing & Equity Volatility Event Study',
    track: 'economics',
    problem:
      'Mandatory 4-day disclosure rules aim to reduce information asymmetry, yet short-window market reactions vary sharply by sector and severity.',
    setup:
      'Ran a Fama-French market-model abnormal-return event study in Python and Stata across disclosed public-firm security incidents.',
    outcome:
      'Quantified cumulative abnormal return (CAR) dispersion across [-5, +10] trading windows and documented sensitivity to incident disclosure clarity.',
    techStack: ['Python', 'Stata', 'SQL', 'Event Study', 'Statsmodels'],
    githubUrl: 'https://github.com/oreows',
    date: '2025',
  },
];
