// Research papers, technical notes, and whitepapers powering `/research/`.

export interface ResearchItem {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  year: string;
  status: string;
  abstract: string;
  tags: string[];
  pdfUrl?: string;
  codeUrl?: string;
  bibtex: string;
}

export const RESEARCH: ResearchItem[] = [
  {
    id: 'bayesian-vs-kmeans-ids-anomaly-detection',
    title:
      'Comparative Effectiveness of Bayesian Networks and k-means Clustering for Anomaly Detection in High-Dimensional Cybersecurity Data',
    authors: ['Gautam Arunkumar'],
    venue: 'IB Computer Science Extended Essay',
    year: '2025',
    status: 'Completed Paper',
    abstract:
      'Intrusion Detection Systems (IDS) increasingly rely on machine learning to identify malicious network traffic beyond static rule-based signatures. This study empirically compares probabilistic Bayesian Networks (implemented via Gaussian Naive Bayes) against deterministic k-means clustering across 30 independent cross-dataset generalization trials on the high-dimensional CIC-IDS2017 dataset. Evaluating stratified 70/30 splits and average confusion matrices across 8 traffic captures, Bayesian Networks outperformed k-means clustering with an 85.31% mean accuracy (15,337 avg. false positives) compared to 76.10% for k-means (45,063 avg. false positives), demonstrating stronger resilience to the curse of dimensionality and non-spherical attack distributions.',
    tags: ['Cybersecurity', 'Anomaly Detection', 'Bayesian Networks', 'k-means', 'CIC-IDS2017', 'Scikit-Learn'],
    pdfUrl: '/docs/bayesian-vs-kmeans-ids-research.pdf',
    codeUrl: 'https://github.com/oreows/ExtendedEssay.git', // Temporary link — swap for direct repo URL once uploaded
    bibtex: `@misc{arunkumar2025bayesiankmeans,
  author = {Arunkumar, Gautam},
  title  = {Comparative Effectiveness of Bayesian Networks and k-means Clustering for Anomaly Detection in High-Dimensional Cybersecurity Data},
  year   = {2025},
  note   = {IB Computer Science Extended Essay}
}`,
  },
];
