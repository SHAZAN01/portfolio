export type Role = {
  org: string;
  title: string;
  period: string;
  current?: boolean;
  points: string[];
  links?: { label: string; href: string }[];
};

export const experience: Role[] = [
  {
    org: "AURELIS Lab · California State University, Dominguez Hills",
    title: "Graduate Research Assistant",
    period: "Jan 2026 – present",
    current: true,
    points: [
      "Held-out evaluation of LLM post-editing for Tagalog and Spanish: 24,288 outputs, Holm-corrected tests (Norris Research Program).",
      "Counterfactual study of retrieval-augmented MT across 63,000 generations (TRACE-MT thesis).",
      "Evidence extraction for the J.UCS survey; co-author of the ICAI 2026 paper.",
      "Research mentor to three undergraduate machine-translation researchers.",
    ],
  },
  {
    org: "California State University, Dominguez Hills",
    title: "Research Assistant, Clinical NLP",
    period: "Feb 2025 – Aug 2025",
    points: [
      "English–Nepali medical corpus of 70,000+ sentence pairs; mBART and NLLB-200 fine-tuned on A100 GPUs.",
      "Six-metric evaluation suite and error analysis of omissions, terminology and clinical meaning (RANLP 2025).",
    ],
  },
  {
    org: "Code for India Foundation",
    title: "Data Science (AI & ML) Intern",
    period: "Mar 2023 – Nov 2023",
    points: [
      "Built and evaluated sentiment-analysis models for an early ed-tech team, and taught undergraduate students.",
    ],
  },
];

export const education = [
  { degree: "M.S. Computer Science", school: "California State University, Dominguez Hills", period: "Aug 2024 – May 2027", note: "GPA 4.0 · Advisor: Dr. Benyamin Ahmadnia" },
  { degree: "B.Tech. Mechanical Engineering", school: "Mahatma Gandhi Institute of Technology, Hyderabad", period: "2019 – 2023", note: "Program Manager, Idea Incubator (student R&D)" },
];
