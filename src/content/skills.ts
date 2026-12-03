// Toolkit, grouped by domain. Every item is used in real work: papers, thesis, projects or jobs.
export type Domain = { key: string; title: string; summary: string; groups: { label: string; items: string[] }[] };

export const domains: Domain[] = [
  {
    key: "ml",
    title: "ML & LLMs",
    summary: "Training, adapting and steering models, from fine-tuning to LLM editors.",
    groups: [
      { label: "Frameworks", items: ["PyTorch", "Hugging Face Transformers", "scikit-learn", "TensorFlow", "LangChain"] },
      { label: "Models", items: ["NLLB-200", "mBART", "Llama 3", "GPT-4o Mini", "Gemma", "Qwen3"] },
      { label: "Methods", items: ["Multilingual fine-tuning", "LLM post-editing", "Retrieval-augmented generation", "In-context learning", "Prompt design", "Embeddings and vector search", "Reinforcement learning", "Transformer ablations"] },
    ],
  },
  {
    key: "eval",
    title: "Evaluation & statistics",
    summary: "Telling a real improvement from noise, before anyone ships it.",
    groups: [
      { label: "Metrics", items: ["COMET-22", "BLEU", "chrF++", "BERTScore", "METEOR", "Terminology accuracy"] },
      { label: "Inference", items: ["Paired bootstrap", "Equivalence testing", "Holm multiplicity correction", "Hypothesis testing", "A/B testing", "Inter-rater reliability"] },
      { label: "Design", items: ["Counterfactual ablations", "Pre-registered analysis plans", "Held-out protocols", "Error analysis", "Failure accounting"] },
    ],
  },
  {
    key: "data",
    title: "Data engineering",
    summary: "From raw events to trusted, query-ready tables.",
    groups: [
      { label: "Languages", items: ["Python", "SQL", "Bash"] },
      { label: "Processing", items: ["Apache Spark", "PySpark", "Kafka", "Airflow", "DuckDB", "dbt"] },
      { label: "Storage", items: ["Parquet", "Delta Lake", "BigQuery", "Lakehouse / medallion", "FAISS indexes"] },
      { label: "Practice", items: ["ETL / ELT", "Streaming pipelines", "Data modeling", "Data quality checks"] },
    ],
  },
  {
    key: "cloud",
    title: "Cloud & MLOps",
    summary: "Running the work reliably, at GPU scale.",
    groups: [
      { label: "AWS", items: ["Solutions Architect – Associate", "EC2", "S3", "Lambda", "Glue", "EMR"] },
      { label: "Compute", items: ["A100 GPU training", "Batched LLM inference", "Google Colab Pro"] },
      { label: "Delivery", items: ["Docker", "Kubernetes", "FastAPI", "CI/CD", "MLflow", "Git", "Linux"] },
    ],
  },
  {
    key: "analytics",
    title: "Analytics",
    summary: "Exploring data and explaining it to people who decide.",
    groups: [
      { label: "Tools", items: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Tableau", "Excel / VBA"] },
      { label: "Methods", items: ["Exploratory data analysis", "Feature engineering", "Time series", "SHAP explainability", "Sentiment analysis"] },
    ],
  },
];

export const skillCount = domains.reduce((n, d) => n + d.groups.reduce((m, g) => m + g.items.length, 0), 0);
