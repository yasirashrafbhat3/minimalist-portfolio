/**
 * ─────────────────────────────────────────────────────────────
 *  YOUR PORTFOLIO CONTENT — edit this file to update the site.
 * ─────────────────────────────────────────────────────────────
 *  Everything you see on the website (name, intro, photo, about,
 *  projects, skills and contact links) comes from this one file.
 *  You never need to touch the design files to change your content.
 */

/* ── 1. Your photo ──────────────────────────────────────────────
 * Leave as `null` to show the placeholder.
 * To add your photo: put the image in the `public/` folder
 * (for example `public/profile.png`) and set:  photo: "/profile.png"
 */
export const profile = {
  name: "Yasir Ashraf Bhat",
  shortName: "Yasir",
  tagline: "Aspiring AI Engineer | B.Tech AIML Student",
  role: "Third-Year B.Tech AI & ML Student",
  institution: "Atria Institute of Technology, Bengaluru",
  intro:
    "Third-year Artificial Intelligence and Machine Learning undergraduate building practical AI applications, RAG systems, REST APIs, and automated data pipelines. Continuously sharpening my engineering skills through hands-on projects and real deployments.",
  photo: "/profile.png" as string | null,
  photoAlt: "Portrait of Yasir Ashraf Bhat",
};

/* ── 2. About ─────────────────────────────────────────────────── */
export const about = {
  heading: "Building practical AI systems, one project at a time.",
  paragraphs: [
    "I'm originally from Srinagar, Kashmir, and currently pursuing a B.Tech in Artificial Intelligence and Machine Learning (2024–2028) at Atria Institute of Technology, Bengaluru.",
    "My hands-on work spans Python, applied machine learning, Generative AI, Retrieval-Augmented Generation (RAG), vector databases, REST APIs, and automated data pipelines—with applications deployed on Render, Vercel, and Cloudflare Workers.",
    "I'm currently seeking internships in AI/ML Engineering, Generative AI, or Data Engineering where I can contribute to real-world systems and learn from strong engineering teams.",
  ],
  facts: [
    { label: "Location", value: "Bengaluru, India (from Kashmir)" },
    { label: "Education", value: "B.Tech AIML · 2024–2028" },
    { label: "College", value: "Atria Institute of Technology" },
    { label: "Schooling", value: "MEI Pampore, Kashmir (2009–2024)" },
    { label: "Focus", value: "AI/ML · GenAI · RAG · Data Pipelines" },
  ],
};

/* ── 3. Projects ────────────────────────────────────────────────
 * To add a project, copy one block { ... } and change the text.
 * status: "In progress" | "Completed" | "Planned" | "Concept"
 * github: paste the repository link, or leave it out if there isn't one.
 */
export type ProjectStatus = "Completed" | "In progress" | "Planned" | "Concept";

export type Project = {
  title: string;
  description: string;
  status: ProjectStatus;
  statusNote?: string;
  tags: string[];
  github?: string;
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    title: "Atria Grand LibraryAI",
    description:
      "Multi-agent RAG library assistant indexing 3,801+ volumes across five libraries with 384-dim embeddings, L2-normalized FAISS IndexFlatIP disk caching, a two-role agentic router (Pandas metadata tools + dense semantic retrieval), and clickable Gemini-grounded book citations with out-of-catalogue guardrails.",
    status: "Completed",
    statusNote:
      "11/11 Pytest tests passing. FastAPI backend deployed on Render & React frontend on Vercel.",
    liveUrl: "https://library-ai-liart.vercel.app/",
    tags: ["Python", "FastAPI", "FAISS", "Gemini API", "React", "Render", "Vercel"],
  },
  {
    title: "Corporate Expense Anomaly Auditor",
    description:
      "End-to-end financial auditing application using K-Means, Isolation Forest, and Local Outlier Factor (LOF) to flag suspicious expenses across 1,005+ records. Includes automated validation, risk scoring, policy checks, downloadable CSV audit reports, and Aria—an AI copilot for natural-language ledger querying.",
    status: "Completed",
    statusNote:
      "40/40 Pytest tests passing. Live dashboard deployed on Render: expense-auditor-dashboard.onrender.com",
    tags: ["Python", "FastAPI", "Scikit-learn", "Pandas", "JavaScript", "Render"],
    github: "https://github.com/yasirashrafbhat3/corporate-expense-anomaly-auditor",
    liveUrl: "https://expense-auditor-dashboard.onrender.com/",
  },
  {
    title: "MiniRAG — Local Knowledge Base Assistant",
    description:
      "Privacy-focused offline RAG pipeline for querying personal documents without external APIs. Combines document ingestion, recursive text chunking, Sentence Transformers embeddings, persistent ChromaDB semantic indexing, and local Llama 3.2 response generation via Ollama.",
    status: "Completed",
    statusNote: "Runs completely locally with Ollama (Llama 3.2) and ChromaDB.",
    tags: ["Python", "Ollama", "Llama 3.2", "Sentence Transformers", "ChromaDB"],
  },
  {
    title: "CleanSlate",
    description:
      "Rule-based Python CLI utility that ingests, validates, and cleans CSV datasets using regex-based Indian mobile number validation, date-format checks, and duplicate email detection, generating cleaned datasets and structured error reports.",
    status: "Completed",
    statusNote: "Validated with 6/6 passing unit tests.",
    tags: ["Python", "Pandas", "Data Validation", "Unit Testing"],
    github: "https://github.com/yasirashrafbhat3/CleanSlate",
  },
  {
    title: "Student Data Pipeline",
    description:
      "Modular Python ETL workflow that extracts, standardizes, and transforms academic student records from CSV files to practise core data engineering fundamentals.",
    status: "In progress",
    statusNote: "Extract and transform stages implemented; MySQL loading and SQL analysis planned.",
    tags: ["Python", "CSV", "ETL"],
    github: "https://github.com/yasirashrafbhat3/student-data-pipeline-project",
  },
];

/* ── 4. Skills (foundational & hands-on via projects) ────────── */
export const skills: { group: string; items: string[] }[] = [
  { group: "Programming Languages", items: ["Python", "SQL", "JavaScript"] },
  {
    group: "AI/ML & Generative AI",
    items: [
      "Scikit-learn",
      "RAG",
      "Agentic Workflows",
      "Gemini API",
      "Ollama",
      "Llama 3.2",
      "Sentence Transformers",
    ],
  },
  {
    group: "Vector Databases & Retrieval",
    items: ["FAISS", "ChromaDB", "Semantic Search", "Vector Embeddings"],
  },
  {
    group: "Backend & Frontend",
    items: ["FastAPI", "REST APIs", "React", "HTML", "CSS"],
  },
  {
    group: "Data Engineering & Analytics",
    items: ["Pandas", "NumPy", "ETL Pipelines", "Data Cleaning", "Data Validation", "Excel"],
  },
  {
    group: "Deployment & Hosting",
    items: ["Render", "Vercel", "Cloudflare Workers"],
  },
  {
    group: "Testing & Developer Tools",
    items: ["Pytest", "Unit Testing", "Git", "GitHub", "VS Code", "Jupyter Notebook"],
  },
];

/* ── 5. Contact ─────────────────────────────────────────────────
 * Leave a value as `null` to show "Coming soon".
 */
export const contact = {
  github: "https://github.com/yasirashrafbhat3" as string | null,
  linkedin: "https://www.linkedin.com/in/yasir-ashraf-bhat-b9196a285/" as string | null,
  email: "bhatyasir5562@gmail.com" as string | null,
};

/* ── Navigation (section ids must match the sections on the page) */
export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
