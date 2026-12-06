// Core tools and technologies backed by projects, labs, and coursework on this site.

export type SkillCategory =
  | 'Security & Systems'
  | 'Cloud & Infrastructure'
  | 'Data & Modeling';

export interface SkillItem {
  name: string;
  category: SkillCategory;
  note: string;
}

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  'Security & Systems',
  'Cloud & Infrastructure',
  'Data & Modeling',
] as const;

export const SKILLS: SkillItem[] = [
  // Security & Systems
  {
    name: 'Linux & Bash',
    category: 'Security & Systems',
    note: 'Automated Ubuntu and Debian hardening scripts, PAM password rules, and firewall baselines.',
  },
  {
    name: 'Windows Server & AD',
    category: 'Security & Systems',
    note: 'Active Directory domain hardening, group policy auditing, and access controls.',
  },
  {
    name: 'Wireshark & Nmap',
    category: 'Security & Systems',
    note: 'Packet capture inspection, host discovery, and Cisco network troubleshooting.',
  },
  {
    name: 'Burp Suite',
    category: 'Security & Systems',
    note: 'HTTP request inspection and web security testing during CTF competitions.',
  },

  // Cloud & Infrastructure
  {
    name: 'Python & FastAPI',
    category: 'Cloud & Infrastructure',
    note: 'Serverless inference APIs with Mangum, traffic simulation, and security scripting.',
  },
  {
    name: 'AWS Lambda & ECR',
    category: 'Cloud & Infrastructure',
    note: 'Serverless anomaly detection pipelines and container image deployments.',
  },
  {
    name: 'Docker',
    category: 'Cloud & Infrastructure',
    note: 'Containerized API builds packaged to match AWS ECR v2 Schema 2 constraints.',
  },
  {
    name: 'Microsoft Azure',
    category: 'Cloud & Infrastructure',
    note: 'Entra ID identity event triage, Sentinel log review, and AZ-900 fundamentals.',
  },

  // Data & Modeling
  {
    name: 'Scikit-Learn',
    category: 'Data & Modeling',
    note: 'Intrusion detection models trained on high-dimensional CIC-IDS2017 traffic data.',
  },
  {
    name: 'Pandas & NumPy',
    category: 'Data & Modeling',
    note: 'Telemetry cleanup, polynomial regression fitting, and Monte Carlo simulations.',
  },
  {
    name: 'Financial Modeling & Excel',
    category: 'Data & Modeling',
    note: 'Three-scenario operating forecasts, EV/EBITDA comps, and debt covenant models.',
  },
  {
    name: 'SQL',
    category: 'Data & Modeling',
    note: 'Relational querying for security logs and data analysis.',
  },
];
