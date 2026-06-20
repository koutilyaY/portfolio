export const site = {
  name: "Koutilya Yenumula",
  initials: "KY",
  role: "Data & AI Engineer",
  tagline:
    "I architect real-time data platforms that turn event streams into decisions — at scale, with sub-second latency.",
  email: "koutilya718@gmail.com",
  linkedin: "https://www.linkedin.com/in/koutilyayenumula",
  github: "https://github.com/koutilyaY",
  resume: "https://github.com/koutilyaY/resume", // placeholder
  education: {
    degree: "M.S. Computer Science",
    school: "University of South Florida",
    when: "Expected May 2026",
  },
  experience: {
    years: "3 years",
    title: "Enterprise Data Engineering",
    company: "Cognizant",
  },
  cert: "AWS Certified Data Engineer – Associate",
};

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Streaming & Messaging",
    items: ["Apache Kafka", "Debezium CDC", "Apache Flink", "Spark Structured Streaming"],
  },
  {
    group: "Lakehouse & Storage",
    items: ["Apache Iceberg", "Delta Lake", "Trino", "MinIO / S3", "Redis", "Feast"],
  },
  {
    group: "Transform & Orchestration",
    items: ["dbt", "Dagster", "Apache Spark", "Airflow"],
  },
  {
    group: "ML & AI",
    items: ["LangGraph", "RAG", "MLflow", "XGBoost / LightGBM", "FAISS", "Causal Inference"],
  },
  {
    group: "Serving & Platform",
    items: ["FastAPI", "Streamlit", "Docker", "AWS", "PostgreSQL", "Python / SQL"],
  },
];
