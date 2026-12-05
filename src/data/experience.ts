// Experience entries powering `/experience/` split center-line timeline.
// - `category: 'work'` renders on the LEFT side of the center line (desktop).
// - `category: 'club'` renders on the RIGHT side of the center line (desktop).
// - Sorted reverse-chronologically (ongoing `Present` roles first, then most recent startDate).

export type ExperienceCategory = 'work' | 'club';

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  dates: string;
  /** YYYY-MM used for deterministic reverse-chronological sorting */
  startDateSort: string;
  isOngoing?: boolean;
  location: string;
  category: ExperienceCategory;
  bullets: string[];
  skills: string[];
  relatedLink?: {
    label: string;
    href: string;
  };
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'purdue-cyber-lab-assistant',
    role: 'Undergraduate Security & Systems Assistant (Placeholder)',
    organization: 'Purdue University — Campus Systems / Lab',
    dates: 'Aug 2026 – Present',
    startDateSort: '2026-08',
    isOngoing: true,
    location: 'West Lafayette, IN',
    category: 'work',
    bullets: [
      'Maintain isolated Linux and Windows virtual lab environments supporting network defense and systems coursework.',
      'Automate VM baseline provisioning and configuration verification scripts in Python and PowerShell.',
      'Triage endpoint telemetry and assist students with Wireshark packet analysis and firewall debugging.',
    ],
    skills: ['Linux', 'Active Directory', 'Python', 'Wireshark', 'PowerShell'],
    relatedLink: {
      label: 'View AD Telemetry Case Study →',
      href: '/projects/security/tiered-active-directory-telemetry-lab/',
    },
  },
  {
    id: 'purdue-security-club',
    role: 'Active Member — Blue Team & CTF Track',
    organization: 'Purdue Cybersecurity Club / b01lers (Placeholder)',
    dates: 'Aug 2026 – Present',
    startDateSort: '2026-08',
    isOngoing: true,
    location: 'West Lafayette, IN',
    category: 'club',
    bullets: [
      'Compete in weekly defensive hardening workshops, packet forensics challenges, and Capture The Flag exercises.',
      'Collaborate with teammates on Windows/Linux incident response playbooks and rapid service recovery.',
    ],
    skills: ['CTF', 'Blue Team', 'Linux Hardening', 'Forensics'],
  },
  {
    id: 'purdue-cloud-ai-org',
    role: 'Cloud & AI Systems Contributor (Placeholder)',
    organization: 'Purdue Cloud & AI Engineering Group',
    dates: 'Sep 2026 – Present',
    startDateSort: '2026-09',
    isOngoing: true,
    location: 'West Lafayette, IN',
    category: 'club',
    bullets: [
      'Build reproducible Terraform + Docker sandboxes for student-led applied ML and RAG prototypes.',
      'Document IAM least-privilege patterns and cost-guardrail practices for shared cloud accounts.',
    ],
    skills: ['AWS', 'Terraform', 'Docker', 'PyTorch'],
    relatedLink: {
      label: 'View Terraform VPC Case Study →',
      href: '/projects/cloud/terraform-zero-trust-vpc/',
    },
  },
  {
    id: 'cloud-security-intern-placeholder',
    role: 'Cloud & Security Operations Intern (Placeholder)',
    organization: 'Summer Technical Internship',
    dates: 'May 2026 – Aug 2026',
    startDateSort: '2026-05',
    isOngoing: false,
    location: 'Hybrid / Remote',
    category: 'work',
    bullets: [
      'Audited IAM policies, S3 bucket permissions, and VPC security groups across staging cloud accounts.',
      'Authored Python utilities to parse CloudTrail logs and flag anomalous privilege-escalation API calls.',
      'Partnered with infrastructure engineers to codify repeatable Terraform modules for test environments.',
    ],
    skills: ['AWS', 'IAM', 'Terraform', 'Python', 'CloudTrail'],
  },
  {
    id: 'cyberpatriot-captain',
    role: 'Team Captain & Windows / Cisco Lead',
    organization: 'AFA CyberPatriot — Platinum Division',
    dates: 'Aug 2022 – Jun 2026',
    startDateSort: '2022-08',
    isOngoing: false,
    location: 'National Competition',
    category: 'club',
    bullets: [
      'Led Platinum-tier national cyber defense competition rounds across Windows Server, Active Directory, Ubuntu, and Cisco Packet Tracer.',
      'Built standardized hardening checklists covering GPO enforcement, firewalling, service auditing, and forensic questions.',
      'Mentored newer teammates on TCP/IP subnetting, ACL syntax, and rapid vulnerability triage under strict 6-hour timers.',
    ],
    skills: ['Active Directory', 'Cisco IOS', 'Ubuntu', 'Windows Server', 'Hardening'],
    relatedLink: {
      label: 'View Award Details →',
      href: '/awards/',
    },
  },
];

// Helper returning experience items sorted reverse-chronologically (ongoing first, then newest startDateSort).
export function getSortedExperience(): ExperienceItem[] {
  return [...EXPERIENCE].sort((a, b) => {
    if (Boolean(a.isOngoing) !== Boolean(b.isOngoing)) {
      return a.isOngoing ? -1 : 1;
    }
    return b.startDateSort.localeCompare(a.startDateSort);
  });
}
