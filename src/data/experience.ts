// Experience entries powering `/experience/` split center-line timeline.
// - `category: 'work'` renders on the LEFT side of the center line (desktop).
// - `category: 'club'` renders on the RIGHT side of the center line (desktop).
// - Sorted reverse-chronologically (ongoing `Present` roles first, then most recent startDateSort).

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
    id: 'avid-bioservices-soc-intern',
    role: 'SOC Analyst Intern',
    organization: 'Avid Bioservices',
    dates: 'Jun 2025 – Aug 2025',
    startDateSort: '2025-06',
    isOngoing: false,
    location: 'Tustin, CA', // Update to exact city/state or 'Hybrid' if preferred
    category: 'work',
    bullets: [
      'Triaged ~50 security alerts/week across hundreds of endpoints by investigating CrowdStrike detections, Darktrace model breaches, and Azure AD identity events.',
      'Maintained uptime for manufacturing and corporate systems by resolving endpoint, identity, and network incidents and escalating high-severity alerts.',
      'Absorbed alert volume and dismissed false positives across the SOC, freeing senior staff for critical IT infrastructure tasks including server backups and system maintenance.',
    ],
    skills: ['CrowdStrike', 'Darktrace', 'Azure AD', 'SOC', 'Incident Response'],
  },
  {
    id: 'cyberpatriot-platinum',
    role: 'Platinum Competitor',
    organization: 'AFA CyberPatriot',
    dates: 'Aug 2022 – Jun 2026',
    startDateSort: '2022-08',
    isOngoing: false,
    location: 'National Competition',
    category: 'club',
    bullets: [
      'Competed in the Platinum Division of the national youth cyber defense competition across multi-hour live defense and networking rounds.',
      'Hardened Windows Server, Active Directory, and Ubuntu/Debian Linux environments while defending Cisco Packet Tracer topologies.',
    ],
    skills: ['Active Directory', 'Linux Hardening', 'Windows Server', 'Cisco', 'IAM'],
    relatedLink: {
      label: 'View Award Details →',
      href: '/awards/',
    },
  },
  {
    id: 'fbla-competitor',
    role: 'Competitor',
    organization: 'FBLA (Future Business Leaders of America)',
    dates: 'Aug 2022 – Jun 2026',
    startDateSort: '2022-08',
    isOngoing: false,
    location: 'State & Regional Competition',
    category: 'club',
    bullets: [
      'Earned 1st Place at SLC in Management Information Systems (Apr 2026) with an impromptu 20-minute team systems architecture presentation covering SDLC, OOP, databases, and networking.',
      'Achieved three consecutive Top-10 state finishes in Cybersecurity (6th Apr 2025, 9th Apr 2024, 10th Apr 2026) and 7th Place at SSLC in Computer Problem Solving (Dec 2025).',
    ],
    skills: ['MIS', 'Cybersecurity', 'Algorithms', 'Networking'],
    relatedLink: {
      label: 'View Award Details →',
      href: '/awards/',
    },
  },
  {
    id: 'freelance-photography',
    role: 'Freelance Photographer & Content Creator',
    organization: 'Independent',
    dates: 'Aug 2022 – Jun 2025',
    startDateSort: '2022-08',
    isOngoing: false,
    location: 'Freelance',
    category: 'work',
    bullets: [
      'Built an online community of ~20,000 followers generating 8M+ views and 700K+ likes through weekly posting and creator/automotive collaborations.',
      'Used platform analytics (views, saves, shares, retention) to optimize editing styles, content formats, and grid curation.',
      'Converted audience growth into 10–20 paid shoots and repeat clients, managing RAW photo/reel production, scheduling, and deliverables.',
    ],
    skills: ['Photography', 'Content Strategy', 'Analytics', 'Client Management'],
    relatedLink: {
      label: 'View Photography Gallery →',
      href: '/misc/',
    },
  },
  {
    id: 'cybersecurity-club-captain',
    role: 'Team Captain',
    organization: 'Cybersecurity Club',
    dates: 'Aug 2021 – Jun 2026',
    startDateSort: '2021-08',
    isOngoing: false,
    location: 'Club Leadership',
    category: 'club',
    bullets: [
      'Led team to 1st place at LA CTF at UCLA (ACM Cyber, Mar 2025) across exploitation, cryptography, web, reverse engineering, OSINT, and digital forensics.',
      'Mentored peers in Linux fundamentals, network security, and CTF methodology through structured prep sessions, walkthroughs, and post-event reviews.',
    ],
    skills: ['CTF', 'Linux', 'Network Security', 'Leadership', 'Mentoring'],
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