export const profile = {
  name: 'Mayur Raj Singh Biasthakur',
  title: 'Senior AI Engineer',
  email: 'biasthakurmayurrajsingh@outlook.com',
  linkedin: 'https://www.linkedin.com/in/mayur-singh-4b8471199',
  github: 'https://github.com/biasthakurmayurrajsingh-alt',
}

export const projects = [
  {
    title: 'Healthcare knowledge assistant', client: 'HCA Healthcare', sector: 'Healthcare',
    summary: 'A secure knowledge assistant that retrieves clinical evidence and coordinates specialized agents across AWS and Azure.',
    stack: ['LangGraph', 'FastAPI', 'GraphRAG', 'Pinecone', 'AWS + Azure'],
    contribution: 'Built asynchronous FastAPI services and LangGraph workflows with supervisor routing, state management, human approvals, and MCP and A2A integrations. Combined hybrid retrieval and reranking with entity relationships to assemble relevant evidence.',
    outcome: 'Supported evidence-grounded answers for clinical queries. DeepEval and LLM-as-a-Judge assessed groundedness, faithfulness, retrieval quality, and hallucinations. CloudWatch and LangSmith helped trace production failures.',
  },
  {
    title: 'Financial fraud detection', client: 'BNY Mellon', sector: 'Financial services',
    summary: 'A transaction scoring platform that helps identify suspicious activity and prioritize investigations.',
    stack: ['Vertex AI', 'XGBoost', 'BigQuery', 'Pub/Sub', 'GKE'],
    contribution: 'Built ingestion and feature pipelines, compared XGBoost with Random Forest and Logistic Regression, and tuned thresholds to balance detection against false alerts.',
    outcome: 'Deployed production scoring on Vertex AI Endpoints and GKE. Model monitoring tracked feature drift, prediction degradation, and inference failures to support retraining.',
  },
  {
    title: 'Public-sector predictive analytics', client: 'State of Utah', sector: 'Public sector',
    summary: 'Azure-based predictive applications integrated into government workflows for operational decision-making.',
    stack: ['Azure ML', 'Databricks', 'PySpark', 'FastAPI', 'AKS'],
    contribution: 'Built data ingestion, validation, feature engineering, training, and batch inference workflows. Compared models through cross-validation and A/B testing before integration.',
    outcome: 'Integrated predictions into existing government applications. Deployed containerized services on AKS and monitored API latency and inference behavior with Azure Monitor and Application Insights.',
  },
]

export const experience = [
  {
    client: 'HCA Healthcare', role: 'Senior AI ML Engineer', period: 'May 2024 – Present', location: 'Dallas, TX',
    highlights: ['Led development of a healthcare knowledge assistant on AWS and Azure, with secure retrieval and multi-agent orchestration.', 'Automated evaluation and regression testing, and deployed monitored services on Amazon EKS.'],
  },
  {
    client: 'BNY Mellon', role: 'Senior AI/ML Engineer', period: 'Sep 2022 – Mar 2024', location: 'Dallas, TX',
    highlights: ['Developed enterprise fraud scoring pipelines with Vertex AI, BigQuery, and XGBoost.', 'Deployed autoscaling scoring services and monitored feature drift to support production retraining.'],
  },
  {
    client: 'State of Utah', role: 'Machine Learning Engineer', period: 'Oct 2018 – Aug 2022',
    highlights: ['Built predictive applications using Azure Machine Learning, Databricks, and FastAPI.', 'Validated data and models before integrating predictions into government workflows.'],
  },
  {
    client: 'AVEVA', role: 'Data Scientist', period: 'Nov 2015 – Oct 2018', location: 'California',
    highlights: ['Built AWS data lake and PySpark pipelines for industrial and manufacturing analytics.', 'Modeled curated datasets in Redshift and optimized Spark transformations and SQL queries.'],
  },
  {
    client: 'Apollo Hospitals', role: 'Python Developer', period: 'Dec 2013 – Sep 2015', location: 'Chennai, India',
    highlights: ['Built Flask APIs and Python workflows to process clinical and operational data.', 'Designed MySQL and PostgreSQL schemas and automated recurring backend processes.'],
  },
]

export const skills = [
  ['Agentic AI', 'LangGraph · LangChain · MCP · A2A · Supervisor routing · Human-in-the-loop · State management'],
  ['Retrieval and language models', 'RAG · GraphRAG · Pinecone · FAISS · Weaviate · Hybrid search · Reranking · Claude · GPT · Gemini · Llama · LoRA'],
  ['Backend and data engineering', 'Python · SQL · FastAPI · Flask · PySpark · Databricks · Kafka · Airflow · Snowflake'],
  ['Applied machine learning', 'XGBoost · scikit-learn · Feature engineering · Predictive modeling · Anomaly detection · Cross-validation'],
  ['Cloud and MLOps', 'AWS Bedrock · SageMaker · Azure AI Foundry · Azure ML · Vertex AI · Docker · Kubernetes · Terraform · CI/CD'],
  ['Evaluation and governance', 'DeepEval · LLM-as-a-Judge · LangSmith · pytest · OAuth 2.0 · RBAC · PII/PHI protection'],
]
