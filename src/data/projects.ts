// Structured project entries powering `/projects/` and its 4 track pages.

export type ProjectTrack = 'security' | 'cloud' | 'ai' | 'economics';

export type SecuritySubcategory =
  | 'Networking'
  | 'Active Directory'
  | 'Defense / SIEM'
  | 'Offensive';

export interface ProjectItem {
  id: string;
  title: string;
  track: ProjectTrack;
  featured?: boolean;
  securityCategory?: SecuritySubcategory;
  problem: string;
  setup: string;
  outcome: string;
  techStack: string[];
  diagramImage?: string;
  diagramAlt?: string;
  diagramLabel?: string;
  githubUrl?: string;
  demoUrl?: string;
  caseStudySlug?: string;
  date: string;
}

export interface TrackMeta {
  slug: ProjectTrack;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  previewTopics: string[];
}

export const TRACKS: Record<ProjectTrack, TrackMeta> = {
  security: {
    slug: 'security',
    title: 'Security & Networking',
    shortTitle: 'Security & Networking',
    subtitle: 'System Hardening & Defense',
    description:
      'OS hardening automation, Active Directory security, packet inspection, and competition defense.',
    previewTopics: ['Linux Hardening', 'Active Directory', 'IAM / PAM', 'Wireshark'],
  },
  cloud: {
    slug: 'cloud',
    title: 'Cloud & Infrastructure',
    shortTitle: 'Cloud',
    subtitle: 'Serverless & Containers',
    description:
      'Containerized deployments on AWS and Azure using Docker, FastAPI, and serverless pipelines.',
    previewTopics: ['AWS Lambda', 'AWS ECR', 'Docker', 'Azure'],
  },
  ai: {
    slug: 'ai',
    title: 'AI & Machine Learning',
    shortTitle: 'AI',
    subtitle: 'Applied Models',
    description:
      'Intrusion anomaly classifiers, telemetry regression, and quantitative modeling in Python.',
    previewTopics: ['Scikit-Learn', 'Python', 'Pandas', 'NumPy'],
  },
  economics: {
    slug: 'economics',
    title: 'Economics & Quantitative Policy',
    shortTitle: 'Economics',
    subtitle: 'Valuation & Trade Models',
    description:
      'Equity valuation backtests and empirical studies on monetary policy, trade, and market intervention.',
    previewTopics: ['Econometrics', 'Statistical Analysis', 'Python', 'SQL'],
  },
};

export const PROJECTS: ProjectItem[] = [
  // SECURITY & NETWORKING
  {
    id: 'cyberpatriot-hardening-automation',
    title: 'CyberPatriot Image Hardening Automation',
    track: 'security',
    featured: true,
    securityCategory: 'Defense / SIEM',
    problem:
      'Manual OS hardening during live CyberPatriot rounds took around 60 minutes per machine and made it easy to miss baseline checks under competition time pressure.',
    setup:
      'I led our team in building a cross-platform hardening framework from five years of checklists, writing Python and Bash scripts for Linux baselines and validating each fix inside local VMware sandboxes.',
    outcome:
      'Cut live hardening time by 83% (from 60 minutes down to 10 minutes) while consistently enforcing IAM protocols, PAM password rules, and firewall baselines.',
    techStack: ['Linux', 'Python', 'Bash', 'IAM', 'PAM', 'Firewalls', 'VMware'],
    githubUrl: 'https://github.com/oreows',
    date: 'Aug 2025 – Oct 2025',
  },

  // CLOUD & INFRASTRUCTURE
  {
    id: 'cloud-native-ml-ids',
    title: 'Cloud-Native ML Intrusion Detection System',
    track: 'cloud',
    featured: true,
    problem:
      'Wanted a way to classify DDoS and anomalous network flows through a live API without keeping dedicated servers running around the clock.',
    setup:
      'Built a serverless FastAPI service with Mangum on AWS Lambda running a Scikit-Learn model trained on 80+ CIC-IDS2017 traffic features. Packaged the app with Docker (disabling BuildKit OCI provenance for ECR Schema 2 compatibility) and tested throughput with a custom Python traffic simulator.',
    outcome:
      'Reached over 95% classification accuracy on test captures with verified cloud API round-trip latency under 120ms.',
    techStack: ['AWS Lambda', 'AWS ECR', 'Docker', 'FastAPI', 'Scikit-Learn', 'Python', 'Pandas', 'NumPy'],
    githubUrl: 'https://github.com/oreows',
    date: 'Jun 2025 – Dec 2025',
  },

  // AI & MACHINE LEARNING
  {
    id: 'f1-2024-monza-strategy-optimization',
    title: '2024 Italian Grand Prix Pit Strategy Optimization',
    track: 'ai',
    featured: true,
    problem:
      'In Formula 1, picking a pit lap balances tire degradation and fuel burn against roughly 25 seconds lost in the pit lane. At the 2024 Italian Grand Prix, that call decided Charles Leclerc’s 1-stop upset over McLaren.',
    setup:
      'Estimated fuel-burn pace gains via linear regression on Lando Norris’s back-to-back hard stints, fitted 4th-degree polynomial degradation curves to Leclerc’s practice medium runs, scaled them to hard tires using Pirelli durability ratios, and minimized total 53-lap race time with integral calculus.',
    outcome:
      'Both Medium-to-Hard and Hard-to-Medium models converged on Lap 15 as the optimal pit stop, matching the exact lap Leclerc pitted during the race.',
    techStack: ['Regression Modeling', 'Calculus Optimization', 'Statistical Analysis', 'F1 Telemetry'],
    diagramLabel: 'Polynomial Tire Degradation + Fuel Burn -> Integral Minimization (Lap 15)',
    caseStudySlug: 'f1-2024-monza-strategy-optimization',
    date: '2024',
  },

  // ECONOMICS & QUANTITATIVE POLICY
  {
    id: 'nclh-citadel-stock-pitch',
    title: 'NCLH Long Equity Pitch & Monte Carlo Valuation Model (Citadel Competition)',
    track: 'economics',
    featured: true,
    problem:
      'Norwegian Cruise Line Holdings (NYSE: NCLH) traded at 8.7x 2026E EV/EBITDA ($15.14/share, 20.7% short interest) because the market priced peak leverage and temporary core-brand stumbles as permanent decline.',
    setup:
      'Built a 5-year (2026E–2030E) three-scenario operating, peer comps, and covenant liquidity model (25/30/45 Bear/Base/Bull weights) against RCL and CCL, then checked the $0 equity floor with a 100,000-path Monte Carlo simulation and option-implied GBM model.',
    outcome:
      'Arrived at a probability-weighted 12-month target of $18.94 (+25.1% upside), closely matched by the $19.47 Monte Carlo mean and breaking even at roughly 15% bull probability.',
    techStack: ['Financial Modeling', 'EV/EBITDA Comps', 'Monte Carlo', 'GBM', 'Excel', 'Python'],
    diagramLabel: '3-Scenario Valuation ($18.94 Target) + 100k-Run Monte Carlo / GBM Backtest',
    githubUrl: 'https://github.com/tandonlurk/ArkhamKnights',
    caseStudySlug: 'nclh-citadel-stock-pitch',
    date: 'Oct 2026',
  },
  {
    id: 'us-auto-tariffs-trade-policy',
    title: 'U.S. 25% Auto Tariffs & North American Trade Interdependence',
    track: 'economics',
    problem:
      'A widening trade deficit and reliance on imported vehicles and parts led to a 25% U.S. tariff aimed at boosting domestic auto manufacturing, raising difficult trade-offs across integrated North American supply chains.',
    setup:
      'Modeled the U.S. auto market under free trade versus a 25% import tariff by shifting world supply (S_World to S_World + Tariff) to measure domestic output expansion, demand contraction, tariff revenue, and deadweight loss.',
    outcome:
      'Weighed short-term gains for domestic producers against consumer price increases, retaliatory tariff exposure, and supply-chain friction.',
    techStack: ['International Trade', 'Tariff Modeling', 'Deadweight Loss', 'Policy Analysis'],
    diagramLabel: 'U.S. Auto Trade Equilibrium: Free Trade vs. 25% Tariff',
    demoUrl: '/docs/economics-ia-portfolio.pdf',
    date: 'Apr 2025',
  },
  {
    id: 'rbi-monetary-policy-rate-cut',
    title: 'Reserve Bank of India Repo Rate Cut & Neutral Policy Stance',
    track: 'economics',
    problem:
      'Slowing GDP growth (6.4% forecast) and cooling retail inflation pushed the Reserve Bank of India to balance demand stimulus against inflation risk and rupee weakness.',
    setup:
      'Evaluated the RBI’s 25 bps repo rate cut to 6.25% using a limited-reserves Money Market model alongside an AS-AD framework showing aggregate demand expansion.',
    outcome:
      'Showed how combining a modest rate cut with a neutral policy stance helps close a recessionary gap without locking the central bank into rapid easing.',
    techStack: ['Macroeconomics', 'Monetary Policy', 'Money Market', 'AS-AD Model'],
    demoUrl: '/docs/economics-ia-portfolio.pdf',
    date: 'Mar 2025',
  },
  {
    id: 'uk-early-years-subsidy-intervention',
    title: 'UK £126M Early Years Funding & Positive Externality Intervention',
    track: 'economics',
    problem:
      'Early childhood support generates long-term social benefits in health and productivity, yet private markets under-provide it because individual spending decisions ignore external gains.',
    setup:
      'Modeled early years services as a merit good with positive consumption externalities (MSB > MPB) and analyzed the UK’s £126M allocation as a producer subsidy shifting supply toward social optimum.',
    outcome:
      'Compared long-term welfare improvements against taxpayer opportunity costs, measurement difficulty, and provider reliance on public funding.',
    techStack: ['Microeconomics', 'Market Failure', 'Externalities', 'Public Policy'],
    demoUrl: '/docs/economics-ia-portfolio.pdf',
    date: 'Feb 2025',
  },
];
