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
  { name: 'CrowdStrike', category: 'Red Teaming & Security', note: 'Endpoint detection & SOC alert triage' },
  { name: 'Darktrace', category: 'Red Teaming & Security', note: 'Network anomaly & model breach investigation' },
  { name: 'Splunk', category: 'Red Teaming & Security', note: 'SIEM log analysis & threat detection' },
  { name: 'Microsoft Sentinel', category: 'Red Teaming & Security', note: 'Cloud SIEM & security monitoring' },
  { name: 'Burp Suite', category: 'Red Teaming & Security', note: 'Web application testing & CTFs' },
  { name: 'Linux Hardening', category: 'Red Teaming & Security', note: 'PAM policies, IAM & automated baselines' },
  { name: 'Windows Hardening', category: 'Red Teaming & Security', note: 'Windows Server & CyberPatriot defense' },
  { name: 'Incident Response', category: 'Red Teaming & Security', note: 'SOC triage, escalation & remediation' },

  // Networking & AD
  { name: 'Active Directory', category: 'Networking & AD', note: 'Enterprise identity & domain hardening' },
  { name: 'Entra ID', category: 'Networking & AD', note: 'Azure AD identity events & access governance' },
  { name: 'IAM', category: 'Networking & AD', note: 'Identity & access management enforcement' },
  { name: 'Wireshark', category: 'Networking & AD', note: 'Packet capture & protocol inspection' },
  { name: 'tcpdump', category: 'Networking & AD', note: 'CLI packet analysis & network debugging' },
  { name: 'Nmap', category: 'Networking & AD', note: 'Host discovery & service enumeration' },
  { name: 'Firewalls & VPNs', category: 'Networking & AD', note: 'Perimeter filtering & encrypted tunneling' },

  // Cloud
  { name: 'AWS', category: 'Cloud', note: 'Lambda, ECR & serverless ML deployment' },
  { name: 'Microsoft Azure', category: 'Cloud', note: 'Cloud fundamentals, Entra ID & Sentinel' },
  { name: 'Docker', category: 'Cloud', note: 'Containerized APIs & ECR image builds' },
  { name: 'Kubernetes', category: 'Cloud', note: 'Container orchestration fundamentals' },
  { name: 'FastAPI', category: 'Cloud', note: 'Serverless Python APIs with Mangum' },
  { name: 'VMware', category: 'Cloud', note: 'Custom VM sandboxes & multi-OS QA' },

  // AI / ML
  { name: 'Scikit-Learn', category: 'AI / ML', note: 'ML classification pipelines & IDS models' },
  { name: 'Machine Learning', category: 'AI / ML', note: 'Anomaly detection & regression modeling' },
  { name: 'Monte Carlo & GBM', category: 'AI / ML', note: 'Stochastic simulation & options backtesting' },
  { name: 'Statistical Analysis', category: 'AI / ML', note: 'Quantitative inference & model evaluation' },

  // Economics & Data
  { name: 'Financial Modeling', category: 'Economics & Data', note: '3-scenario operating & covenant models' },
  { name: 'Equity Valuation', category: 'Economics & Data', note: 'EV/EBITDA comps & sensitivity analysis' },
  { name: 'Excel', category: 'Economics & Data', note: 'Valuation, comps & liquidity modeling' },
  { name: 'Pandas / NumPy', category: 'Economics & Data', note: 'Tabular data wrangling & numerical analysis' },
  { name: 'SQL', category: 'Economics & Data', note: 'Relational querying & security analytics' },
  { name: 'Policy & Trade Analysis', category: 'Economics & Data', note: 'Micro, monetary & tariff modeling' },

  // Languages & Tools
  { name: 'Python', category: 'Languages & Tools', note: 'Security automation, ML & quant modeling' },
  { name: 'Java', category: 'Languages & Tools', note: 'Object-oriented programming & algorithms' },
  { name: 'Bash Scripting', category: 'Languages & Tools', note: 'Linux automation & hardening scripts' },
  { name: 'Linux', category: 'Languages & Tools', note: 'Ubuntu, Debian & security operations' },
  { name: 'Windows', category: 'Languages & Tools', note: 'Enterprise administration & defense' },
  { name: 'Git / GitHub', category: 'Languages & Tools', note: 'Version control & GitHub Pages workflows' },
];
