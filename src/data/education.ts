// Strictly Purdue University education & coursework data powering `/education/`.
// Flip `status: 'current'` to `'past'` when a semester concludes.

export type CoursePillar = 'Security' | 'Cloud' | 'AI' | 'Economics' | 'Core';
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
  degree: 'Bachelor of Science (Placeholder — Update Degree Title)',
  majors: 'Cybersecurity / Computer Science & Economics (Placeholder — Update Major)',
  minors: 'Cloud Computing / Mathematics (Optional Placeholder)',
  expectedGraduation: 'May 2030 (Placeholder)',
  gpa: '— / 4.00 (Optional Slot)',
  honors: 'Dean’s List / Honors Slot (Optional)',
  focusSummary:
    'Combining systems-level security and cloud infrastructure engineering with applied machine learning and empirical economic analysis.',
};

export const COURSE_PILLARS: readonly ('All' | CoursePillar)[] = [
  'All',
  'Security',
  'Cloud',
  'AI',
  'Economics',
  'Core',
] as const;

export const COURSES: CourseItem[] = [
  // Current Semester Classes
  {
    code: 'CNIT 17600',
    title: 'Information Technology Architectures (Placeholder)',
    pillar: 'Core',
    status: 'current',
    semester: 'Fall 2026',
    topics: ['Computer Organization', 'Operating Systems', 'Memory', 'Instruction Sets'],
  },
  {
    code: 'CNIT 24200',
    title: 'System & Network Administration (Placeholder)',
    pillar: 'Security',
    status: 'current',
    semester: 'Fall 2026',
    topics: ['Active Directory', 'DNS', 'DHCP', 'Linux Administration', 'Group Policy'],
  },
  {
    code: 'ECON 25100',
    title: 'Microeconomics',
    pillar: 'Economics',
    status: 'current',
    semester: 'Fall 2026',
    topics: ['Consumer Choice', 'Market Equilibrium', 'Game Theory', 'Incentives'],
  },
  {
    code: 'CS 18000',
    title: 'Problem Solving & Object-Oriented Programming (Placeholder)',
    pillar: 'Core',
    status: 'current',
    semester: 'Fall 2026',
    topics: ['Java', 'Algorithms', 'Concurrency', 'Data Structures'],
  },

  // Past Purdue Classes (Demonstrating Search + Pillar Filter)
  {
    code: 'CNIT 27000',
    title: 'Cybersecurity Fundamentals I (Placeholder)',
    pillar: 'Security',
    status: 'past',
    semester: 'Prior Term',
    topics: ['Risk Management', 'CIA Triad', 'IAM', 'Network Defense', 'Cryptography'],
  },
  {
    code: 'CNIT 34400',
    title: 'Network Engineering Fundamentals (Placeholder)',
    pillar: 'Cloud',
    status: 'past',
    semester: 'Prior Term',
    topics: ['TCP/IP', 'VLANs', 'OSPF', 'Subnetting', 'Cloud VPC Routing'],
  },
  {
    code: 'CS 37300',
    title: 'Data Mining & Machine Learning (Placeholder)',
    pillar: 'AI',
    status: 'past',
    semester: 'Prior Term',
    topics: ['PyTorch', 'Supervised Learning', 'Clustering', 'Model Evaluation'],
  },
  {
    code: 'ECON 36000',
    title: 'Econometrics (Placeholder)',
    pillar: 'Economics',
    status: 'past',
    semester: 'Prior Term',
    topics: ['OLS', 'Panel Data', 'Instrumental Variables', 'R', 'Stata'],
  },
  {
    code: 'MA 26500',
    title: 'Linear Algebra',
    pillar: 'Core',
    status: 'past',
    semester: 'Prior Term',
    topics: ['Eigenvalues', 'Vector Spaces', 'Matrix Factorization', 'SVD'],
  },
  {
    code: 'STAT 35000',
    title: 'Introduction to Statistics',
    pillar: 'Economics',
    status: 'past',
    semester: 'Prior Term',
    topics: ['Hypothesis Testing', 'Inference', 'Regression', 'R'],
  },
];
