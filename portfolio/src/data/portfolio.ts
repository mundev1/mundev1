export type ProjectCategory = "All" | "Full-Stack" | "AI / ML" | "Systems";

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: Exclude<ProjectCategory, "All">;
  techStack: string[];
  highlights: string[];
  repoUrl: string;
  liveUrl?: string;
  featured: boolean;
  stars?: number;
}

export interface ExperienceItem {
  role: string;
  company: string;
  type: string;
  period: string;
  duration: string;
  location: string;
  workMode: string;
  domain: string;
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  items: { name: string; context?: string }[];
}

export const PROFILE = {
  name: "Mundev Anuj Tomar",
  shortName: "Mundev",
  handle: "mundev1",
  role: "Full-Stack & Backend Software Engineer",
  headline: "Java · Python · C++ · Spring Boot · AI/ML",
  location: "India",
  availability: "Open to Opportunities",
  bio: "Building clean, performant, and maintainable software across the stack — from Spring Boot APIs and ML inference pipelines to C++17 game engines.",
  philosophy:
    "Writing clean, performant, and maintainable software from low-level systems to full-stack products.",
  avatarPath: "/avatar.png",
  links: {
    github: "https://github.com/mundev1",
    linkedin: "https://www.linkedin.com/in/mundev-anuj-tomar-940342326/",
    email: "", // Optional: add your email here anytime
  },
  interests: [
    "Distributed Systems",
    "Cloud Architectures",
    "Machine Learning",
    "Game Engines",
  ],
  spokenLanguages: [
    { name: "English", level: "Native or bilingual proficiency" },
    { name: "Hindi", level: "Native or bilingual proficiency" },
  ],
  stats: [
    { label: "Public Repositories", value: "12" },
    { label: "Live Deployments", value: "2" },
    { label: "Core Stack", value: "Java / Python / C++" },
    { label: "Focus", value: "Backend & AI" },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Artificial Intelligence Intern",
    company: "Nishchit",
    type: "Internship",
    period: "Jun 2026 – Aug 2026",
    duration: "3 mos",
    location: "India",
    workMode: "Remote",
    domain: "Artificial Intelligence",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "ms-admission-assistant",
    title: "MS Admissions Matrix Engine",
    tagline: "Cross-border graduate program compatibility & scoring platform",
    description:
      "Full-stack decision-support engine that evaluates academic profiles against global Master's programs across the US, Canada, Europe, and Japan using a Spring Boot 3 REST API and automated Python web scrapers.",
    category: "Full-Stack",
    techStack: ["Java 17", "Spring Boot 3", "Python", "MySQL", "Selenium", "Docker"],
    highlights: [
      "Idempotent REST API & compatibility scoring engine",
      "BeautifulSoup + Selenium data collection pipeline",
      "Zero-build HTML/CSS/JS analytics dashboard",
    ],
    repoUrl: "https://github.com/mundev1/ms-admission-assistant",
    liveUrl: "https://ms-admissions-assistant.vercel.app",
    featured: true,
    stars: 1,
  },
  {
    id: "cubecraft-bedrock-hub",
    title: "CubeCraft Bedrock Community Hub",
    tagline: "Dark-themed stats, leaderboards & clips platform for Minecraft Bedrock",
    description:
      "Community web platform synchronized with official CubeCraft Bedrock leaderboards, featuring 3D player skin podiums, live gamertag search, Medal clips hub, bundles, and player encounters.",
    category: "Full-Stack",
    techStack: ["Python", "JavaScript", "HTML5", "CSS3", "Docker"],
    highlights: [
      "39 game mode leaderboards across 800+ competitors",
      "Top-3 podiums with official 3D CubeCraft skin renders",
      "Playable Medal & community clips feed",
    ],
    repoUrl: "https://github.com/mundev1/cubecraft-bedrock-hub",
    liveUrl: "https://cubecraft-bedrock-hub.vercel.app",
    featured: true,
  },
  {
    id: "chest-disease-prediction",
    title: "Chest Disease Classification",
    tagline: "End-to-end deep learning pipeline for chest X-ray diagnostics",
    description:
      "Deep learning web application that classifies chest X-ray scans using a TensorFlow/Keras CNN model, paired with modular training, MLflow experiment tracking, DVC versioning, and a Flask inference UI.",
    category: "AI / ML",
    techStack: ["Python", "TensorFlow", "Keras", "Flask", "MLflow", "DVC", "Docker"],
    highlights: [
      "Browser-based X-ray upload & instant inference API",
      "MLflow experiment tracking & DVC pipeline versioning",
      "Containerized deployment with Docker Compose",
    ],
    repoUrl: "https://github.com/mundev1/chest-disease-prediction",
    featured: true,
  },
  {
    id: "tetrix",
    title: "Tetrix",
    tagline: "Classic 10×20 Tetris game engine built from scratch in modern C++17",
    description:
      "Terminal-rendered Tetris engine powered by C++17 and ncurses, engineered with SRS-style wall kicks, ghost piece projection, hold queue mechanics, and Nintendo-style progressive level scoring.",
    category: "Systems",
    techStack: ["C++17", "ncurses", "Makefile", "ANSI Colors"],
    highlights: [
      "All 7 standard tetrominoes with SRS-like wall kicks",
      "Ghost landing preview, piece hold & hard/soft drop",
      "Progressive speed scaling every 10 cleared lines",
    ],
    repoUrl: "https://github.com/mundev1/tetrix",
    featured: true,
  },
  {
    id: "digital-wardrobe",
    title: "Digital Wardrobe",
    tagline: "Offline-first personal closet organizer & interactive outfit builder",
    description:
      "Client-side styling studio built with vanilla JavaScript, HTML5, and CSS3. Catalogs clothing with photo uploads, color swatches, real-time filtering, lookbook saving, and weather-aware layering suggestions.",
    category: "Full-Stack",
    techStack: ["JavaScript", "HTML5", "CSS3", "localStorage"],
    highlights: [
      "Interactive outfit composition canvas & saved lookbook",
      "100% browser-local & privacy-first (no server required)",
    ],
    repoUrl: "https://github.com/mundev1/digital-wadrobe",
    featured: false,
  },
  {
    id: "carprice",
    title: "Car Price Prediction",
    tagline: "Used vehicle valuation pipeline using Linear Regression & Scikit-Learn",
    description:
      "End-to-end regression workflow featuring dataset cleaning, outlier filtering, exploratory data analysis visualizations, one-hot encoding, and serialized Pickle inference.",
    category: "AI / ML",
    techStack: ["Python", "Scikit-Learn", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    highlights: [
      "Multi-feature EDA & one-hot feature engineering",
      "R² evaluated Linear Regression model",
    ],
    repoUrl: "https://github.com/mundev1/carprice",
    featured: false,
  },
  {
    id: "diabetes",
    title: "Diabetes Risk Classifier",
    tagline: "Medical attribute classification using Support Vector Machines",
    description:
      "Supervised classification pipeline trained on the Pima Indians Diabetes dataset with feature standardization, train-test validation, and SVM inference.",
    category: "AI / ML",
    techStack: ["Python", "Scikit-Learn", "SVM", "Pandas", "NumPy"],
    highlights: [
      "Standardized clinical feature preprocessing",
      "SVM binary classifier for patient risk prediction",
    ],
    repoUrl: "https://github.com/mundev1/diabetes",
    featured: false,
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Languages",
    subtitle: "Core programming & query languages",
    items: [
      { name: "Java", context: "MS Admission Matrix · DSA" },
      { name: "Python", context: "ML Pipelines · Scrapers · APIs" },
      { name: "C++", context: "C++17 · Game Engines" },
      { name: "SQL", context: "MySQL · PostgreSQL" },
      { name: "JavaScript" },
      { name: "C" },
      { name: "HTML5 & CSS3" },
      { name: "Bash" },
    ],
  },
  {
    title: "Frameworks & Machine Learning",
    subtitle: "Backend services, web UIs & deep learning",
    items: [
      { name: "Spring Boot" },
      { name: "FastAPI" },
      { name: "Flask" },
      { name: "React & Next.js" },
      { name: "Tailwind CSS" },
      { name: "PyTorch" },
      { name: "TensorFlow / Keras" },
      { name: "Scikit-Learn" },
    ],
  },
  {
    title: "Databases, DevOps & Tooling",
    subtitle: "Data persistence, containers & workflow",
    items: [
      { name: "PostgreSQL" },
      { name: "MySQL" },
      { name: "Docker" },
      { name: "MLflow & DVC" },
      { name: "Linux" },
      { name: "Maven" },
      { name: "Git & GitHub" },
      { name: "Postman" },
      { name: "VS Code" },
    ],
  },
  {
    title: "Engineering Foundations",
    subtitle: "Core strengths & communication",
    items: [
      { name: "Problem Solving & DSA" },
      { name: "REST API Architecture" },
      { name: "Distributed Systems" },
      { name: "English (Native / Bilingual)" },
      { name: "Hindi (Native / Bilingual)" },
    ],
  },
];
