// Publications, thesis, active projects, mentoring.
// status drives the badge: be precise, never upgrade a status early.

export type PubGroup = "published" | "manuscript";

export type Publication = {
  id: string;
  group: PubGroup;
  title: string;
  authors: string;
  venue: string; // short venue line shown on the card
  year: number;
  role?: string;
  findings: string[]; // plain-language highlights, 1–2 lines each
  stat?: { value: string; label: string }; // headline number for cards without a photo
  photo?: string;
  url?: string; // add DOI / proceedings link once live
  project?: string; // slug of a case study
};

export const publications: Publication[] = [
  {
    id: "icai-2026",
    group: "published",
    title: "Large Language Model-Based Automatic Post-Editing for Test-Time Domain Adaptation in Neural Machine Translation",
    authors: "B. Ahmadnia, S. A. Mohammed, S. Hooshmand, L. Zhou",
    venue: "ICAI 2026 · Springer CCIS · Accepted",
    year: 2026,
    findings: ["A frozen translation model plus an LLM editor recovered 87–92% of full fine-tuning's gain, with no retraining."],
    photo: "/images/research/icai.jpg",
    project: "llm-post-editing",
  },
  {
    id: "ranlp-2025",
    group: "published",
    title: "Advancing Clinical Translation in Nepali through Fine-Tuned Multilingual Models",
    authors: "B. Ahmadnia, S. Shaikh, B. Poudel, S. A. Mohammed, S. Hooshmand",
    venue: "RANLP 2025 · pp. 48–56",
    year: 2025,
    findings: ["On a 70,000-pair medical corpus, NLLB-200 beat mBART across six metrics and hallucinated less on clinical text."],
    photo: "/images/research/ranlp.jpg",
    project: "clinical-translation",
  },
  {
    id: "trace-mt",
    group: "manuscript",
    title: "TRACE-MT: Counterfactual Attribution of Retrieval-Augmented Machine Translation",
    authors: "S. A. Mohammed, B. Ahmadnia",
    venue: "Northern European Journal of Language Technology",
    year: 2026,
    role: "M.S. thesis",
    stat: { value: "63,000", label: "LLM generations scored" },
    photo: "/images/research/trace.jpg",
    findings: [
      "Correctly paired examples added almost nothing over matched target-language text (+0.03 and +0.17 COMET-22).",
      "Breaking the pairing cost 0.92–1.26 points: the benefit and the harm are different quantities.",
    ],
  },
  {
    id: "helps-harms",
    group: "manuscript",
    title: "When LLM Post-Editing Helps and Harms",
    authors: "S. A. Mohammed, B. Ahmadnia",
    venue: "ICNLP 2027",
    year: 2026,
    role: "Norris Research Program",
    stat: { value: "24,288", label: "outputs evaluated" },
    photo: "/images/research/ape.jpg",
    findings: [
      "GPT-4o Mini improved English–Tagalog and English–Spanish translation in all 12 conditions.",
      "Llama 3 8B degraded 20.9% of strong drafts. Preserving good drafts, not editing more, separated helpful from harmful editors.",
    ],
  },
  {
    id: "jucs",
    group: "manuscript",
    title: "Large Language Models for Neural Machine Translation: An Evidence-Graded Survey of Methods, Evaluation, and Deployment",
    authors: "B. Ahmadnia, S. Shaikh, B. Poudel, S. A. Mohammed",
    venue: "Journal of Universal Computer Science (J.UCS)",
    year: 2026,
    role: "Led evidence extraction",
    photo: "/images/research/jucs.jpg",
    findings: ["Graded 27 primary studies across a 40-source corpus under a pre-specified A/B/C evidence scheme."],
  },
];

export const thesis = {
  title: "TRACE-MT: Counterfactual Attribution of Retrieval Utility in Machine Translation",
  course: "Master's thesis, Fall 2026",
  committee: [
    { name: "Dr. Benyamin Ahmadnia", role: "Chair" },
    { name: "Dr. Sahar Hooshmand", role: "Member" },
    { name: "Dr. Marsa Rayani", role: "Member" },
  ],
  status: "Proposal approved, September 2026",
  claim:
    "Retrieval should only get credit for the improvement that comes from query-specific bilingual evidence, not from target-language priming, copying, prompt length, or position.",
  questions: [
    "How much apparent retrieval gain survives once target-language distribution and context budget are matched?",
    "Is a relevant example still useful if its source and target are misaligned, or does it just invite copying and confident errors?",
    "Can a cross-fitted policy predict when retrieval helps a frozen model, and skip it when it would hurt?",
  ],
  design: [
    { condition: "No context", role: "Parametric baseline" },
    { condition: "Target-only text", role: "Language and style priming" },
    { condition: "Irrelevant + aligned", role: "Generic task cue" },
    { condition: "Relevant + shuffled", role: "Similarity without valid evidence" },
    { condition: "Irrelevant + shuffled", role: "Invalid-context control" },
    { condition: "Relevant + aligned", role: "Real retrieval" },
  ],
  method:
    "About 300 terminology, ambiguity, and domain-shift queries across two directions, two domains, and two frozen open models. BM25 and a multilingual dense retriever over a license-audited translation memory. Blinded bilingual judgments plus chrF and COMET-family metrics, with hierarchical models and source-clustered intervals.",
  foundation: "Grounded in a structured review of about 190 studies across six research clusters.",
};

export const activeProjects = [
  {
    id: "norris",
    title: "LLM post-editing for Tagalog and Spanish",
    context: "Norris Research Program grant, Fall 2026",
    summary: "Can LLMs improve NLLB-200 translations for English↔Tagalog and English↔Spanish? Zero-shot, one-shot, and chain-of-thought prompting, evaluated on FLORES-200.",
  },
];

export const mentoring = [
  { name: "Genesis", topic: "English–Spanish NMT with LLMs", program: "CAHSI LREU" },
  { name: "Danya Leyva", topic: "Scottish Gaelic → English", program: "GMI 2026" },
  { name: "Daira Aguilar", topic: "English → Cantonese", program: "GMI 2026" },
];
