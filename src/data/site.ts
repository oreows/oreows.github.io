// Central identity, contact, and external link constants for Gautam Arunkumar.
// Note: Photography Instagram is intentionally scoped for use ONLY inside `/misc/` Photography.

export const SITE = {
  name: 'Gautam Arunkumar',
  monogram: 'GA',
  email: 'garunku@purdue.edu',
  githubUrl: 'https://github.com/oreows',
  githubHandle: 'oreows',
  linkedinUrl: 'https://www.linkedin.com/in/gautam-arunkumar-4b828832b/',
  resumeUrl: '/resume.pdf',
  copyrightYear: 2026,
  tagline:
    'Purdue University student bridging Cybersecurity, Cloud Infrastructure, AI, and Economics.',
  location: 'West Lafayette, IN',
  university: 'Purdue University',
} as const;

// Strictly used inside the Photography section on /misc/ only.
export const PHOTOGRAPHY_SOCIAL = {
  instagramUrl: 'https://www.instagram.com/_ga.photography/',
  instagramHandle: '@_ga.photography',
} as const;
