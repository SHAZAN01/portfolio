// Experience in STAR form: a short lead (the situation or task), then what was done and the result.
export type Point = { lead: string; text: string };
export type Role = {
  org: string;
  title: string;
  period: string;
  current?: boolean;
  points: Point[];
};

export const experience: Role[] = [
  {
    org: "AURELIS Lab · California State University, Dominguez Hills",
    title: "Graduate Research Assistant",
    period: "Jan 2026 – present",
    current: true,
    points: [
      { lead: "LLM post-editing at scale.", text: "Built a held-out evaluation of 24,288 outputs across English↔Tagalog and English↔Spanish, two LLM editors and three prompting strategies, with prompts frozen before testing. GPT-4o Mini improved COMET-22 in 12 of 12 conditions; Llama 3 8B degraded 20.9% of strong drafts, showing draft preservation decides safe deployment." },
      { lead: "Retrieval attribution (TRACE-MT).", text: "Designed a counterfactual framework scoring 63,000 generations with token-matched controls and pre-registered equivalence tests. Correct pairing added almost nothing to overall quality, yet raised Urdu terminology accuracy by 5.5 points." },
      { lead: "Test-time domain adaptation.", text: "Co-authored an ICAI 2026 study in which an LLM editor recovered 87–92% of fine-tuning's gain on a frozen translation system, with zero retraining." },
      { lead: "Evidence synthesis.", text: "Graded 27 primary studies within a 40-source corpus for a J.UCS survey under a pre-specified scheme, with blinded materials for an inter-rater reliability check." },
      { lead: "Mentoring.", text: "Mentor three undergraduate researchers end to end: project scoping, experiment design, code review and evaluation practice." },
    ],
  },
  {
    org: "California State University, Dominguez Hills",
    title: "Research Assistant, Clinical NLP",
    period: "Feb 2025 – Aug 2025",
    points: [
      { lead: "Low-resource clinical translation.", text: "Curated a 70,000+ sentence-pair English–Nepali medical corpus and fine-tuned mBART and NLLB-200 on A100 GPUs, improving BLEU by 32% over the pretrained baselines." },
      { lead: "Evaluation.", text: "Built a six-metric evaluation suite with dashboards and led error profiling of omissions, terminology and clinical meaning; published at RANLP 2025." },
    ],
  },
  {
    org: "Code for India Foundation",
    title: "Data Science (AI & ML) Intern",
    period: "Mar 2023 – Nov 2023",
    points: [
      { lead: "Sentiment analysis.", text: "Built and evaluated sentiment models end to end (EDA, preprocessing, feature engineering, model comparison) to turn unstructured text into product signals for an ed-tech team." },
      { lead: "Teaching.", text: "Taught live sessions to undergraduates on Python, data analysis and machine learning." },
    ],
  },
];

export const education = [
  { degree: "M.S. Computer Science", school: "California State University, Dominguez Hills", period: "2027", note: "GPA 4.0/4.0 · Advisor: Dr. Benyamin Ahmadnia" },
];
