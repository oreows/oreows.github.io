// Skills & technical stack displayed in the interactive Skills Bubble Carousel on `/`.

export type SkillCategory =
  | 'Red Teaming & Security'
  | 'Networking & AD'
  | 'Cloud'
  | 'AI / ML'
  | 'Economics & Data'
  | 'Languages & Tools';

export interface SkillItem {
  name: string;
  category: SkillCategory;
  /** Optional short descriptor shown as subtle tooltip/title */
  note?: string;
}

export const SKILL_CATEGORIES: readonly ('All' | SkillCategory)[] = [
  'All',
  'Red Teaming & Security',
  'Networking & AD',
  'Cloud',
  'AI / ML',
  'Economics & Data',
  'Languages & Tools',
] as const;

export const SKILLS: SkillItem[] = [
  // Red Teaming & Security
  { name: 'Linux Hardening', category: 'Red Teaming & Security', note: 'CIS Benchmarks, AppArmor, auditd' },
  { name: 'Windows Hardening', category: 'Red Teaming & Security', note: 'GPOs, Defender, Event Logs' },
  { name: 'Splunk / SIEM', category: 'Red Teaming & Security', note: 'Detection engineering & triage' },
  { name: 'Burp Suite', category: 'Red Teaming & Security', note: 'Web application testing' },
  { name: 'Metasploit', category: 'Red Teaming & Security', note: 'Exploit validation in lab environments' },
  { name: 'Sysmon', category: 'Red Teaming & Security', note: 'Endpoint telemetry & process trees' },

  // Networking & AD
  { name: 'Active Directory', category: 'Networking & AD', note: 'Tiered admin, GPOs, Kerberos' },
  { name: 'Wireshark', category: 'Networking & AD', note: 'Packet inspection & protocol analysis' },
  { name: 'Nmap', category: 'Networking & AD', note: 'Host discovery & service enumeration' },
  { name: 'Cisco IOS', category: 'Networking & AD', note: 'VLANs, ACLs, OSPF, Packet Tracer' },
  { name: 'pfSense / Firewalls', category: 'Networking & AD', note: 'Perimeter segmentation & NAT' },
  { name: 'DNS / DHCP / TCP/IP', category: 'Networking & AD', note: 'Core enterprise network services' },

  // Cloud
  { name: 'AWS', category: 'Cloud', note: 'IAM, VPC, EC2, S3, CloudTrail' },
  { name: 'Microsoft Azure', category: 'Cloud', note: 'Entra ID, VNets, AZ-900 prep' },
  { name: 'Terraform', category: 'Cloud', note: 'Declarative IaC & state workflows' },
  { name: 'Docker', category: 'Cloud', note: 'Containerized labs & services' },
  { name: 'GitHub Actions', category: 'Cloud', note: 'CI/CD & static deployments' },

  // AI / ML
  { name: 'PyTorch', category: 'AI / ML', note: 'Neural architectures & experimentation' },
  { name: 'LLMs & RAG', category: 'AI / ML', note: 'Retrieval pipelines & grounding' },
  { name: 'scikit-learn', category: 'AI / ML', note: 'Classical ML & evaluation metrics' },
  { name: 'Prompt & Eval Design', category: 'AI / ML', note: 'Structured outputs & guardrails' },

  // Economics & Data
  { name: 'R', category: 'Economics & Data', note: 'Statistical modeling & econometrics' },
  { name: 'Econometrics', category: 'Economics & Data', note: 'Panel data, DiD, causal inference' },
  { name: 'SQL', category: 'Economics & Data', note: 'Relational querying & analytics' },
  { name: 'Stata', category: 'Economics & Data', note: 'Empirical regression workflows' },
  { name: 'Pandas / NumPy', category: 'Economics & Data', note: 'Time-series & tabular wrangling' },

  // Languages & Tools
  { name: 'Python', category: 'Languages & Tools', note: 'Automation, security tooling, ML' },
  { name: 'Linux', category: 'Languages & Tools', note: 'Ubuntu, Debian, Kali, RHEL-family' },
  { name: 'Bash / PowerShell', category: 'Languages & Tools', note: 'Cross-platform scripting' },
  { name: 'Git', category: 'Languages & Tools', note: 'Version control & collaboration' },
  { name: 'TypeScript', category: 'Languages & Tools', note: 'Web interfaces & tooling' },
];
