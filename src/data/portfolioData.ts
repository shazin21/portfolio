import {
  Project,
  ExperienceItem,
  SkillCategory,
  EducationInfo,
  CertificationItem,
} from "@/types/portfolio";

export const personalInfo = {
  name: "Shazin Ansari",
  role: "AI Engineer",
  specialties: "Agentic AI, LLM Applications & RAG | Python, LangGraph & MCP",
  heroHeading: "Building Intelligent Systems with AI.",
  heroDescription:
    "AI Engineer with 2+ years of experience building production LLM, RAG, and agentic AI applications. I build multi-agent workflows with LangGraph, MCP, guardrails, and FastAPI, backed by end-to-end LLM evaluation, observability, and cloud deployment.",
  resumeSummary:
    "AI Engineer with 2+ years of experience building production LLM, RAG, and agentic AI applications. Built RAG systems and multi-agent workflows (LangChain, LangGraph) with tool use, Model Context Protocol (MCP), guardrails, and human-in-the-loop review, exposed via FastAPI and integrated with LLM APIs (Anthropic, Groq). Experienced in LLM evaluation and observability (LangSmith, Langfuse, Langtrace) and deployment with Docker, Kubernetes, AWS, and CI/CD. Red-teamed agentic AI outputs for Amazon’s Nova Act. Owns delivery end to end, from prototype to deployment and monitoring.",
  aboutHeading: "A Little About Me",
  aboutParagraphs: [
    "AI Engineer with 2+ years of experience building production LLM, RAG, and agentic AI applications across the full lifecycle—from prototype to deployment and monitoring.",
    "I build RAG systems and multi-agent workflows (LangChain, LangGraph) featuring tool use, Model Context Protocol (MCP), refusal-on-missing-evidence guardrails, and human-in-the-loop review, exposed via FastAPI and integrated with LLM APIs including Anthropic Claude and Groq.",
    "My background includes LLM evaluation, red-teaming agentic AI outputs (including Amazon's Nova Act), RLHF preference ranking, and observability with LangSmith, Langfuse, and Langtrace.",
    "I pair applied AI engineering with production backend and cloud delivery using PostgreSQL, pgvector, Docker, Kubernetes, AWS (S3, SQS, RDS), and CI/CD pipelines.",
  ],
  aboutHighlights: [
    "Agentic AI & Multi-Agent Workflows (LangGraph, MCP)",
    "Production RAG & Hybrid Retrieval (pgvector, FAISS)",
    "LLM Evaluation, Red-Teaming & RLHF Workflows",
    "Observability (LangSmith, Langfuse, Langtrace)",
    "FastAPI Microservices & Cloud (Docker, K8s, AWS)",
    "End-to-End Delivery from Prototype to Monitoring",
  ],
  contactHeading: "Let's Build Something Intelligent.",
  contactDescription:
    "I'm open to opportunities in AI Engineering, Agentic AI, Generative AI, LLM applications, RAG systems, and applied machine learning. If you're building something ambitious or hiring in Dubai / remotely, let's connect.",
  email: "shazinansari1@gmail.com",
  phoneUAE: "+971 56 385 1299",
  phoneUAERaw: "+971563851299",
  whatsappUrl: "https://wa.me/971563851299",
  linkedinUrl: "https://www.linkedin.com/in/shazinansari",
  githubUrl: "https://github.com/shazin21",
  location: "Dubai, UAE • Driving License: Yes",
  resumeFileName: "Shazin_Ansari_AI_Engineer_Resume.pdf",
};

export const experiences: ExperienceItem[] = [
  {
    company: "Togle Labs (Remote)",
    location: "Dubai, UAE",
    position: "AI Engineer",
    duration: "Jul 2026 – Present",
    periodBadge: "Current Position",
    description:
      "Owning end-to-end delivery of production RAG-based LLM applications and observability pipelines.",
    responsibilities: [
      "Built and productionized a RAG-based LLM application covering document ingestion, chunking, embeddings, vector search, and grounded answer generation.",
      "Maintained Langtrace for LLM observability, tracing retrieval and generation calls to diagnose quality regressions, latency, and failures.",
    ],
    skillsUsed: [
      "RAG Architectures",
      "LLM Applications",
      "Vector Search",
      "Embeddings",
      "Langtrace",
      "LLM Observability",
      "Latency Monitoring",
    ],
  },
  {
    company: "Keywords Studios",
    clientEngagement: "Amazon client",
    location: "Bengaluru, India",
    position: "Technical Research Associate – AI",
    duration: "Oct 2025 – Jun 2026",
    periodBadge: "Client Engagement",
    description:
      "Worked on production RAG chatbots, agentic AI red-teaming (Amazon's Nova Act), RLHF preference workflows, and team quality leadership.",
    responsibilities: [
      "Worked on a RAG-based chatbot deployed on a web page: retrieval-grounded answers, hallucination and faithfulness checks, and prompt refinement.",
      "Evaluated and red-teamed agentic AI and multimodal LLM outputs (including Amazon’s Nova Act) for task success, grounding, and safety; documented multi-step agent and tool-use failure modes.",
      "Escalated systematic edge cases to ML engineers; contributed to RLHF-style preference ranking; led task allocation and quality reviews for a team of 4 AI researchers.",
    ],
    skillsUsed: [
      "RAG Chatbots",
      "Agentic Red-Teaming",
      "Amazon Nova Act",
      "RLHF Preference Ranking",
      "Faithfulness Scoring",
      "Multimodal Evaluation",
      "Team Quality Leadership",
    ],
  },
  {
    company: "Keywords Studios",
    location: "Bengaluru, India",
    position: "AI Research Associate",
    duration: "Jul 2025 – Sep 2025",
    periodBadge: "AI Evaluation",
    description:
      "Focused on evaluating LLM and multimodal model behavior for instruction adherence, factual consistency, and relevance.",
    responsibilities: [
      "Evaluated LLM and multimodal outputs for instruction adherence, factual consistency, and relevance using prompt engineering and error analysis.",
    ],
    skillsUsed: [
      "LLM Evaluation",
      "Multimodal Outputs",
      "Prompt Engineering",
      "Error Analysis",
      "Instruction Adherence",
    ],
  },
  {
    company: "Loopgen Technologies (formerly Future Optima IT Solutions)",
    location: "Kochi, India",
    position: "Data Science with AI Intern",
    duration: "Jun 2024 – May 2025",
    periodBadge: "Internship",
    description:
      "Developed supervised machine learning models and validation pipelines in Python.",
    responsibilities: [
      "Built decision tree and random forest classifiers reaching 85%+ accuracy; performed EDA, feature engineering, and cross-validation in Python (Pandas, NumPy, scikit-learn).",
    ],
    skillsUsed: [
      "Python",
      "Pandas",
      "NumPy",
      "scikit-learn",
      "EDA",
      "Feature Engineering",
      "Cross-Validation",
    ],
  },
];

export const projects: Project[] = [
  {
    id: "mcp-agentic-assistant",
    name: "MCP-Enabled Agentic Assistant with Evaluation",
    category: "Agentic AI | MCP | LangGraph | Langfuse",
    categoryFilter: "generative-ai",
    badge: "Agentic AI + MCP",
    description:
      "Built an MCP server (document search, quote calculation, human approval) consumed by a LangGraph tool-calling agent, complete with refusal-on-missing-evidence guardrails, a human approval gate for large orders, and a Langfuse evaluation harness.",
    problem:
      "Autonomous tool-calling agents often act on incomplete evidence, misuse tools, or execute high-value actions without oversight, making production reliability and auditing difficult.",
    solution:
      "Built a Model Context Protocol (MCP) server exposing document search, quote calculation, and human approval tools consumed by a LangGraph agent powered by Claude. Added refusal-on-missing-evidence guardrails, enforced a human-in-the-loop approval gate for large orders, traced runs in Langfuse, and created an evaluation harness measuring pass rate, tool-selection accuracy, and latency.",
    keyFeatures: [
      "MCP server exposing document search, quote calculation, and human approval tools.",
      "LangGraph tool-calling agent integrated with Anthropic Claude.",
      "Refusal-on-missing-evidence guardrails to prevent unsupported actions.",
      "Human-in-the-loop approval gate for large orders.",
      "End-to-end execution tracing in Langfuse.",
      "Automated evaluation harness measuring pass rate, tool-selection accuracy, and latency.",
    ],
    technologies: ["Python", "MCP", "LangGraph", "Claude", "Langfuse"],
    highlightNotice:
      "Combines Model Context Protocol (MCP) tool isolation, deterministic guardrails, human-in-the-loop approvals, and quantitative Langfuse evaluation.",
    architecture: {
      title: "MCP Agentic Workflow & Langfuse Eval Pipeline",
      description:
        "Tool-calling LangGraph agent backed by an MCP server with guardrails, human approval gating, and observability.",
      nodes: [
        { label: "1. LangGraph Agent", detail: "Claude-powered reasoning and multi-step tool calling", role: "Orchestration" },
        { label: "2. MCP Server", detail: "Document search, quote calculation & approval tools", role: "Tool Layer" },
        { label: "3. Evidence Guardrail", detail: "Refusal-on-missing-evidence check before action", role: "Safety Layer" },
        { label: "4. Human Approval Gate", detail: "Mandatory human-in-the-loop review for large orders", role: "Control Layer" },
        { label: "5. Langfuse Eval", detail: "Pass rate, tool-selection accuracy & latency tracking", role: "Observability" },
      ],
    },
    githubUrl: "https://github.com/shazin21/mcp-agentic-assistant", // Editable placeholder
    liveUrl: undefined,
  },
  {
    id: "documind-ai",
    name: "DocuMind AI – RAG-Based PDF Q&A Service",
    category: "Generative AI | RAG | FastAPI | pgvector",
    categoryFilter: "generative-ai",
    badge: "Hybrid RAG + Docker",
    description:
      "Built a LangChain RAG pipeline with pgvector dense retrieval, keyword retrieval with rank fusion, source citations, and insufficient-evidence handling. Exposed ingestion, query, and evaluation as FastAPI endpoints with LangSmith tracing, containerized with Docker, and paired with a Streamlit UI.",
    problem:
      "Generic LLMs hallucinate on dense proprietary PDFs when retrieval lacks hybrid keyword precision or refuses to abstain when evidence is absent.",
    solution:
      "Engineered a LangChain RAG service combining pgvector dense vector search and keyword retrieval with rank fusion. Enforced source citations and insufficient-evidence handling, exposed ingestion, query, and evaluation via FastAPI with LangSmith tracing, packaged everything with Docker, and built a Streamlit UI.",
    keyFeatures: [
      "LangChain RAG pipeline with pgvector dense retrieval.",
      "Hybrid keyword retrieval with rank fusion for higher recall.",
      "Verifiable source citations and insufficient-evidence handling.",
      "FastAPI endpoints for document ingestion, query, and evaluation.",
      "LangSmith tracing for retrieval and generation observability.",
      "Containerized deployment with Docker and interactive Streamlit UI.",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "LangChain",
      "LangSmith",
      "pgvector",
      "Streamlit",
      "Docker",
    ],
    highlightNotice:
      "Hybrid dense + keyword retrieval with rank fusion, insufficient-evidence abstention, and full LangSmith tracing.",
    architecture: {
      title: "DocuMind Hybrid RAG & FastAPI Service",
      description:
        "Containerized RAG architecture combining pgvector dense search, rank fusion, citations, and LangSmith observability.",
      nodes: [
        { label: "1. Ingestion API", detail: "FastAPI PDF ingestion, chunking & embedding", role: "Input Layer" },
        { label: "2. Hybrid Retrieval", detail: "pgvector dense search + keyword search with rank fusion", role: "Retrieval Layer" },
        { label: "3. Grounded Synthesis", detail: "LangChain generation with citations & abstention", role: "Generation Layer" },
        { label: "4. Eval & LangSmith", detail: "Evaluation endpoints with full LangSmith tracing", role: "Observability" },
        { label: "5. Docker + Streamlit", detail: "Containerized FastAPI backend & Streamlit UI", role: "Delivery Layer" },
      ],
    },
    githubUrl: "https://github.com/shazin21/documind-ai", // Editable placeholder
    liveUrl: undefined,
  },
  {
    id: "mental-health-support",
    name: "Mental Health Support Chatbot",
    category: "NLP | Flask | REST API",
    categoryFilter: "web-apps",
    badge: "85% Query Accuracy",
    description:
      "Deployed an NLP Flask chatbot with semantic intent matching via REST API, achieving 85% query understanding accuracy across 50+ users.",
    problem:
      "Users seeking accessible digital support need fast, accurate intent recognition rather than brittle keyword-matching scripts.",
    solution:
      "Built and deployed an NLP-powered Flask chatbot exposing semantic intent matching over a clean REST API, validated across 50+ users with 85% query understanding accuracy.",
    keyFeatures: [
      "Semantic intent matching NLP pipeline.",
      "Flask REST API backend for real-time chat requests.",
      "85% query understanding accuracy validated across 50+ users.",
    ],
    technologies: ["Flask", "NLP", "REST API", "Python"],
    metrics: { label: "Query Understanding Accuracy (50+ users)", value: "85%" },
    disclaimer:
      "Demonstrative support platform. This application does not claim clinical validation, medical diagnosis, or therapeutic effectiveness.",
    architecture: {
      title: "NLP Flask Chatbot REST Architecture",
      description: "Lightweight REST API serving semantic intent matching for conversational support.",
      nodes: [
        { label: "1. User Query", detail: "Client chat request sent over HTTP", role: "Input" },
        { label: "2. Flask REST API", detail: "Request validation & routing endpoint", role: "API Layer" },
        { label: "3. Semantic Intent", detail: "NLP intent matching model (85% accuracy)", role: "NLP Engine" },
        { label: "4. Response Dispatch", detail: "Contextual support response returned to client", role: "Output" },
      ],
    },
    githubUrl: "https://github.com/shazin21/mental-health-support", // Editable placeholder
    liveUrl: undefined,
  },
  {
    id: "multi-disease-prediction",
    name: "Multi-Disease Prediction System",
    category: "Machine Learning | PyTorch | Django",
    categoryFilter: "machine-learning",
    badge: "80% Acc • 88% Recall",
    description:
      "Built a multi-class disease prediction system with k-fold cross-validation, deployed via Django, achieving 80% accuracy, 80% precision, and 88% recall.",
    problem:
      "Clinical screening workflows benefit from unified multi-class risk prediction models that are rigorously cross-validated and accessible through a reliable web interface.",
    solution:
      "Trained and evaluated a multi-class prediction pipeline using scikit-learn and PyTorch with k-fold cross-validation, achieving 80% accuracy, 80% precision, and 88% recall, and deployed inference inside a Django web application.",
    keyFeatures: [
      "Multi-class disease classification pipeline.",
      "k-fold cross-validation for robust generalization.",
      "Deployed via Django web application for interactive predictions.",
      "Evaluated at 80% accuracy, 80% precision, and 88% recall.",
    ],
    technologies: ["Django", "scikit-learn", "PyTorch", "Python"],
    metrics: { label: "Accuracy / Precision / Recall", value: "80% / 80% / 88%" },
    architecture: {
      title: "Multi-Class Disease Prediction Pipeline",
      description: "Cross-validated scikit-learn and PyTorch classification served through Django.",
      nodes: [
        { label: "1. Feature Input", detail: "Structured clinical indicators via Django form", role: "Input Layer" },
        { label: "2. Preprocessing", detail: "Feature normalization & validation", role: "Data Prep" },
        { label: "3. ML / PyTorch Model", detail: "k-fold cross-validated multi-class classifier", role: "Inference" },
        { label: "4. Django Output", detail: "Predicted class with 88% recall benchmark", role: "Web Layer" },
      ],
    },
    githubUrl: "https://github.com/shazin21/multi-disease-prediction", // Editable placeholder
    liveUrl: undefined,
  },
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Agentic AI",
    description: "Multi-agent orchestration, tool calling, MCP servers, guardrails, and human-in-the-loop workflows.",
    iconName: "BrainCircuit",
    skills: [
      "LangGraph",
      "LangChain",
      "LlamaIndex",
      "AI Agents",
      "Multi-Agent Systems",
      "Tool Use",
      "Model Context Protocol (MCP)",
      "Guardrails",
      "Human-in-the-Loop",
    ],
  },
  {
    title: "LLMs & RAG",
    description: "End-to-end RAG architectures, hybrid retrieval, structured outputs, fine-tuning, and LLM APIs.",
    iconName: "Cpu",
    skills: [
      "Generative AI",
      "Prompt Engineering",
      "Structured Outputs",
      "RAG Architectures",
      "Embeddings",
      "Vector Search",
      "Hybrid Retrieval",
      "Chunking Strategy",
      "Fine-Tuning",
      "Anthropic (Claude)",
      "Llama (Groq, Ollama, vLLM)",
      "Hugging Face",
    ],
  },
  {
    title: "Evaluation & Observability",
    description: "Tracing, faithfulness scoring, hallucination detection, latency benchmarking, and agentic red-teaming.",
    iconName: "Code",
    skills: [
      "LangSmith",
      "Langfuse",
      "Langtrace",
      "LLM Evaluation",
      "Hallucination Detection",
      "Faithfulness Scoring",
      "Latency Benchmarking",
      "Red-Teaming",
    ],
  },
  {
    title: "Backend & Cloud",
    description: "Production APIs, containerization, orchestration, AWS services, and automated CI/CD.",
    iconName: "Wrench",
    skills: [
      "Python",
      "FastAPI",
      "REST APIs",
      "Flask",
      "Django",
      "Node.js",
      "TypeScript",
      "SQL",
      "PostgreSQL",
      "Git",
      "AWS (S3, SQS, RDS)",
      "Docker",
      "Kubernetes",
      "CI/CD (GitHub Actions)",
    ],
  },
  {
    title: "Data & ML",
    description: "Vector databases, distributed data processing, deep learning, and classical ML pipelines.",
    iconName: "Database",
    skills: [
      "pgvector",
      "FAISS",
      "Pinecone",
      "ChromaDB",
      "Pandas",
      "NumPy",
      "Apache Spark",
      "scikit-learn",
      "PyTorch",
      "TensorFlow",
      "NLP",
    ],
  },
];

export const educationInfo: EducationInfo = {
  degree: "B.Tech – Artificial Intelligence & Data Science",
  institution: "MES College of Engineering, Kuttippuram",
  university: "APJ Abdul Kalam Technological University",
  period: "2020 – 2024",
  location: "India",
  highlights: [
    "Specialized in Artificial Intelligence, Deep Learning, Data Structures, and Probability & Statistics.",
    "Applied research and engineering implementations across NLP, Machine Learning, and Predictive Analytics.",
    "APJ Abdul Kalam Technological University accredited B.Tech curriculum.",
  ],
};

export const certifications: CertificationItem[] = [
  {
    title: "Generative AI with LangChain & Hugging Face",
    issuer: "Udemy",
    year: "2025",
  },
  {
    title: "Career Essentials in Generative AI",
    issuer: "Microsoft & LinkedIn",
    year: "2024",
  },
];
