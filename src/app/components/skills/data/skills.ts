export type SkillIconKey =
  | "code"
  | "flutter"
  | "nextjs"
  | "ai"
  | "database"
  | "git"
  | "terminal"
  | "security"
  | "erp";

export interface SkillCategory {
  header: string;
  elements: string[];
  icon: SkillIconKey;
}

export const technicalSkills: SkillCategory[] = [
  {
    header: "Programming Languages",
    elements: ["Dart", "Python", "TypeScript & JavaScript", "Java", "C++", "Prolog"],
    icon: "code",
  },
  {
    header: "Flutter & Mobile",
    elements: [
      "State Management (Bloc, Cubit, Provider)",
      "Clean Architecture & MVVM",
      "Adaptive Mobile UIs & Accessibility (TalkBack)",
      "Flavors & Device Sensors",
    ],
    icon: "flutter",
  },
  {
    header: "Web Development",
    elements: [
      "Next.js & React.js",
      "Redux & React Query",
      "Shadcn UI & Tailwind CSS",
      "Responsive Cross-Device UIs",
    ],
    icon: "nextjs",
  },
  {
    header: "AI, Data Science & NLP",
    elements: [
      "NumPy, pandas & Matplotlib",
      "scikit-learn (Regression, Classification, Clustering)",
      "NLP (NLTK, Gensim, ChromaDB)",
      "Speech Corpus Annotation (Label Studio)",
    ],
    icon: "ai",
  },
  {
    header: "Backend, Cloud & Databases",
    elements: [
      "REST API Integration (Laravel, Django, FastAPI)",
      "Firebase (Authentication, Cloud Messaging)",
      "SQL & PL/SQL",
      "Oracle & SQLite",
    ],
    icon: "database",
  },
  {
    header: "DevOps & Version Control",
    elements: ["Docker", "CI/CD Pipelines", "Git", "GitHub, GitLab & Gitea"],
    icon: "git",
  },
  {
    header: "Software Engineering & PM",
    elements: [
      "SDLC Concepts & Principles",
      "System Analysis & Design",
      "Agile Methodology",
      "Waterfall Methodology",
    ],
    icon: "terminal",
  },
  {
    header: "Security & Encryption",
    elements: [
      "Symmetric Encryption (AES)",
      "Asymmetric Encryption (RSA)",
      "Hashes & Hybrid Encryption",
      "PGP, Digital Signatures & Certificates",
    ],
    icon: "security",
  },
  {
    header: "ERP & CRM (Odoo)",
    elements: [
      "Odoo ERP & CRM Development",
      "Accounting, Invoicing & Point of Sale",
      "Sales, Purchase & Inventory",
      "Project & Dashboard Apps",
    ],
    icon: "erp",
  },
];

export const softSkills: string[] = [
  "Team Leadership",
  "Teamwork & Collaboration",
  "Teaching & Mentoring",
  "Lesson Planning",
  "Project-Based Learning",
  "Communication",
  "Problem Solving",
  "Critical Thinking",
  "Time Management",
  "Patience",
  "Flexibility",
  "Public Speaking",
  "Creativity",
];