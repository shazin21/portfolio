import { jsPDF } from "jspdf";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const doc = new jsPDF({
  orientation: "portrait",
  unit: "pt",
  format: "a4",
});

// A4 dimensions in pt: 595.28 x 841.89
const pageWidth = 595.28;
const margin = 34;
const contentWidth = pageWidth - margin * 2;

let y = 34;

function checkPage(neededHeight = 30) {
  if (y + neededHeight > 812) {
    doc.addPage();
    y = 36;
  }
}

// Colors
const primaryColor = [15, 23, 42]; // Slate 900
const accentColor = [6, 182, 212]; // Cyan 500
const subColor = [71, 85, 105]; // Slate 600
const darkText = [30, 41, 59]; // Slate 800

// Header: Name (centered to match resume layout)
doc.setFont("helvetica", "bold");
doc.setFontSize(19);
doc.setTextColor(...primaryColor);
doc.text("SHAZIN ANSARI", pageWidth / 2, y, { align: "center" });
y += 14;

// Subtitle: Role
doc.setFont("helvetica", "bold");
doc.setFontSize(9.5);
doc.setTextColor(...accentColor);
doc.text(
  "AI Engineer | Agentic AI, LLM Applications & RAG | Python, LangGraph & MCP",
  pageWidth / 2,
  y,
  { align: "center" }
);
y += 12;

// Location & Driving License
doc.setFont("helvetica", "normal");
doc.setFontSize(8.5);
doc.setTextColor(...subColor);
doc.text("Dubai, UAE  |  Driving License: Yes", pageWidth / 2, y, { align: "center" });
y += 11;

// Contact info line
const contactLine =
  "shazinansari1@gmail.com  |  +971563851299  |  linkedin.com/in/shazinansari  |  github.com/shazin21";
doc.text(contactLine, pageWidth / 2, y, { align: "center" });
y += 10;

// Horizontal rule
doc.setDrawColor(226, 232, 240);
doc.setLineWidth(0.8);
doc.line(margin, y, pageWidth - margin, y);
y += 13;

// Section Helper
function addSectionHeader(title) {
  checkPage(24);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(...primaryColor);
  doc.text(title, margin, y);
  y += 3.5;
  doc.setDrawColor(...accentColor);
  doc.setLineWidth(1);
  doc.line(margin, y, pageWidth - margin, y);
  y += 11;
}

// 1. PROFESSIONAL SUMMARY
addSectionHeader("Professional Summary");
doc.setFont("helvetica", "normal");
doc.setFontSize(8);
doc.setTextColor(...darkText);
const summary =
  "AI Engineer with 2+ years of experience building production LLM, RAG, and agentic AI applications. Built RAG systems and multi-agent workflows (LangChain, LangGraph) with tool use, Model Context Protocol (MCP), guardrails, and human-in-the-loop review, exposed via FastAPI and integrated with LLM APIs (Anthropic, Groq). Experienced in LLM evaluation and observability (LangSmith, Langfuse, Langtrace) and deployment with Docker, Kubernetes, AWS, and CI/CD. Red-teamed agentic AI outputs for Amazon's Nova Act. Owns delivery end to end, from prototype to deployment and monitoring.";
const summaryLines = doc.splitTextToSize(summary, contentWidth);
doc.text(summaryLines, margin, y);
y += summaryLines.length * 9.8 + 7;

// 2. TECHNICAL SKILLS
addSectionHeader("Technical Skills");
const skillGroups = [
  {
    label: "Agentic AI",
    val: "LangGraph, LangChain, LlamaIndex, AI Agents, Multi-Agent Systems, Tool Use, Model Context Protocol (MCP), Guardrails, Human-in-the-Loop",
  },
  {
    label: "LLMs & RAG",
    val: "Generative AI, Prompt Engineering, Structured Outputs, RAG Architectures, Embeddings, Vector Search, Hybrid Retrieval, Chunking Strategy, Fine-Tuning, Anthropic (Claude), Llama (Groq, Ollama, vLLM), Hugging Face",
  },
  {
    label: "Evaluation & Observability",
    val: "LangSmith, Langfuse, Langtrace, LLM Evaluation, Hallucination Detection, Faithfulness Scoring, Latency Benchmarking, Red-Teaming",
  },
  {
    label: "Backend & Cloud",
    val: "Python, FastAPI, REST APIs, Flask, Django, Node.js, TypeScript, SQL, PostgreSQL, Git, AWS (S3, SQS, RDS), Docker, Kubernetes, CI/CD (GitHub Actions)",
  },
  {
    label: "Data & ML",
    val: "pgvector, FAISS, Pinecone, ChromaDB, Pandas, NumPy, Apache Spark, scikit-learn, PyTorch, TensorFlow, NLP",
  },
];

skillGroups.forEach((sg) => {
  checkPage(16);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.8);
  doc.setTextColor(...primaryColor);
  const lbl = `• ${sg.label}: `;
  doc.text(lbl, margin + 2, y);
  const lblWidth = doc.getTextWidth(lbl);

  doc.setFont("helvetica", "normal");
  doc.setTextColor(...darkText);
  const valLines = doc.splitTextToSize(sg.val, contentWidth - lblWidth - 4);
  doc.text(valLines, margin + 2 + lblWidth, y);
  y += valLines.length * 9.5 + 1.5;
});
y += 6;

// 3. EXPERIENCE
addSectionHeader("Experience");

const experienceItems = [
  {
    title: "AI Engineer",
    duration: "Jul 2026 – Present",
    company: "Togle Labs (Remote)",
    location: "Dubai, UAE",
    bullets: [
      "Built and productionized a RAG-based LLM application covering document ingestion, chunking, embeddings, vector search, and grounded answer generation.",
      "Maintained Langtrace for LLM observability, tracing retrieval and generation calls to diagnose quality regressions, latency, and failures.",
    ],
  },
  {
    title: "Technical Research Associate – AI",
    duration: "Oct 2025 – Jun 2026",
    company: "Keywords Studios (Amazon client)",
    location: "Bengaluru, India",
    bullets: [
      "Worked on a RAG-based chatbot deployed on a web page: retrieval-grounded answers, hallucination and faithfulness checks, and prompt refinement.",
      "Evaluated and red-teamed agentic AI and multimodal LLM outputs (including Amazon's Nova Act) for task success, grounding, and safety; documented multi-step agent and tool-use failure modes.",
      "Escalated systematic edge cases to ML engineers; contributed to RLHF-style preference ranking; led task allocation and quality reviews for a team of 4 AI researchers.",
    ],
  },
  {
    title: "AI Research Associate",
    duration: "Jul 2025 – Sep 2025",
    company: "Keywords Studios",
    location: "Bengaluru, India",
    bullets: [
      "Evaluated LLM and multimodal outputs for instruction adherence, factual consistency, and relevance using prompt engineering and error analysis.",
    ],
  },
  {
    title: "Data Science with AI Intern",
    duration: "Jun 2024 – May 2025",
    company: "Loopgen Technologies (formerly Future Optima IT Solutions)",
    location: "Kochi, India",
    bullets: [
      "Built decision tree and random forest classifiers reaching 85%+ accuracy; performed EDA, feature engineering, and cross-validation in Python (Pandas, NumPy, scikit-learn).",
    ],
  },
];

experienceItems.forEach((exp) => {
  checkPage(36);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.8);
  doc.setTextColor(...primaryColor);
  doc.text(exp.title, margin, y);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...subColor);
  doc.text(exp.duration, pageWidth - margin, y, { align: "right" });
  y += 10;

  doc.setFont("helvetica", "italic");
  doc.setFontSize(8);
  doc.setTextColor(...accentColor);
  doc.text(exp.company, margin, y);

  doc.setTextColor(...subColor);
  doc.text(exp.location, pageWidth - margin, y, { align: "right" });
  y += 10;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.8);
  doc.setTextColor(...darkText);

  exp.bullets.forEach((point) => {
    checkPage(16);
    const text = doc.splitTextToSize(point, contentWidth - 14);
    doc.text("•", margin + 4, y);
    doc.text(text, margin + 13, y);
    y += text.length * 9.5 + 1.5;
  });
  y += 4;
});
y += 3;

// 4. PROJECTS
addSectionHeader("Projects");

const projectsList = [
  {
    name: "MCP-Enabled Agentic Assistant with Evaluation",
    tech: "Python, MCP, LangGraph, Claude, Langfuse",
    bullets: [
      "Built an MCP server (document search, quote calculation, human approval) consumed by a LangGraph tool-calling agent; added refusal-on-missing-evidence guardrails and a human approval gate for large orders.",
      "Traced runs in Langfuse and built an evaluation harness measuring pass rate, tool-selection accuracy, and latency.",
    ],
  },
  {
    name: "DocuMind AI – RAG-Based PDF Q&A Service",
    tech: "Python, FastAPI, LangChain, LangSmith, pgvector, Streamlit, Docker",
    bullets: [
      "Built a LangChain RAG pipeline with pgvector dense retrieval, keyword retrieval with rank fusion, source citations, and insufficient-evidence handling.",
      "Exposed ingestion, query, and evaluation as FastAPI endpoints with LangSmith tracing; containerised with Docker and added a Streamlit UI.",
    ],
  },
  {
    name: "Mental Health Support Chatbot",
    tech: "Flask, NLP, REST API, Python",
    bullets: [
      "Deployed an NLP Flask chatbot with semantic intent matching via REST API; 85% query understanding accuracy across 50+ users.",
    ],
  },
  {
    name: "Multi-Disease Prediction System",
    tech: "Django, scikit-learn, PyTorch, Python",
    bullets: [
      "Built a multi-class disease prediction system with k-fold cross-validation, deployed via Django; 80% accuracy, 80% precision, 88% recall.",
    ],
  },
];

projectsList.forEach((proj) => {
  checkPage(28);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(...primaryColor);
  const titleText = `${proj.name} | `;
  doc.text(titleText, margin, y);
  const titleWidth = doc.getTextWidth(titleText);

  doc.setFont("helvetica", "italic");
  doc.setFontSize(8);
  doc.setTextColor(...accentColor);
  doc.text(proj.tech, margin + titleWidth, y);
  y += 10;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.8);
  doc.setTextColor(...darkText);

  proj.bullets.forEach((point) => {
    checkPage(16);
    const text = doc.splitTextToSize(point, contentWidth - 14);
    doc.text("•", margin + 4, y);
    doc.text(text, margin + 13, y);
    y += text.length * 9.5 + 1.5;
  });
  y += 3;
});
y += 3;

// 5. EDUCATION
addSectionHeader("Education");
checkPage(24);
doc.setFont("helvetica", "bold");
doc.setFontSize(8.5);
doc.setTextColor(...primaryColor);
doc.text("B.Tech – Artificial Intelligence & Data Science", margin, y);

doc.setFont("helvetica", "bold");
doc.setFontSize(8);
doc.setTextColor(...subColor);
doc.text("2020 – 2024", pageWidth - margin, y, { align: "right" });
y += 10;

doc.setFont("helvetica", "italic");
doc.setFontSize(8);
doc.setTextColor(...darkText);
doc.text("MES College of Engineering, Kuttipuram (APJ Abdul Kalam Technological University)", margin, y);

doc.setTextColor(...subColor);
doc.text("India", pageWidth - margin, y, { align: "right" });
y += 13;

// 6. CERTIFICATIONS
addSectionHeader("Certifications");
checkPage(18);
doc.setFont("helvetica", "normal");
doc.setFontSize(8);
doc.setTextColor(...darkText);
doc.text(
  "Generative AI with LangChain & Hugging Face, Udemy (2025)   |   Career Essentials in Generative AI, Microsoft & LinkedIn (2024)",
  margin,
  y
);

// Output to public directory
const publicDir = path.resolve(__dirname, "..", "public");
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

const outputPath = path.join(publicDir, "Shazin_Ansari_AI_Engineer_Resume.pdf");
const pdfBuffer = Buffer.from(doc.output("arraybuffer"));
fs.writeFileSync(outputPath, pdfBuffer);

console.log(`Successfully generated resume PDF at: ${outputPath} (${pdfBuffer.length} bytes)`);
