// Awards & honors data powering `/awards/` ("Hall of Fame") and home credentials snapshot.

export interface AwardItem {
  id: string;
  title: string;
  organization: string;
  timeframe: string;
  tier: string;
  featured?: boolean;
  isPlaceholder?: boolean;
  description: string;
  highlights: string[];
}

export const AWARDS: AwardItem[] = [
  {
    id: 'afa-cyberpatriot-platinum',
    title: 'AFA CyberPatriot Platinum Competitor',
    organization: 'Air & Space Forces Association (AFA)',
    timeframe: 'Aug 2022 – Jun 2026',
    tier: 'Platinum Division · National',
    featured: true,
    description:
      'Competed at the highest national division of the AFA CyberPatriot National Youth Cyber Defense Competition across multi-hour live defense and networking rounds.',
    highlights: [
      'Active Directory & Windows Server hardening',
      'Ubuntu / Debian Linux remediation & service auditing',
      'Cisco Packet Tracer routing, VLANs, and ACL defense',
    ],
  },
  {
    id: 'purdue-ctf-placeholder',
    title: 'Collegiate CTF Placement (Placeholder)',
    organization: 'National / Collegiate Cyber Defense or CTF Event',
    timeframe: '2026 – 2027',
    tier: 'Team Competition',
    isPlaceholder: true,
    description:
      'Slot reserved for upcoming Purdue collegiate cybersecurity, blue-team defense, or CTF tournament placements.',
    highlights: ['Network Forensics', 'Active Directory Defense', 'Incident Triage'],
  },
  {
    id: 'cloud-hackathon-placeholder',
    title: 'Cloud & AI Hackathon Recognition (Placeholder)',
    organization: 'University / Industry Hackathon',
    timeframe: '2026 – 2027',
    tier: 'Technical Track',
    isPlaceholder: true,
    description:
      'Slot reserved for cloud architecture, AI engineering, or security-tooling hackathon finalist/winner recognition.',
    highlights: ['Rapid Prototyping', 'Cloud IaC', 'Applied AI'],
  },
  {
    id: 'academic-honors-placeholder',
    title: 'Purdue Academic Honors / Scholarship (Placeholder)',
    organization: 'Purdue University',
    timeframe: '2026 – Present',
    tier: 'Academic Honor',
    isPlaceholder: true,
    description:
      'Slot reserved for semester Dean’s List, Honors distinction, or departmental research/merit scholarship.',
    highlights: ['Purdue University', 'Academic Excellence'],
  },
];
