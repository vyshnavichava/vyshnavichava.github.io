// Verified portfolio data for Vyshnavi Chava
// Grounded strictly in GitHub repositories under https://github.com/vyshnavichava

window.PORTFOLIO_DATA = {
  PROFILE: {
  name: "Vyshnavi Chava",
  monogram: "VC.",
  initials: "VC",
  headline: "AI Researcher, Full-Stack Developer & Cloud Data Engineer",
  tagline:
    "Building rigorous computer vision systems, Model Context Protocol (MCP) platforms, and Azure-backed analytics solutions.",
  university: "SRM University-AP",
  email: "vyshnavi_chava@srmap.edu.in",
  github: "https://github.com/vyshnavichava",
  githubHandle: "@vyshnavichava",
  avatarUrl: "https://avatars.githubusercontent.com/u/204913405?v=4",
  highlights: [
    { value: "10+", label: "GitHub Projects", note: "AI, Full-Stack, Cloud & ML" },
    { value: "79.85%", label: "BUSI Dice Score", note: "SCALE-Former (5-fold CV)" },
    { value: "Azure", label: "Data Internship", note: "Edutrack Analytics Solution" },
    { value: "3", label: "Live Deployments", note: "Vercel & Render Apps" },
  ],
  },

  INTERNSHIP: {
  id: "edutrack",
  role: "Azure Cloud & Data Analytics Intern",
  project: "Edutrack",
  subtitle: "An Azure-based student analytics solution",
  period: "August 2025",
  repoUrl: "https://github.com/vyshnavichava/Edutrack",
  summary:
    "Designed and implemented an end-to-end cloud student analytics platform on Microsoft Azure, unifying student progress tracking, enterprise identity & secret governance, relational database integration, and executive Power BI reporting.",
  tabs: [
    {
      id: "overview",
      label: "Overview & Impact",
      title: "Unified Student Analytics & Progress Tracking",
      description:
        "Built a centralized analytics solution enabling educators and administrators to monitor student academic progress securely across structured relational data stores and visual dashboards.",
      bullets: [
        "Engineered student progress tracking workflows connecting Python analytics scripts directly to cloud-hosted relational databases.",
        "Built executive-ready Power BI visualizations to surface cohort performance trends and student progress metrics.",
        "Packaged and documented reproducible architecture deliverables for end-to-end cloud deployment.",
      ],
    },
    {
      id: "security",
      label: "Cloud & Security",
      title: "Enterprise Identity, Governance & Secret Management",
      description:
        "Implemented cloud-native security controls and data governance practices using core Microsoft Azure security services.",
      bullets: [
        "Configured Role-Based Access Control (RBAC) backed by Azure Active Directory (Azure AD) to enforce least-privilege access.",
        "Managed database credentials and sensitive connection secrets securely through Azure Key Vault.",
        "Integrated Azure Purview for metadata cataloging, lineage visibility, and cloud data governance.",
      ],
    },
    {
      id: "pipeline",
      label: "Data & BI Stack",
      title: "Relational Storage, Databricks & Power BI Integration",
      description:
        "Bridged Python-based data processing with enterprise relational engines and BI tooling.",
      bullets: [
        "Integrated Python pipelines with both Azure SQL Server and MySQL relational databases.",
        "Utilized Azure Databricks, SQL Server Management Studio (SSMS), and VS Code for data transformation and querying.",
        "Modeled curated tables for responsive Power BI reporting and interactive filtering.",
      ],
    },
  ],
  technologies: [
    "Azure SQL",
    "MySQL",
    "Azure Active Directory",
    "RBAC",
    "Azure Key Vault",
    "Azure Purview",
    "Azure Databricks",
    "Python",
    "Power BI",
    "SSMS",
  ],
  },

  PROJECTS: [
  {
    id: "scale-former",
    title: "SCALE-Former",
    subtitle: "Size-Conditioned Adaptive Lesion Extraction Transformer",
    category: "AI & Research",
    year: "2026",
    featured: true,
    shortDesc:
      "Vision Transformer architecture for breast ultrasound tumor segmentation with FiLM size conditioning and duplicate-safe 5-fold validation.",
    fullDesc:
      "SCALE-Former addresses extreme tumor scale variability and benchmark data leakage in breast ultrasound segmentation. Built on a pretrained PVTv2-b1 encoder, it introduces Size-Adaptive Token Pooling Attention (SATPA), a Bottleneck Size Head with identity-initialized FiLM conditioning, and an endogenous Size-Aware Loss—evaluated under a forensic dHash duplicate-safe grouped 5-fold cross-validation protocol across 647 BUSI scans and zero-shot UDIAT generalization.",
    highlights: [
      "Achieved 79.85% pooled 5-fold Dice (71.42% IoU, 96.03% accuracy) on BUSI with 0 empty masks across all 647 scans.",
      "Outperformed the published CMUNeXt baseline by +3.13% Dice (Wilcoxon p = 1.47e-11) and +4.03% Dice on the smallest tumor tercile.",
      "Maintained 78.69% Dice with 0/815 empty masks on external zero-shot UDIAT evaluation (14.08M params, 10.93 GFLOPs on Tesla T4).",
      "Conducted a dHash audit uncovering 166 leaked scans in naive splits (+1.84% artificial Dice inflation) and authored an IEEE conference paper & SRMAP UROP report.",
    ],
    tech: ["PyTorch", "Python", "Vision Transformer", "FiLM Conditioning", "Jupyter Notebook", "LaTeX"],
    repoUrl: "https://github.com/vyshnavichava/SCALE-Former",
    liveUrl: "https://scale-former.vercel.app",
    extraUrl: "https://vyshnavichava.github.io/SCALE-Former/",
    extraLabel: "Research Mirror",
    metrics: [
      { label: "Pooled Dice (BUSI)", value: "79.85%" },
      { label: "Zero-Shot UDIAT", value: "78.69%" },
      { label: "Empty Masks", value: "0 / 815" },
    ],
  },
  {
    id: "sopflow",
    title: "SOPFlow",
    subtitle: "Remote MCP Server & SaaS Checklist Platform",
    category: "Full-Stack & MCP",
    year: "2026",
    featured: true,
    shortDesc:
      "SaaS platform turning Claude conversations into persistent Standard Operating Procedures via a remote OAuth 2.1 MCP server.",
    fullDesc:
      "SOPFlow enables users to generate structured Standard Operating Procedures directly inside Claude via a remote Model Context Protocol (MCP) server, refine them in a full-stack web dashboard, and publish shareable interactive checklists with live completion tracking—without embedding external AI keys.",
    highlights: [
      "Implemented a genuine remote Streamable HTTP MCP server (/mcp) using the official @modelcontextprotocol/sdk exposing create_sop, list_sops, get_sop, and update_sop.",
      "Built full OAuth 2.1 authentication compliant with RFC 9728, RFC 8414, RFC 7591 Dynamic Client Registration, and PKCE S256.",
      "Architected a single-service Express + TypeScript backend serving REST endpoints, MCP transport, and a React 19 + Tailwind CSS frontend.",
      "Supported PostgreSQL in production with automatic built-in Node SQLite (node:sqlite) fallback for zero-config local execution.",
    ],
    tech: ["TypeScript", "React 19", "Node.js", "Express", "MCP SDK", "OAuth 2.1", "PostgreSQL", "Tailwind CSS"],
    repoUrl: "https://github.com/vyshnavichava/sopflow",
    liveUrl: null,
    metrics: [
      { label: "MCP Tools", value: "4 Tools" },
      { label: "Auth Standard", value: "OAuth 2.1" },
      { label: "Primary Lang", value: "TypeScript" },
    ],
  },
  {
    id: "edureach-platform",
    title: "EduReach Platform",
    subtitle: "RAG-Powered College Guidance & Voice Outreach App",
    category: "Full-Stack & MCP",
    year: "2026",
    featured: true,
    shortDesc:
      "Full-stack college guidance platform featuring RAG knowledge chat via Google Generative AI embeddings and Vapi outbound calling.",
    fullDesc:
      "EduReach is a modern college and admission guidance application pairing a responsive React 19 + TypeScript client with an Express/MongoDB backend. It integrates LangChain RAG retrieval, Google Generative AI embeddings, user authentication, and automated outbound calling via Vapi.",
    highlights: [
      "Built a full-stack TypeScript architecture with React 19, Vite, Tailwind CSS, Express.js, and MongoDB/Mongoose.",
      "Implemented automated knowledge-base ingestion and RAG chat retrieval powered by LangChain and Google Generative AI embeddings.",
      "Integrated JWT-based user authentication, course discovery workflows, and Vapi outbound calling with graceful development fallback.",
    ],
    tech: ["React 19", "TypeScript", "Express.js", "MongoDB", "LangChain", "Google GenAI", "Vapi", "Tailwind CSS"],
    repoUrl: "https://github.com/vyshnavichava/edureach-platform",
    liveUrl: "https://edureach-platform-five.vercel.app",
    metrics: [
      { label: "Architecture", value: "MERN + TS" },
      { label: "AI Pipeline", value: "LangChain RAG" },
      { label: "Deployment", value: "Vercel" },
    ],
  },
  {
    id: "medicinal-plant-vit",
    title: "MedicinalPlantViT",
    subtitle: "Vision Transformer Leaf Classifier & Botanical Dashboard",
    category: "AI & Research",
    year: "2026",
    featured: true,
    shortDesc:
      "Streamlit computer vision app classifying medicinal plant species from leaf images using a fine-tuned Vision Transformer (ViT).",
    fullDesc:
      "MedicinalPlantViT provides an interactive botanical recognition dashboard powered by PyTorch and Vision Transformers. Users upload leaf images to receive species predictions, confidence metrics, top-3 probabilities, and structured medicinal usage and cultivation guides.",
    highlights: [
      "Fine-tuned a Vision Transformer (ViT) classifier on the curated Herbify-Dataset across medicinal plant species.",
      "Built modular training, evaluation, label encoding, and inference pipelines in Python and PyTorch.",
      "Created a responsive Streamlit dashboard displaying scientific/common names, prediction latency, top-3 classes, and expandable botanical uses.",
    ],
    tech: ["Python", "PyTorch", "Vision Transformer", "Streamlit", "scikit-learn", "Pandas", "NumPy"],
    repoUrl: "https://github.com/vyshnavichava/MedicinalPlantViT",
    liveUrl: null,
    metrics: [
      { label: "Backbone", value: "ViT" },
      { label: "Interface", value: "Streamlit" },
      { label: "Output", value: "Top-3 + Uses" },
    ],
  },
  {
    id: "open-webui",
    title: "Open-WebUI",
    subtitle: "Next.js 15 Conversational AI Workspace",
    category: "Full-Stack & MCP",
    year: "2026",
    featured: false,
    shortDesc:
      "Modern Next.js 15 & React 19 conversational AI interface integrating Vercel AI SDK, Groq SDK, Clerk auth, and MongoDB.",
    fullDesc:
      "A full-featured conversational web interface built on Next.js 15 (Turbopack) and React 19, combining low-latency LLM streaming with Clerk authentication, Redis caching, cloud media uploads, and persistent MongoDB chat storage.",
    highlights: [
      "Integrated Vercel AI SDK and Groq SDK with token counting utilities (gpt-tokenizer) for responsive streaming chat.",
      "Implemented authentication with Clerk, persistent storage via Mongoose/MongoDB, and caching with IORedis.",
      "Added cloud media upload workflows via Uploadcare and Cloudinary styled with Tailwind CSS v4.",
    ],
    tech: ["Next.js 15", "React 19", "JavaScript", "Tailwind CSS 4", "Clerk", "Groq SDK", "MongoDB", "Redis"],
    repoUrl: "https://github.com/vyshnavichava/Open-WebUI",
    liveUrl: null,
    metrics: [
      { label: "Framework", value: "Next.js 15" },
      { label: "Inference", value: "Groq + AI SDK" },
      { label: "Auth", value: "Clerk" },
    ],
  },
  {
    id: "fertilizer-recommendation",
    title: "Fertilizer Recommendation System",
    subtitle: "Precision Agriculture ML Web App",
    category: "Machine Learning",
    year: "2026",
    featured: false,
    shortDesc:
      "Flask ML web app predicting optimal fertilizers from soil nutrients (N, P, K), crop type, and environmental conditions.",
    fullDesc:
      "A precision-agriculture decision support web application trained on soil and crop parameters—Nitrogen, Potassium, Phosphorous, temperature, humidity, moisture, soil type, and crop type—delivering instant fertilizer recommendations with confidence scores.",
    highlights: [
      "Benchmarked Decision Tree (100%), Random Forest (95%), Logistic Regression (90%), and KNN (60%) classifiers on the Kaggle Fertilizer Prediction dataset.",
      "Built modular training and inference scripts paired with a responsive Flask + Bootstrap 5 web interface.",
      "Deployed publicly on Render for live browser-based agronomic predictions.",
    ],
    tech: ["Python", "Flask", "Scikit-learn", "Pandas", "NumPy", "Bootstrap 5"],
    repoUrl: "https://github.com/vyshnavichava/Fertilizer-Recommendation-System",
    liveUrl: "https://fertilizer-recommendation-system-7moh.onrender.com",
    metrics: [
      { label: "Top Accuracy", value: "100% (DT)" },
      { label: "Features", value: "8 Inputs" },
      { label: "Deployment", value: "Render" },
    ],
  },
  {
    id: "fraud-detection",
    title: "Online Payment Fraud Detection",
    subtitle: "Financial Anomaly Classification Pipeline",
    category: "Machine Learning",
    year: "2026",
    featured: false,
    shortDesc:
      "Supervised machine learning classification workflow designed to identify fraudulent online payment transactions.",
    fullDesc:
      "An applied machine learning project focused on analyzing digital payment attributes and transaction patterns to detect anomalous and fraudulent payment activity.",
    highlights: [
      "Structured feature preprocessing and supervised classification workflows for imbalanced financial transaction data.",
      "Packaged project code and model evaluation notebooks for reproducible execution.",
    ],
    tech: ["Python", "Machine Learning", "Data Preprocessing"],
    repoUrl: "https://github.com/vyshnavichava/online-payment-fraud-detection-using-ml",
    liveUrl: null,
  },
  {
    id: "online-voting-system",
    title: "Online Voting System",
    subtitle: "PHP & MySQL Electronic Ballot Application",
    category: "Web Development",
    year: "2026",
    featured: false,
    shortDesc:
      "Database-backed electronic voting portal developed with PHP and MySQL for voter verification and ballot tallying.",
    fullDesc:
      "A classic server-rendered web application engineered with PHP and MySQL to manage voter registration, authentication, candidate listings, and real-time vote recording.",
    highlights: [
      "Designed relational MySQL schemas to track voters, candidates, and single-vote integrity.",
      "Implemented PHP server-side form handling and session-driven voting workflows.",
    ],
    tech: ["PHP", "MySQL", "HTML", "CSS"],
    repoUrl: "https://github.com/vyshnavichava/Online-voting-system",
    liveUrl: null,
  },
  {
    id: "disney-movies-website",
    title: "Disney Movies Showcase",
    subtitle: "Responsive Frontend & Themeable Catalog",
    category: "Web Development",
    year: "2025",
    featured: false,
    shortDesc:
      "Interactive HTML/CSS/JS catalog featuring scroll-adaptive navigation, real-time search filtering, and dark/light mode.",
    fullDesc:
      "A responsive web experience showcasing classic UI engineering fundamentals: a fixed scroll-resizing navigation bar, animated hero section, instant case-insensitive title search, and one-click dark/light theme switching.",
    highlights: [
      "Built dynamic scroll-responsive navigation and animated full-screen hero typography.",
      "Implemented client-side real-time case-insensitive filtering and full dark/light CSS theme toggling.",
    ],
    tech: ["HTML5", "CSS3", "JavaScript"],
    repoUrl: "https://github.com/vyshnavichava/disney-Movies-website",
    liveUrl: null,
  },
  {
    id: "counter-app",
    title: "Interactive Counter Utility",
    subtitle: "DOM State & Bootstrap Micro-App",
    category: "Web Development",
    year: "2025",
    featured: false,
    shortDesc:
      "Clean JavaScript DOM state management utility with increment, decrement, and reset controls styled with Bootstrap.",
    fullDesc:
      "A lightweight frontend utility demonstrating crisp DOM manipulation, responsive flex alignment with Bootstrap, and accessible state reset controls.",
    highlights: [
      "Implemented clean event-driven state updates and color-coded value feedback in vanilla JavaScript.",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    repoUrl: "https://github.com/vyshnavichava/counter",
    liveUrl: null,
  },
  ],

  SKILL_CATEGORIES: [
  {
    id: "ai-ml",
    name: "AI, Deep Learning & ML",
    summary: "Computer vision transformers, medical segmentation, RAG pipelines, and classical ML.",
    skills: [
      { name: "PyTorch", projects: ["SCALE-Former", "MedicinalPlantViT"] },
      { name: "Vision Transformers (ViT / PVTv2)", projects: ["SCALE-Former", "MedicinalPlantViT"] },
      { name: "Scikit-learn", projects: ["Fertilizer Recommendation System", "MedicinalPlantViT"] },
      { name: "LangChain & RAG", projects: ["EduReach Platform"] },
      { name: "Google Generative AI", projects: ["EduReach Platform"] },
      { name: "Pandas & NumPy", projects: ["Fertilizer Recommendation System", "MedicinalPlantViT"] },
      { name: "Medical Image Segmentation", projects: ["SCALE-Former"] },
      { name: "Model Context Protocol (MCP)", projects: ["SOPFlow"] },
    ],
  },
  {
    id: "fullstack",
    name: "Full-Stack & Web Engineering",
    summary: "Modern TypeScript frontends, Node/Express APIs, OAuth 2.1, and responsive UI systems.",
    skills: [
      { name: "TypeScript", projects: ["SOPFlow", "EduReach Platform"] },
      { name: "React 19", projects: ["SOPFlow", "EduReach Platform", "Open-WebUI"] },
      { name: "Next.js 15", projects: ["Open-WebUI"] },
      { name: "Node.js & Express", projects: ["SOPFlow", "EduReach Platform"] },
      { name: "Tailwind CSS", projects: ["SOPFlow", "EduReach Platform", "Open-WebUI"] },
      { name: "Flask & Streamlit", projects: ["Fertilizer Recommendation System", "MedicinalPlantViT"] },
      { name: "HTML5 / CSS3 / JS", projects: ["Disney Movies Showcase", "Interactive Counter Utility", "Open-WebUI"] },
      { name: "PHP", projects: ["Online Voting System"] },
    ],
  },
  {
    id: "cloud-data",
    name: "Cloud, Data & Databases",
    summary: "Microsoft Azure analytics, enterprise security, SQL/NoSQL modeling, and BI.",
    skills: [
      { name: "Microsoft Azure (AD, RBAC, Key Vault)", projects: ["Edutrack"] },
      { name: "Azure Purview & Databricks", projects: ["Edutrack"] },
      { name: "Azure SQL & SQL Server (SSMS)", projects: ["Edutrack"] },
      { name: "Power BI", projects: ["Edutrack"] },
      { name: "PostgreSQL & SQLite", projects: ["SOPFlow"] },
      { name: "MongoDB & Mongoose", projects: ["EduReach Platform", "Open-WebUI"] },
      { name: "MySQL", projects: ["Edutrack", "Online Voting System"] },
      { name: "Redis (IORedis)", projects: ["Open-WebUI"] },
    ],
  },
  {
    id: "languages-tools",
    name: "Languages, Auth & Research Tools",
    summary: "Core programming languages, security protocols, and academic publication workflows.",
    skills: [
      { name: "Python", projects: ["SCALE-Former", "Edutrack", "MedicinalPlantViT", "Fertilizer Recommendation System"] },
      { name: "SQL", projects: ["Edutrack", "Online Voting System", "SOPFlow"] },
      { name: "OAuth 2.1 / PKCE / Clerk / JWT", projects: ["SOPFlow", "Open-WebUI", "EduReach Platform"] },
      { name: "LaTeX & IEEE Research Writing", projects: ["SCALE-Former"] },
      { name: "Git, GitHub & Vercel / Render", projects: ["SCALE-Former", "EduReach Platform", "SOPFlow"] },
      { name: "VS Code & Jupyter", projects: ["Edutrack", "SCALE-Former"] },
    ],
  },
  ],
};
