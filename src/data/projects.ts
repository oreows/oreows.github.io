// Structured project entries powering `/projects/` and its 4 track pages.
// Any project with `caseStudySlug` automatically gets a Boilermaker Gold "Read Case Study →" CTA
// linking to `/projects/<track>/<caseStudySlug>/`.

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
  /** Featured items appear in the Flagship Showcase on `/projects/` (1 per track). */
  featured?: boolean;
  /** Used for filter pills on `/projects/security/`. */
  securityCategory?: SecuritySubcategory;
  problem: string;
  setup: string;
  outcome: string;
  techStack: string[];
  /** Optional diagram/image path in `public/images/...` */
  diagramImage?: string;
  diagramAlt?: string;
  diagramLabel?: string;
  githubUrl?: string;
  demoUrl?: string;
  /** Slug matching a Markdown file in `src/content/projects/` (without `.md`). */
  caseStudySlug?: string;
  date: string;
}

export interface TrackMeta {
  slug: ProjectTrack;
  title: string;
  shortTitle: string;
  eyebrow: string;
  description: string;
  previewTopics: string[];
}

export const TRACKS: Record<ProjectTrack, TrackMeta> = {
  security: {
    slug: 'security',
    title: 'Security & Networking',
    shortTitle: 'Security & Networking',
    eyebrow: 'Track 01 / Defensive & Offensive Systems',
    description:
      'OS hardening automation, Active Directory security, packet telemetry, and defensive systems engineering.',
    previewTopics: ['Linux Hardening', 'Active Directory', 'IAM / PAM', 'Wireshark'],
  },
  cloud: {
    slug: 'cloud',
    title: 'Cloud & Infrastructure',
    shortTitle: 'Cloud',
    eyebrow: 'Track 02 / Serverless & Automated Infrastructure',
    description:
      'Containerized, cloud-native deployments built on AWS and Azure with Docker, FastAPI, and automated pipelines.',
    previewTopics: ['AWS Lambda', 'AWS ECR', 'Docker', 'Azure'],
  },
  ai: {
    slug: 'ai',
    title: 'AI & Machine Learning',
    shortTitle: 'AI',
    eyebrow: 'Track 03 / Applied Intelligence',
    description:
      'Applied machine learning pipelines, statistical anomaly detection, and evaluation-driven ML systems in Python.',
    previewTopics: ['Scikit-Learn', 'Python', 'Pandas', 'NumPy'],
  },
  economics: {
    slug: 'economics',
    title: 'Economics & Quantitative Policy',
    shortTitle: 'Economics',
    eyebrow: 'Track 04 / Empirical Analysis',
    description:
      'Quantitative studies and empirical models connecting mathematical economics, incentives, and technology markets.',
    previewTopics: ['Econometrics', 'Statistical Analysis', 'Python', 'SQL'],
  },
};

export const PROJECTS: ProjectItem[] = [
  // =========================================================================
  // TRACK 1: SECURITY & NETWORKING
  // =========================================================================
  {
    id: 'cyberpatriot-hardening-automation',
    title: 'CyberPatriot Image Hardening Automation',
    track: 'security',
    featured: true,
    securityCategory: 'Defense / SIEM',
    problem:
      'Manual OS hardening during live CyberPatriot competition rounds took ~60 minutes and risked missed security baselines under strict time limits.',
    setup:
      'Led a cross-platform team to build a multi-OS (Linux & Windows) security automation framework synthesized from 5 years of threat intel and checklists, managing Python/Bash Linux scripts and QA-testing inside custom VMs.',
    outcome:
      'Cut live system hardening time by 83% (60 mins → 10 mins) with automated enforcement of IAM protocols, PAM password policies, and strict firewall rules.',
    techStack: ['Linux', 'Python', 'Bash', 'IAM', 'PAM', 'Firewalls', 'VMware'],
    githubUrl: 'https://github.com/oreows', // Swap for direct repo URL if public
    date: 'Aug 2025 – Oct 2025',
  },

  // =========================================================================
  // TRACK 2: CLOUD & INFRASTRUCTURE
  // =========================================================================
  {
    id: 'cloud-native-ml-ids',
    title: 'Cloud-Native ML Intrusion Detection System',
    track: 'cloud',
    featured: true,
    problem:
      'Needed real-time network anomaly detection capable of classifying DDoS and intrusion traffic without provisioning or managing dedicated always-on servers.',
    setup:
      'Architected a serverless IDS using FastAPI, Mangum, and AWS Lambda running a Scikit-Learn pipeline trained on CIC-IDS2017 (80+ features). Containerized with Docker (disabling BuildKit OCI provenance for Docker v2 Schema 2 compatibility on AWS ECR) and built a Python statistical traffic simulator for QA.',
    outcome:
      'Achieved 95%+ classification accuracy with a verified round-trip cloud API latency of <120ms under synthetic DDoS streams.',
    techStack: ['AWS Lambda', 'AWS ECR', 'Docker', 'FastAPI', 'Scikit-Learn', 'Python', 'Pandas', 'NumPy'],
    githubUrl: 'https://github.com/oreows', // Swap for direct repo URL if public
    date: 'Jun 2025 – Dec 2025',
  },

  // =========================================================================
  // TRACK 3: AI & MACHINE LEARNING
  // Add AI/ML projects here as you build them (or move `cloud-native-ml-ids` to track: 'ai').
  // =========================================================================
  {
    id: 'f1-2024-monza-strategy-optimization',
    title: '2024 Italian Grand Prix Pit Strategy Optimization',
    track: 'ai',
    featured: true,
    problem:
      'Formula 1 race strategy requires balancing tire degradation against fuel-load weight reduction and ~25-second pit-lane losses—a trade-off that decided Charles Leclerc’s upset 1-stop victory at Monza over McLaren’s 2-stop strategy.',
    setup:
      'Modeled fuel-burn pace gains via linear regression on Lando Norris’s back-to-back hard stints, fitted 4th-degree polynomial degradation curves to Leclerc’s FP1/FP2 medium runs, transformed them for hard compounds using Pirelli durability ratios, and minimized total 53-lap race time via integral calculus.',
    outcome:
      'Both Medium→Hard and Hard→Medium optimizations converged on Lap 15 as the optimal pit window—matching the exact lap Leclerc pitted in real life to win the 2024 Italian Grand Prix.',
    techStack: ['Regression Modeling', 'Calculus Optimization', 'Statistical Analysis', 'F1 Telemetry'],
    diagramLabel: 'Model: Polynomial Tire Degradation + Fuel Burn → Integral Minimization (p ≈ Lap 15)',
    caseStudySlug: 'f1-2024-monza-strategy-optimization',
    date: '2024',
  },
  // =========================================================================
  // TRACK 4: ECONOMICS & QUANTITATIVE POLICY
  // Add quantitative economics projects here as you build them.
  // =========================================================================
  {
    id: 'nclh-citadel-stock-pitch',
    title: 'NCLH Long Equity Pitch & Monte Carlo Valuation Model (Citadel Competition)',
    track: 'economics',
    featured: true,
    problem:
      'Norwegian Cruise Line Holdings (NYSE: NCLH) traded at a distressed 8.7x 2026E EV/EBITDA ($15.14/share, 20.7% short interest) as the market conflated peak 5.3x–6.0x leverage and transient core-brand execution errors with permanent structural impairment.',
    setup:
      'Built a 5-year (2026E–2030E) three-scenario operating, comps, and liquidity-covenant model (25/30/45 Bear/Base/Bull weighting) benchmarked against RCL and CCL, then stress-tested the $0 bear-case floor via a 100,000-path Monte Carlo simulation and option-implied GBM model.',
    outcome:
      'Established a probability-weighted 12-month price target of $18.94 (+25.1% upside), corroborated within $0.53 by the Monte Carlo expected value ($19.47) and showing breakeven at just ~15% bull probability.',
    techStack: ['Financial Modeling', 'EV/EBITDA Comps', 'Monte Carlo', 'GBM', 'Excel', 'Python'],
    diagramLabel: 'Model: 3-Scenario Valuation ($18.94 Target) + 100k-Run Monte Carlo / GBM Backtest',
    githubUrl: 'https://github.com/tandonlurk/ArkhamKnights',
    caseStudySlug: 'nclh-citadel-stock-pitch',
    date: 'Oct 2026',
  },
  {
    id: 'us-auto-tariffs-trade-policy',
    title: 'U.S. 25% Auto Tariffs & North American Trade Interdependence',
    track: 'economics',
    problem:
      'A widening trade deficit and heavy reliance on imported vehicles and parts prompted a 25% U.S. tariff aimed at reviving domestic auto manufacturing—creating complex trade-offs across integrated North American supply chains.',
    setup:
      'Modeled the U.S. automotive market under free trade versus a 25% import tariff (world supply shift from S_World to S_World + Tariff), mapping domestic output expansion (Q1 → Q2), demand contraction (Q4 → Q3), tariff revenue, and deadweight loss.',
    outcome:
      'Evaluated short-term domestic producer protection against long-term risks of retaliatory tariffs, cost-push inflation for consumers, supply-chain disruption, and inefficient resource allocation.',
    techStack: ['International Trade', 'Tariff Modeling', 'Deadweight Loss', 'Policy Analysis'],
    diagramLabel: 'Model: U.S. Auto Trade Equilibrium — Free Trade vs. 25% Tariff',
    demoUrl: '/docs/economics-ia-portfolio.pdf',
    date: 'Apr 2025',
  },
  {
    id: 'rbi-monetary-policy-rate-cut',
    title: 'Reserve Bank of India Repo Rate Cut & Neutral Policy Stance',
    track: 'economics',
    problem:
      'Slowing GDP growth (6.4% forecast) alongside easing retail inflation forced the Reserve Bank of India (RBI) to balance stimulating aggregate demand against re-igniting inflation and weakening the rupee.',
    setup:
      'Analyzed the RBI’s 25 bps repo rate cut to 6.25% using a limited-reserves Money Market model (MS0 → MS1, lowering nominal rates i0 → i1) paired with an AS-AD framework illustrating rightward aggregate demand expansion.',
    outcome:
      'Demonstrated how pairing a measured rate cut with a "neutral" forward stance helps close a recessionary gap while preserving central bank credibility and policy flexibility against global volatility.',
    techStack: ['Macroeconomics', 'Monetary Policy', 'Money Market', 'AS-AD Model'],
    demoUrl: '/docs/economics-ia-portfolio.pdf',
    date: 'Mar 2025',
  },
  {
    id: 'uk-early-years-subsidy-intervention',
    title: 'UK £126M Early Years Funding & Positive Externality Intervention',
    track: 'economics',
    problem:
      'Early childhood support services generate major long-term societal gains (health, productivity, lower crime) but are under-consumed in a free market because private decisions ignore external social benefits.',
    setup:
      'Modeled early years support as a merit good with positive consumption externalities (MSB > MPB) and analyzed the UK’s £126M allocation as a producer subsidy shifting supply (S = MSC → S_Subsidy) toward the socially optimal output.',
    outcome:
      'Weighed potential long-term welfare gains against taxpayer opportunity costs (infrastructure, healthcare), measurement difficulty, and the risk of long-term provider dependence on government subsidies.',
    techStack: ['Microeconomics', 'Market Failure', 'Externalities', 'Public Policy'],
    demoUrl: '/docs/economics-ia-portfolio.pdf',
    date: 'Feb 2025',
  },

];
