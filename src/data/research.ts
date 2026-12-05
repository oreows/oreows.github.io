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
    id: 'ad-lateral-movement-telemetry',
    title:
      'Quantifying Detection Coverage Across Tiered Active Directory Authentication Boundaries (Placeholder)',
    authors: ['Gautam Arunkumar'],
    venue: 'Independent Systems & Security Technical Report',
    year: '2026',
    status: 'Preprint / Working Paper',
    abstract:
      'Enterprise Windows domains frequently rely on default event-logging policies that obscure early-stage Kerberoasting and session-hijacking telemetry. This technical report evaluates a tiered administrative model paired with targeted Sysmon event filtering to measure alert signal-to-noise ratios without overwhelming SIEM ingestion budgets.',
    tags: ['Active Directory', 'Sysmon', 'Detection Engineering', 'SIEM'],
    pdfUrl: '/resume.pdf',
    codeUrl: 'https://github.com/oreows',
    bibtex: `@techreport{arunkumar2026adtelemetry,
  author      = {Arunkumar, Gautam},
  title       = {Quantifying Detection Coverage Across Tiered Active Directory Authentication Boundaries},
  institution = {Purdue University (Independent Study)},
  year        = {2026}
}`,
  },
  {
    id: 'cloud-egress-economics',
    title:
      'Data Gravity and Egress Fee Asymmetry in Multi-Cloud Infrastructure Markets (Placeholder)',
    authors: ['Gautam Arunkumar'],
    venue: 'Undergraduate Economics & Cloud Policy Brief',
    year: '2026',
    status: 'Working Paper',
    abstract:
      'Zero-egress peering proposals and cloud infrastructure bundling alter enterprise switching behavior between hyperscalers. Using publicly posted regional bandwidth schedules, this brief models how data-gravity thresholds shape equilibrium multi-cloud adoption for data-intensive AI workloads.',
    tags: ['Economics', 'Cloud Markets', 'Industrial Organization'],
    codeUrl: 'https://github.com/oreows',
    bibtex: `@unpublished{arunkumar2026cloudegress,
  author = {Arunkumar, Gautam},
  title  = {Data Gravity and Egress Fee Asymmetry in Multi-Cloud Infrastructure Markets},
  year   = {2026},
  note   = {Working paper, West Lafayette, IN}
}`,
  },
  {
    id: 'rag-control-mapping',
    title:
      'Evaluating Citation Faithfulness in Retrieval-Augmented Compliance Assistants (Placeholder)',
    authors: ['Gautam Arunkumar'],
    venue: 'Applied AI Technical Note',
    year: '2025',
    status: 'Technical Note',
    abstract:
      'Retrieval-augmented generation systems tasked with regulatory or cybersecurity control mapping risk subtle misattribution between adjacent control families. We compare lexical BM25, dense bi-encoder, and hybrid reranking pipelines on a curated benchmark of NIST SP 800-53 queries.',
    tags: ['AI / ML', 'RAG', 'Evaluation', 'Security Compliance'],
    codeUrl: 'https://github.com/oreows',
    bibtex: `@misc{arunkumar2025ragcompliance,
  author = {Arunkumar, Gautam},
  title  = {Evaluating Citation Faithfulness in Retrieval-Augmented Compliance Assistants},
  year   = {2025}
}`,
  },
];
