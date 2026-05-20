export interface Skill {
  name: string;
  level: number; // 0-100
  icon?: string;
}

export interface SkillCategory {
  category: string;
  color: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Frontend",
    color: "#6366f1",
    skills: [
      { name: "React / Next.js", level: 95 },
      { name: "TypeScript", level: 92 },
      { name: "Tailwind CSS", level: 90 },
      { name: "Framer Motion", level: 85 },
      { name: "Three.js / WebGL", level: 75 },
      { name: "React Native", level: 80 },
    ],
  },
  {
    category: "Backend",
    color: "#a855f7",
    skills: [
      { name: "Node.js / Express", level: 90 },
      { name: "Python / FastAPI", level: 85 },
      { name: "PostgreSQL", level: 88 },
      { name: "Redis", level: 80 },
      { name: "GraphQL", level: 82 },
      { name: "Docker / K8s", level: 78 },
    ],
  },
  {
    category: "AI / ML",
    color: "#ec4899",
    skills: [
      { name: "OpenAI API", level: 90 },
      { name: "LangChain", level: 82 },
      { name: "TensorFlow.js", level: 75 },
      { name: "Hugging Face", level: 78 },
      { name: "Vector Databases", level: 80 },
      { name: "Prompt Engineering", level: 88 },
    ],
  },
  {
    category: "Tools & Cloud",
    color: "#14b8a6",
    skills: [
      { name: "AWS / Vercel", level: 85 },
      { name: "Git / GitHub", level: 95 },
      { name: "CI/CD Pipelines", level: 82 },
      { name: "Figma", level: 80 },
      { name: "Supabase / Firebase", level: 85 },
      { name: "Stripe / Payments", level: 78 },
    ],
  },
];

export const techBadges = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Python",
  "PostgreSQL",
  "Redis",
  "Docker",
  "AWS",
  "Tailwind",
  "GraphQL",
  "Prisma",
  "Supabase",
  "Vercel",
  "Figma",
  "Git",
  "OpenAI",
  "WebRTC",
  "Three.js",
  "Framer Motion",
];
