export const siteConfig = {
  name: "Shazin Ansari",
  title: "Shazin Ansari – AI Engineer | Agentic AI | LLM Applications & RAG | Python, LangGraph & MCP",
  description:
    "Official portfolio of Shazin Ansari – AI Engineer with 2+ years of experience building production LLM, RAG, and agentic AI applications with LangGraph, LangChain, MCP, FastAPI, LangSmith, Langfuse, and Docker.",
  url: "https://shazinansari.dev", // Production canonical URL placeholder
  ogImage: "https://shazinansari.dev/og-image.png",
  author: "Shazin Ansari",
  keywords: [
    "Shazin Ansari",
    "AI Engineer",
    "Agentic AI",
    "Generative AI",
    "Large Language Models",
    "LLM Applications",
    "Retrieval-Augmented Generation",
    "RAG",
    "LangGraph",
    "LangChain",
    "Model Context Protocol",
    "MCP",
    "LangSmith",
    "Langfuse",
    "Langtrace",
    "pgvector",
    "FAISS",
    "FastAPI",
    "Docker",
    "Kubernetes",
    "AWS",
    "Prompt Engineering",
    "RLHF",
    "Red-Teaming",
    "Togle Labs",
    "Dubai",
    "UAE",
    "Keywords Studios",
    "Amazon Nova Act",
  ],
  socials: {
    github: "https://github.com/shazin21",
    linkedin: "https://www.linkedin.com/in/shazinansari",
    whatsapp: "https://wa.me/971563851299",
    email: "shazinansari1@gmail.com",
  },
  location: "Dubai, UAE • Driving License: Yes",
};

export function generatePersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Shazin Ansari",
    jobTitle: "AI Engineer",
    description:
      "AI Engineer with 2+ years of experience building production LLM, RAG, and agentic AI applications using LangGraph, LangChain, MCP, and FastAPI.",
    url: siteConfig.url,
    telephone: ["+971563851299"],
    sameAs: [siteConfig.socials.linkedin, siteConfig.socials.github, siteConfig.socials.whatsapp],
    knowsAbout: [
      "Agentic AI",
      "Artificial Intelligence",
      "Generative AI",
      "Large Language Models",
      "Retrieval-Augmented Generation (RAG)",
      "Model Context Protocol (MCP)",
      "LangGraph",
      "LangChain",
      "LLM Evaluation & Observability",
      "Red-Teaming",
      "Prompt Engineering",
      "RLHF Workflows",
      "Python",
      "FastAPI",
      "Docker & Kubernetes",
      "AWS",
    ],
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "MES College of Engineering, Kuttippuram",
    },
  };
}

export function generateWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Shazin Ansari – AI Engineer Portfolio",
    url: siteConfig.url,
    description: siteConfig.description,
    author: {
      "@type": "Person",
      name: "Shazin Ansari",
    },
  };
}
