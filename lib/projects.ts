export type Project = {
  slug: string;
  title: string;
  tagline: string;
  flagship?: boolean;
  problem: string;
  solution: string;
  architecture: string;
  stack: string[];
  repo: string;
  demo?: string;
  /** TODO: set to false once the live demo link is real */
  demoTodo?: boolean;
};

export const projects: Project[] = [
  {
    slug: "supply-chain",
    title: "Real-Time Supply-Chain Data Platform",
    tagline: "Event-driven open lakehouse for end-to-end supply-chain visibility.",
    flagship: true,
    problem:
      "Enterprise supply chains stitch together ERPs, warehouses, and logistics systems whose state changes constantly. Batch ETL leaves operators looking at stale snapshots, so stockouts, late shipments, and demand swings are noticed hours after they happen.",
    solution:
      "An event-driven open lakehouse that captures changes at the source, streams them through real-time processing, and lands them in an open table format queryable by analysts and ML alike. Decisions are made on fresh data, with a RAG layer that lets users ask questions of the platform in natural language.",
    architecture:
      "Operational databases emit row-level changes via Debezium CDC into Kafka. Apache Flink performs streaming transforms and enrichment, writing to Apache Iceberg tables backed by MinIO object storage. Trino serves federated SQL, dbt models the analytics layer, and Dagster orchestrates pipelines and table maintenance. MLflow tracks models, and a FastAPI service exposes a RAG interface over the curated data.",
    stack: [
      "Kafka",
      "Debezium CDC",
      "Apache Flink",
      "Apache Iceberg",
      "MinIO",
      "Trino",
      "dbt",
      "Dagster",
      "MLflow",
      "RAG",
      "FastAPI",
    ],
    repo: "https://github.com/koutilyaY/Real-time-supply-chain-data-platform",
  },
  {
    slug: "readmitguard",
    title: "ReadmitGuard",
    tagline: "Real-time 30-day hospital readmission prevention on FHIR/HL7 clinical data.",
    flagship: true,
    problem:
      "Medicare penalizes hospitals up to 3% of reimbursement for excess 30-day readmissions (the HRRP program), but the signal is buried in siloed, standards-heavy clinical systems and boxed in by strict patient-privacy rules. Most analytics never touch real hospital data formats.",
    solution:
      "A real-time clinical platform that ingests hospital data in its native interoperability standards, strips protected health information, and scores each patient's readmission risk at discharge — returning the result as a standard FHIR resource that a clinician's system can consume directly.",
    architecture:
      "HL7 v2 ADT messages and FHIR R4 resources stream through Kafka into a Spark-processed medallion lakehouse on Apache Iceberg. PHI is removed at the silver boundary via HIPAA Safe Harbor de-identification — MRN tokenization, date shifting, ZIP truncation. dbt builds the gold feature mart using real clinical instruments (LACE index, Charlson comorbidity, CMS-HRRP cohorts), and an XGBoost model is served through FastAPI as a FHIR RiskAssessment. Dagster orchestrates. All data is synthetic, Synthea-style — no real PHI.",
    stack: [
      "FHIR R4",
      "HL7 v2",
      "Kafka",
      "Apache Spark",
      "Apache Iceberg",
      "dbt",
      "Dagster",
      "XGBoost",
      "FastAPI",
      "HIPAA De-identification",
    ],
    repo: "https://github.com/koutilyaY/readmitguard",
  },
  {
    slug: "finsight-ai",
    title: "FinSight AI",
    tagline: "Multi-agent financial-intelligence platform built on a streaming medallion lakehouse.",
    problem:
      "Financial analysis spans market data, filings, news, and risk signals that arrive continuously and in different shapes. A single model cannot reason across all of them reliably, and analysts need both fresh features and explainable, tool-using reasoning.",
    solution:
      "Six specialized ReAct agents coordinated with LangGraph reason over a streaming lakehouse. Raw events are refined through a medallion architecture into a feature store, then served through an API and an interactive dashboard for analysts.",
    architecture:
      "Kafka ingests events serialized with Avro. Spark processes them through bronze, silver, and gold medallion layers into Delta Lake. Feast materializes features into Redis for low-latency online serving. Six ReAct agents orchestrated by LangGraph perform retrieval and tool use, exposed through FastAPI with a Streamlit front end.",
    stack: [
      "LangGraph",
      "ReAct Agents",
      "Kafka",
      "Avro",
      "Apache Spark",
      "Delta Lake",
      "Feast",
      "Redis",
      "FastAPI",
      "Streamlit",
    ],
    repo: "https://github.com/koutilyaY/finsight-ai",
  },
  {
    slug: "payguard",
    title: "PayGuard",
    tagline: "Real-time payment-fraud detection on a streaming medallion pipeline.",
    problem:
      "Payment fraud must be caught in the moment a transaction clears, not in a nightly batch. Latency directly translates to loss, and models must score a continuous stream without falling behind.",
    solution:
      "A streaming pipeline scores transactions as they arrive, refining raw events through a medallion architecture and serving a gradient-boosted model behind a low-latency API with an interactive demo.",
    architecture:
      "Kafka streams transactions into Spark Structured Streaming, which writes bronze, silver, and gold layers to Delta Lake. A LightGBM model is trained on the curated features and served through FastAPI, with a Streamlit app for live scoring and exploration.",
    stack: [
      "Kafka",
      "Spark Structured Streaming",
      "Delta Lake",
      "LightGBM",
      "FastAPI",
      "Streamlit",
    ],
    repo: "https://github.com/koutilyaY/payguard-realtime-fraud",
    demo: "https://payguard-realtime-fraud-mmj5yjucgd9ekrl7dkfmoi.streamlit.app",
  },
  {
    slug: "docusense",
    title: "DocuSense",
    tagline: "Local-first, privacy-preserving contract intelligence.",
    problem:
      "Legal and contract review involves sensitive documents that often cannot leave an organization's boundary. Cloud LLM services are a non-starter for many teams, yet manual review is slow and inconsistent.",
    solution:
      "A fully local RAG system answers questions over contracts and flags risk without sending data to third parties. Everything runs on-prem or on a laptop, keeping documents private.",
    architecture:
      "Documents are embedded and indexed in FAISS, with answers generated by a locally hosted model via Ollama. A risk-classification agent reviews clauses and surfaces concerns, all exposed through FastAPI with a Streamlit interface.",
    stack: ["RAG", "FAISS", "Ollama", "Risk Classification", "FastAPI", "Streamlit"],
    repo: "https://github.com/koutilyaY/docusense",
  },
  {
    slug: "datashield",
    title: "DataShield",
    tagline: "Real-time data observability: quality, lineage, and anomaly detection.",
    problem:
      "Data platforms fail silently. A broken upstream job or a schema drift can corrupt dozens of downstream tables before anyone notices, and engineers lack a clear view of blast radius.",
    solution:
      "An observability layer continuously checks data quality, maps lineage to compute blast radius, and uses ML to detect anomalies before they propagate, all surfaced through an interactive demo.",
    architecture:
      "A data-quality engine evaluates rules and statistics over datasets, a lineage graph traces dependencies to compute blast radius, and an ML anomaly detector flags unusual patterns. Everything is exposed through FastAPI with an interactive Streamlit demo.",
    stack: [
      "Data Quality",
      "Lineage",
      "Blast Radius",
      "ML Anomaly Detection",
      "FastAPI",
      "Streamlit",
    ],
    repo: "https://github.com/koutilyaY/DataShield",
    // TODO: replace placeholder with the real DataShield Streamlit URL
    demo: "https://YOUR-DATASHIELD.streamlit.app",
    demoTodo: true,
  },
  {
    slug: "creatorpulse",
    title: "CreatorPulse",
    tagline: "Creator-economy burnout prediction with causal and survival analysis.",
    problem:
      "Platforms want to retain creators, but churn and burnout are driven by causal factors that simple correlation models miss. Understanding what actually moves the needle requires rigorous statistical method, not just prediction.",
    solution:
      "On synthetic creator data, a predictive model is paired with causal inference and survival analysis to estimate not just who will burn out, but why and when, validated with A/B testing methodology.",
    architecture:
      "An XGBoost model predicts burnout risk, difference-in-differences causal inference estimates treatment effects, survival analysis models time-to-burnout, and A/B testing frames the experimental design, all on synthetic data.",
    stack: [
      "XGBoost",
      "Causal Inference (DiD)",
      "Survival Analysis",
      "A/B Testing",
      "Python",
    ],
    repo: "https://github.com/koutilyaY/creatorpulse",
    // TODO: replace placeholder with the real CreatorPulse Streamlit URL
    demo: "https://YOUR-CREATORPULSE.streamlit.app",
    demoTodo: true,
  },
  {
    slug: "nyc-311-analysis",
    title: "NYC 311 Response-Time Analysis",
    tagline: "How fast New York actually responds — measured across 3.46M real service requests.",
    problem:
      "Cities report a single citywide 311 'response time' that averages away the truth: one high-volume agency that closes requests in minutes can make a system with multi-week backlogs look fast, and nobody sees where the delays actually live.",
    solution:
      "An analysis of every 311 request filed in 2024 — 3.46M rows of live NYC Open Data — that splits response time by agency, normalizes complaint volume per resident, and measures rather than assumes the effect of weather on demand. Built as a governed, tested pipeline, not a throwaway notebook.",
    architecture:
      "The NYC Open Data API pull lands in DuckDB and is transformed through a dbt medallion project (staging → intermediate → marts) with data contracts, tests, source freshness, and a right-censoring rule so recent still-open requests don't bias close-time medians. Two more sources — Census borough population and daily weather — are reconciled in, with the join pain documented honestly. Dagster orchestrates; a Streamlit dashboard and a written insights memo carry the findings.",
    stack: [
      "DuckDB",
      "dbt",
      "SQL",
      "Dagster",
      "Streamlit",
      "Docker",
      "Multi-source Reconciliation",
    ],
    repo: "https://github.com/koutilyaY/nyc-311-analysis",
  },
  {
    slug: "online-shopper-conversion",
    title: "E-Commerce Conversion — Worth Shipping?",
    tagline: "A purchase-intent model validated forward in time, then benchmarked against a one-line rule.",
    problem:
      "It's easy to report a great-looking conversion-prediction score and much harder to know whether the model is worth deploying. Random train/test splits and near-leakage features flatter models that then fall apart in production.",
    solution:
      "On real e-commerce session data, this project catches a near-leakage feature, re-validates the model forward in time (train on past months, test on unseen future months), and benchmarks it against a trivial business rule — then honestly recommends against shipping the model when the rule wins. The rigor is the deliverable, not the score.",
    architecture:
      "UCI Online Shoppers data flows through a preprocessing pipeline with a pandera data contract enforced before every prediction. Logistic-regression and XGBoost models are compared with and without the leaky feature, under both random and temporal splits, with feature-drift checks (PSI/KS) and isotonic calibration. MLflow tracks experiments and registers the model; a FastAPI service serves calibrated predictions. SHAP explanations, a model card, and a challenges log document the reasoning.",
    stack: [
      "XGBoost",
      "SHAP",
      "MLflow",
      "pandera",
      "FastAPI",
      "Temporal Validation",
      "Python",
    ],
    repo: "https://github.com/koutilyaY/online-shopper-conversion",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
