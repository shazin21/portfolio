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
const margin = 40;
const contentWidth = pageWidth - margin * 2;

let y = 45;

function checkPage(neededHeight = 40) {
  if (y + neededHeight > 800) {
    doc.addPage();
    y = 45;
  }
}

// Colors
const primaryColor = [15, 23, 42]; // Slate 900
const accentColor = [6, 182, 212]; // Cyan 500
const subColor = [71, 85, 105]; // Slate 600
const darkText = [30, 41, 59]; // Slate 800

// Header: Name
doc.setFont("helvetica", "bold");
doc.setFontSize(22);
doc.setTextColor(...primaryColor);
doc.text("SHAZIN ANSARI", margin, y);
y += 18;

// Subtitle: Role
doc.setFont("helvetica", "bold");
doc.setFontSize(11);
doc.setTextColor(...accentColor);
doc.text("AI Engineer | Generative AI | LLM Applications | RAG | AI Research", margin, y);
y += 16;

// Contact info line
doc.setFont("helvetica", "normal");
doc.setFontSize(9);
doc.setTextColor(...subColor);
const contactLine = "Email: shazinansari1@gmail.com  |  UAE: +971 50 396 0753  |  India (WhatsApp): +91 9895 236 356";
doc.text(contactLine, margin, y);
y += 13;
const linksLine = "LinkedIn: linkedin.com/in/shazinansari  |  GitHub: github.com/shazin21  |  Location: Dubai, UAE & India";
doc.text(linksLine, margin, y);
y += 14;

// Horizontal rule
doc.setDrawColor(226, 232, 240);
doc.setLineWidth(1);
doc.line(margin, y, pageWidth - margin, y);
y += 18;

// Section Helper
function addSectionHeader(title) {
  checkPage(30);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(...primaryColor);
  doc.text(title.toUpperCase(), margin, y);
  y += 5;
  doc.setDrawColor(...accentColor);
  doc.setLineWidth(1.5);
  doc.line(margin, y, margin + 80, y);
  y += 14;
}

// 1. PROFESSIONAL SUMMARY
addSectionHeader("Professional Summary");
doc.setFont("helvetica", "normal");
doc.setFontSize(9);
doc.setTextColor(...darkText);
const summary = "Artificial Intelligence and Data Science engineer with professional experience in production Generative AI, Retrieval-Augmented Generation (RAG), RLHF workflows, prompt engineering, and LLM applications. Hands-on experience developing autonomous agent workflows, evaluating model faithfulness and hallucination rates, and deploying high-throughput AI microservices.";
const summaryLines = doc.splitTextToSize(summary, contentWidth);
doc.text(summaryLines, margin, y);
y += summaryLines.length * 12 + 10;

// 2. EXPERIENCE
addSectionHeader("Professional Experience");

// Experience 1: Togle Labs
checkPage(90);
doc.setFont("helvetica", "bold");
doc.setFontSize(10.5);
doc.setTextColor(...primaryColor);
doc.text("AI Engineer", margin, y);

doc.setFont("helvetica", "normal");
doc.setFontSize(9);
doc.setTextColor(...subColor);
doc.text("August 2026 – Present", pageWidth - margin - doc.getTextWidth("August 2026 – Present"), y);
y += 13;

doc.setFont("helvetica", "bold");
doc.setTextColor(...accentColor);
doc.text("Togle Labs", margin, y);
doc.setFont("helvetica", "normal");
doc.setTextColor(...subColor);
doc.text(" — Dubai, UAE", margin + doc.getTextWidth("Togle Labs"), y);
y += 14;

const toglePoints = [
  "Architected and deployed scalable Generative AI and Large Language Model (LLM) applications for enterprise workflows.",
  "Engineered production Retrieval-Augmented Generation (RAG) systems incorporating dense semantic embeddings, hybrid retrieval, and vector search.",
  "Developed autonomous agentic workflows utilizing structured tool-calling, multi-step reasoning, and deterministic fallback strategies.",
  "Designed and implemented comprehensive evaluation frameworks to monitor model faithfulness, retrieval relevance, hallucination rates, and latency.",
  "Collaborated with cross-functional teams to deploy high-throughput AI microservices using FastAPI and containerized cloud services."
];

doc.setFont("helvetica", "normal");
doc.setFontSize(8.5);
doc.setTextColor(...darkText);

toglePoints.forEach((point) => {
  checkPage(24);
  const bullet = "• ";
  const text = doc.splitTextToSize(point, contentWidth - 14);
  doc.text(bullet, margin + 4, y);
  doc.text(text, margin + 14, y);
  y += text.length * 11 + 3;
});
y += 8;

// Experience 2: Keywords Studios
checkPage(90);
doc.setFont("helvetica", "bold");
doc.setFontSize(10.5);
doc.setTextColor(...primaryColor);
doc.text("Research Associate – AI / Technical Research Associate – Prompt Engineering", margin, y);

doc.setFont("helvetica", "normal");
doc.setFontSize(9);
doc.setTextColor(...subColor);
doc.text("July 2025 – July 2026", pageWidth - margin - doc.getTextWidth("July 2025 – July 2026"), y);
y += 13;

doc.setFont("helvetica", "bold");
doc.setTextColor(...accentColor);
doc.text("Keywords Studios", margin, y);
doc.setFont("helvetica", "normal");
doc.setTextColor(...subColor);
doc.text(" (Amazon Client Engagement) — Bengaluru, India", margin + doc.getTextWidth("Keywords Studios"), y);
y += 14;

const keywordsPoints = [
  "Engineered and experimented with a Retrieval-Augmented Generation (RAG) based chatbot for the client, enabling context-grounded retrieval and reducing hallucinations in domain-specific queries.",
  "Contributed to AI model enhancement and RLHF-related workflows for large language model outputs.",
  "Designed structured and chain-of-thought (CoT) prompts for complex reasoning tasks and model response auditing.",
  "Evaluated AI-generated outputs for relevance, accuracy, safety, and strict instruction adherence.",
  "Collaborated with researchers and operations to improve dataset consistency and prompt response quality."
];

doc.setFont("helvetica", "normal");
doc.setFontSize(8.5);
doc.setTextColor(...darkText);

keywordsPoints.forEach((point) => {
  checkPage(24);
  const bullet = "• ";
  const text = doc.splitTextToSize(point, contentWidth - 14);
  doc.text(bullet, margin + 4, y);
  doc.text(text, margin + 14, y);
  y += text.length * 11 + 3;
});
y += 10;

// 3. TECHNICAL PROJECTS
addSectionHeader("Technical Projects");

const projectsList = [
  {
    name: "DocuMind AI – Intelligent Document Question Answering System",
    category: "Generative AI | RAG | FastAPI | FAISS | Groq API",
    desc: "End-to-end RAG system for multi-page PDF document intelligence. Uses Sentence Transformers for dense vector embeddings, FAISS for sub-millisecond retrieval, and Groq API LLM endpoints for context-grounded responses with exact page-level citations and automated faithfulness evaluation endpoints."
  },
  {
    name: "Resume AI – Retrieval-Augmented Resume Question Answering",
    category: "Generative AI | LangChain | Semantic Search | LangSmith",
    desc: "Interactive semantic question answering system combining LangChain retrieval chains with FAISS indexing. Integrated LangSmith telemetry for tracing prompt runs, token latency, and hallucination evaluation."
  },
  {
    name: "Detectify – Machine Learning-Based Detection System",
    category: "Supervised ML | Scikit-learn | Django | MySQL (92% Accuracy)",
    desc: "Trained a supervised K-Nearest Neighbors classifier achieving 92% validation accuracy. Integrated into a Django web application with MySQL persistence for data logging and user analytics."
  },
  {
    name: "Face Recognition-Based Attendance System",
    category: "Computer Vision | OpenCV | Haar Cascades | LBPH (≈85% Accuracy)",
    desc: "Real-time facial detection and recognition pipeline using OpenCV Haar Cascades and Local Binary Patterns Histograms (LBPH) for automated attendance timestamp logging."
  }
];

projectsList.forEach((proj) => {
  checkPage(42);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(...primaryColor);
  doc.text(proj.name, margin, y);
  y += 11;

  doc.setFont("helvetica", "italic");
  doc.setFontSize(8);
  doc.setTextColor(...accentColor);
  doc.text(proj.category, margin, y);
  y += 10;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(...darkText);
  const pLines = doc.splitTextToSize(proj.desc, contentWidth);
  doc.text(pLines, margin, y);
  y += pLines.length * 10 + 6;
});
y += 6;

// 4. TECHNICAL SKILLS
addSectionHeader("Technical Skills");
const skillGroups = [
  { label: "Generative AI & LLMs", val: "Large Language Models, RAG Architectures, Prompt Engineering, LangChain, RLHF, Embeddings, Faithfulness Eval" },
  { label: "Programming", val: "Python, SQL, JavaScript, TypeScript" },
  { label: "AI & Machine Learning", val: "Scikit-learn, Machine Learning, K-Nearest Neighbors, OpenCV, Computer Vision, Model Evaluation" },
  { label: "Frameworks & Tools", val: "FastAPI, Flask, Django, Streamlit, Next.js, Git, GitHub, LangSmith" },
  { label: "Databases & Vector DBs", val: "FAISS, Vector Databases, MySQL, SQLite" }
];

skillGroups.forEach((sg) => {
  checkPage(18);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(...primaryColor);
  const lbl = `${sg.label}: `;
  doc.text(lbl, margin, y);
  const lblWidth = doc.getTextWidth(lbl);

  doc.setFont("helvetica", "normal");
  doc.setTextColor(...darkText);
  const valLines = doc.splitTextToSize(sg.val, contentWidth - lblWidth);
  doc.text(valLines, margin + lblWidth, y);
  y += valLines.length * 11 + 2;
});
y += 8;

// 5. EDUCATION
addSectionHeader("Education");
checkPage(35);
doc.setFont("helvetica", "bold");
doc.setFontSize(9.5);
doc.setTextColor(...primaryColor);
doc.text("Bachelor of Technology – Artificial Intelligence and Data Science", margin, y);

doc.setFont("helvetica", "normal");
doc.setFontSize(9);
doc.setTextColor(...subColor);
doc.text("2020 – 2024", pageWidth - margin - doc.getTextWidth("2020 – 2024"), y);
y += 12;

doc.setFont("helvetica", "normal");
doc.setFontSize(8.5);
doc.setTextColor(...darkText);
doc.text("MES College of Engineering, Kuttippuram (APJ Abdul Kalam Technological University)  |  CGPA: 6.86", margin, y);

// Output to public directory
const publicDir = path.resolve(__dirname, "..", "public");
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

const outputPath = path.join(publicDir, "Shazin_Ansari_AI_Engineer_Resume.pdf");
const pdfBuffer = Buffer.from(doc.output("arraybuffer"));
fs.writeFileSync(outputPath, pdfBuffer);

console.log(`Successfully generated resume PDF at: ${outputPath} (${pdfBuffer.length} bytes)`);
