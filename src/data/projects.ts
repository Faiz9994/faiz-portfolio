export type ProjectCategory =
  | "AI & GenAI"
  | "Full-Stack"
  | "Research & Experiments";

export interface Project {
  slug: string;
  index: string;
  title: string;
  category: ProjectCategory;
  tagline: string;
  description: string;
  tech: string[];
  features: string[];
  isFlagship: boolean;
  image?: string;
  github?: string;
  demo?: string;
}

export const projects: Project[] = [
  {
    slug: "agentra-ai",
    index: "01",
    title: "Agentra AI",
    category: "AI & GenAI",
    tagline: "AI Agent Workspace",
    description:
      "An AI-powered workspace for creating and interacting with customizable agents, instructions, tools, and memory.",
    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Firebase",
      "LangGraph",
      "MCP",
      "Gemini",
      "Groq",
    ],
    features: [
      "Google authentication",
      "Custom AI agent creation & system instructions",
      "Knowledge-base configuration & tool permissions",
      "Per-user and per-agent memory",
      "LangGraph workflows & MCP tool integration",
    ],
    isFlagship: true,
    image: "/images/agentra-ai.png",
    github: "https://github.com/Faiz9994",
    demo: "https://agentra-ai-iloz.vercel.app/login",
  },
  {
    slug: "synapse-ai",
    index: "02",
    title: "Synapse AI",
    category: "AI & GenAI",
    tagline: "Intelligent Knowledge Workspace",
    description:
      "An interactive notebook that connects notes, web research, and AI-assisted understanding to organize knowledge.",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Drizzle ORM",
      "PostgreSQL",
    ],
    features: [
      "Interactive AI notebook workspace",
      "YouTube video summarization",
      "URL reading & web content extraction",
      "Structured knowledge organization",
    ],
    isFlagship: true,
    image: "/images/synapse-ai.png",
    github: "https://github.com/Faiz9994/Synapse-AI",
    demo: "https://synapse-ai-tau-one.vercel.app/",
  },
  {
    slug: "chatwave",
    index: "03",
    title: "ChatWave",
    category: "Full-Stack",
    tagline: "Real-Time Messaging Application",
    description:
      "A real-time communication platform with account creation, user discovery, and instant messaging.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    features: [
      "User registration & authentication",
      "User discovery",
      "Real-time messaging interface",
    ],
    isFlagship: true,
    image: "/images/chatwave.png",
    github: "https://github.com/Faiz9994",
    demo: "",
  },
  {
    slug: "hirefit-ai",
    index: "04",
    title: "HireFit AI",
    category: "AI & GenAI",
    tagline: "AI Career Preparation Platform",
    description:
      "Analyzes resumes against job descriptions to identify skill gaps, generate interview questions, and build prep plans.",
    tech: ["React", "Node.js", "Gemini API"],
    features: [
      "Resume & job-description analysis",
      "Skill-gap identification",
      "Personalized interview questions",
    ],
    isFlagship: false,
    github: "https://github.com/Faiz9994",
    demo: "",
  },
  {
    slug: "hireconnect",
    index: "05",
    title: "HireConnect / JobFinder",
    category: "Full-Stack",
    tagline: "Internship Project — JP IT Staffing",
    description:
      "A recruitment-oriented application built during a 3-month internship involving job discovery, job data, and email workflows.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    features: [
      "Job discovery & structured job data",
      "Email-related recruitment workflows",
    ],
    isFlagship: false,
    github: "https://github.com/Faiz9994",
    demo: "",
  },
  {
    slug: "snake-species-classification",
    index: "06",
    title: "Snake Species Classification",
    category: "Research & Experiments",
    tagline: "Explainable Deep Learning Research",
    description:
      "Academic research project classifying snake species using CLIP-based image validation, ViT-B/16, and explainable heatmap visualization.",
    tech: ["Python", "CLIP", "ViT-B/16", "Deep Learning"],
    features: [
      "CLIP-based image validation",
      "ViT-B/16 classification pipeline",
      "Explainability & heatmap visualization",
    ],
    isFlagship: false,
    github: "https://github.com/Faiz9994",
    demo: "",
  },
  {
    slug: "expense-tracker",
    index: "07",
    title: "Expense Tracker",
    category: "Full-Stack",
    tagline: "Personal Finance & Budgeting App",
    description:
      "A clean web application for tracking income, daily expenses, and budgeting with instant balance updates.",
    tech: ["React", "JavaScript", "Tailwind CSS"],
    features: [
      "Add & manage income and expenses",
      "Real-time balance calculation",
      "Clean, responsive transaction history",
    ],
    isFlagship: false,
    github: "https://github.com/Faiz9994",
    demo: "https://expense-tracker-iota-opal-znt1te81uu.vercel.app/",
  },
  {
    slug: "github-profile-finder",
    index: "08",
    title: "GitHub Profile Finder",
    category: "Research & Experiments",
    tagline: "Developer Lookup & Stats Tool",
    description:
      "Search any GitHub username to view profile details, repositories, followers, and activity in a clean interface.",
    tech: ["HTML", "CSS", "JavaScript", "GitHub API"],
    features: [
      "Live GitHub username search",
      "Profile summary, repos & follower stats",
      "Direct links to user repositories",
    ],
    isFlagship: false,
    github: "https://github.com/Faiz9994",
    demo: "https://github-profile-finder-beryl-two.vercel.app/",
  },
  {
    slug: "interactive-quiz-app",
    index: "09",
    title: "Interactive Quiz App",
    category: "Research & Experiments",
    tagline: "Frontend Engineering Project",
    description:
      "Browser-based quiz application with multiple technical subjects, difficulty levels, timers, score tracking, and saved preferences.",
    tech: ["HTML", "CSS", "JavaScript", "LocalStorage"],
    features: [
      "Multiple subjects & difficulty levels",
      "Countdown timers & score tracking",
      "Persistent user preferences",
    ],
    isFlagship: false,
    github: "https://github.com/Faiz9994",
    demo: "",
  },
];