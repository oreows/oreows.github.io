// Certifications data powering `/certs/` and the home credentials snapshot.
// Flip `status: 'in-progress'` to `'earned'` and add `verifyUrl` once obtained.

export type CertStatus = 'earned' | 'in-progress';

export interface CertItem {
  id: string;
  name: string;
  issuer: string;
  status: CertStatus;
  dateLabel: string;
  domain: 'AI' | 'Security' | 'Cloud' | 'Networking';
  summary: string;
  /** External verification URL shown when status === 'earned'. */
  verifyUrl?: string;
  featuredOnHome?: boolean;
}

export const CERTS: CertItem[] = [
  // Earned Credentials
  {
    id: 'google-ai-pro',
    name: 'Google AI Professional Certificate',
    issuer: 'Google',
    status: 'earned',
    dateLabel: 'Sep 2026',
    domain: 'AI',
    summary:
      'Applied generative AI workflows, prompt engineering, model evaluation, and responsible deployment practices.',
    verifyUrl:
      'https://www.coursera.org/account/accomplishments/professional-cert/certificate/1OQ9TJTGOK4J',
    featuredOnHome: true,
  },
  {
    id: 'google-cybersecurity-pro',
    name: 'Google Cybersecurity Professional Certificate',
    issuer: 'Google',
    status: 'earned',
    dateLabel: 'Jan 2025',
    domain: 'Security',
    summary:
      'Network security, Linux & SQL security operations, SIEM alert triage, incident response, and Python automation.',
    verifyUrl:
      'https://www.coursera.org/account/accomplishments/specialization/SGE8D2GK56CF',
    featuredOnHome: true,
  },

  // In Progress / Expected
  {
    id: 'az-900',
    name: 'Microsoft Azure Fundamentals (AZ-900)',
    issuer: 'Microsoft',
    status: 'in-progress',
    dateLabel: 'Expected Dec 2026',
    domain: 'Cloud',
    summary:
      'Core cloud concepts, Azure compute/networking/storage architecture, Entra ID governance, and cost management.',
    featuredOnHome: true,
  },
  {
    id: 'comptia-security-plus',
    name: 'CompTIA Security+',
    issuer: 'CompTIA',
    status: 'in-progress',
    dateLabel: 'Expected Dec 2026',
    domain: 'Security',
    summary:
      'Threats and vulnerabilities, security architecture, zero-trust operations, cryptography, and GRC alignment.',
    featuredOnHome: true,
  },
  {
    id: 'comptia-network-plus',
    name: 'CompTIA Network+',
    issuer: 'CompTIA',
    status: 'in-progress',
    dateLabel: 'Expected Dec 2026',
    domain: 'Networking',
    summary:
      'OSI routing & switching, IPv4/IPv6 addressing, wireless protocols, network troubleshooting, and perimeter security.',
  },
];
