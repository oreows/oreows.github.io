// Strictly Purdue University education & coursework data powering `/education/`.
// Flip `status: 'current'` to `'past'` when a semester concludes.

export type CoursePillar = 'Security' | 'Cloud' | 'AI' | 'Core';
export type CourseStatus = 'current' | 'past';

export interface CourseItem {
  code: string;
  title: string;
  pillar: CoursePillar;
  status: CourseStatus;
  semester: string;
  topics: string[];
}

export interface EducationOverview {
  institution: string;
  location: string;
  degree: string;
  majors: string;
  minors?: string;
  expectedGraduation: string;
  gpa?: string;
  honors?: string;
  focusSummary: string;
}

export const EDUCATION_OVERVIEW: EducationOverview = {
  institution: 'Purdue University',
  location: 'West Lafayette, IN',
  degree: 'Bachelor of Science',
  majors: 'Cybersecurity & Network Engineering (Double Major)',
  minors: 'Mathematical Economics',
  expectedGraduation: 'May 2030',
  focusSummary:
    'Pursuing a double major in Cybersecurity and Network Engineering at Purdue Polytechnic Institute, paired with a Mathematical Economics minor.',
};

export const COURSE_PILLARS: readonly ('All' | CoursePillar)[] = [
  'All',
  'Security',
  'Cloud',
  'AI',
  'Core',
] as const;

export const COURSES: CourseItem[] = [
  // Current Semester Classes (Fall 2026)
  {
    code: 'CNIT 18200',
    title: 'Systems Development & Organizational Security',
    pillar: 'Security',
    status: 'current',
    semester: 'Fall 2026',
    topics: ['Organizational Security', 'Systems Development', 'Risk & Governance'],
  },
  {
    code: 'CNIT 17600',
    title: 'Information Technology Architectures',
    pillar: 'Core',
    status: 'current',
    semester: 'Fall 2026',
    topics: ['Computer Organization', 'Operating Systems', 'Hardware Architecture'],
  },
  {
    code: 'CNIT 11000',
    title: 'AI Fundamentals',
    pillar: 'AI',
    status: 'current',
    semester: 'Fall 2026',
    topics: ['Artificial Intelligence', 'Applied AI Concepts', 'Foundations'],
  },
  {
    code: 'TECH 12000',
    title: 'Design Thinking in Technology',
    pillar: 'Core',
    status: 'current',
    semester: 'Fall 2026',
    topics: ['User-Centered Design', 'Prototyping', 'Engineering Problem Solving'],
  },
  {
    code: 'COM 11400',
    title: 'Fundamentals of Speech Communication',
    pillar: 'Core',
    status: 'current',
    semester: 'Fall 2026',
    topics: ['Technical Communication', 'Persuasive Speaking', 'Presentations'],
  },
  {
    code: 'EAPS 10500',
    title: 'The Planets',
    pillar: 'Core',
    status: 'current',
    semester: 'Fall 2026',
    topics: ['Planetary Science', 'Data & Scientific Reasoning'],
  },

  // Completed / Purdue-Equivalent Transfer Credit (Technical & Quantitative)
  {
    code: 'CS 17700',
    title: 'Programming with Multimedia Objects',
    pillar: 'Core',
    status: 'past',
    semester: 'Transfer Credit',
    topics: ['Python', 'Programming Fundamentals', 'Problem Solving'],
  },
  {
    code: 'STAT 30100',
    title: 'Elementary Statistical Methods',
    pillar: 'Core',
    status: 'past',
    semester: 'Transfer Credit',
    topics: ['Statistical Inference', 'Probability', 'Hypothesis Testing'],
  },
  {
    code: 'MA 16600',
    title: 'Analytic Geometry and Calculus II',
    pillar: 'Core',
    status: 'past',
    semester: 'Transfer Credit',
    topics: ['Integration', 'Series', 'Multivariable Foundations'],
  },
  {
    code: 'MA 16500',
    title: 'Analytic Geometry and Calculus I',
    pillar: 'Core',
    status: 'past',
    semester: 'Transfer Credit',
    topics: ['Limits', 'Derivatives', 'Optimization'],
  },
  {
    code: 'ECON 25100',
    title: 'Microeconomics',
    pillar: 'Core',
    status: 'past',
    semester: 'Transfer Credit',
    topics: ['Market Equilibrium', 'Incentives', 'Mathematical Economics Minor'],
  },
  {
    code: 'ECON 25200',
    title: 'Macroeconomics',
    pillar: 'Core',
    status: 'past',
    semester: 'Transfer Credit',
    topics: ['Macroeconomic Policy', 'Growth', 'Mathematical Economics Minor'],
  },
];
