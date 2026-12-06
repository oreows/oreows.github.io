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
  link?: {
    label: string;
    href: string;
  };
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
    id: 'la-ctf-ucla-first-place',
    title: '1st Place — LA CTF at UCLA',
    organization: 'ACM Cyber at UCLA',
    timeframe: 'Mar 2025',
    tier: '1st Place · Team Captain',
    description:
      'Led Cybersecurity Club team to a 1st-place finish at UCLA’s annual LA CTF competition across offensive, defensive, and analytical challenge tracks.',
    highlights: [
      'Binary exploitation & reverse engineering',
      'Web security & cryptography',
      'OSINT & digital forensics',
    ],
    link: {
      label: 'Read UCLA Samueli Article →',
      href: 'https://samueli.ucla.edu/ucla-hosts-hybrid-cybersecurity-competition-la-ctf/',
    },
  },
  {
    id: 'fbla-slc-mis-first-place',
    title: '1st Place — Management Information Systems',
    organization: 'FBLA State Leadership Conference (SLC)',
    timeframe: 'Apr 2026',
    tier: '1st Place · State',
    description:
      'Delivered a 1st-place impromptu 20-minute team systems architecture presentation solving a real-world enterprise case study under time pressure.',
    highlights: [
      'Software Development Life Cycle (SDLC) & OOP',
      'Database design & architecture',
      'Enterprise networking strategy',
    ],
  },
  {
    id: 'fbla-slc-cybersecurity-top-10',
    title: '3× Top-10 Finisher — Cybersecurity',
    organization: 'FBLA State Leadership Conference (SLC)',
    timeframe: '2024 – 2026',
    tier: '6th (2025) · 9th (2024) · 10th (2026)',
    description:
      'Earned three consecutive Top-10 state finishes in competitive cybersecurity, testing network defense, threat mitigation, and security fundamentals.',
    highlights: [
      '6th Place — Apr 2025',
      '9th Place — Apr 2024',
      '10th Place — Apr 2026',
    ],
  },
  {
    id: 'fbla-sslc-computer-problem-solving',
    title: '7th Place — Computer Problem Solving',
    organization: 'FBLA SSLC',
    timeframe: 'Dec 2025',
    tier: 'Top 10 · Regional',
    description:
      'Placed 7th in Computer Problem Solving, covering operating systems, hardware troubleshooting, networking, and algorithmic problem solving.',
    highlights: [
      'Operating systems & hardware diagnostics',
      'Networking fundamentals',
      'Algorithms & systems troubleshooting',
    ],
  },
];
