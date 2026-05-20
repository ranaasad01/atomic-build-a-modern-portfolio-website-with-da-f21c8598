export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  year: string;
  role: string;
  challenges: string;
  outcome: string;
  gallery: string[];
}

export const projects: Project[] = [
  {
    slug: "neural-canvas",
    title: "Neural Canvas",
    tagline: "AI-powered creative design platform",
    description:
      "A full-stack SaaS platform that leverages generative AI to help designers create stunning visuals, brand assets, and UI mockups in seconds.",
    longDescription:
      "Neural Canvas is a next-generation design tool that combines the power of diffusion models with a professional-grade canvas editor. Users can generate, edit, and export production-ready assets using natural language prompts, style transfer, and intelligent layout suggestions. The platform supports real-time collaboration, version history, and integrates directly with Figma and Adobe Creative Cloud.",
    image: "https://powerusers.ai/wp-content/uploads/2023/08/neuralcanvas-io.webp",
    tags: ["Next.js", "TypeScript", "OpenAI", "Stripe", "PostgreSQL", "Redis"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
    year: "2024",
    role: "Full-Stack Engineer & Product Designer",
    challenges:
      "The biggest challenge was optimizing the real-time canvas rendering while streaming AI-generated content. We implemented a custom WebSocket layer with delta compression to keep latency under 100ms even for complex scenes.",
    outcome:
      "Launched to 2,000+ beta users within the first month, achieving a 4.8/5 satisfaction score. The platform processes over 50,000 AI generation requests daily.",
    gallery: [
      "/images/neural-canvas-editor-view.jpg",
      "/images/neural-canvas-generation-flow.jpg",
      "/images/neural-canvas-collaboration.jpg",
    ],
  },
  {
    slug: "devflow",
    title: "DevFlow",
    tagline: "Developer productivity & workflow automation",
    description:
      "An intelligent CLI and web dashboard that automates repetitive development tasks, manages environment configs, and provides AI-assisted code review.",
    longDescription:
      "DevFlow started as an internal tool to solve the pain of managing multiple microservices locally. It evolved into a comprehensive developer experience platform with features like one-command environment setup, automated PR descriptions, intelligent merge conflict resolution, and a beautiful web dashboard for monitoring service health and deployment pipelines.",
    image: "https://assets.linearb.io/image/upload/v1720000000/Automation_original_4363311268.png",
    tags: ["Node.js", "React", "Docker", "GitHub API", "OpenAI", "MongoDB"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
    year: "2024",
    role: "Lead Developer",
    challenges:
      "Integrating with dozens of different CI/CD providers while maintaining a consistent API surface was complex. We built an adapter pattern that abstracts provider-specific quirks behind a unified interface.",
    outcome:
      "Adopted by 15+ engineering teams, reducing average onboarding time from 2 days to under 30 minutes. Teams report saving 5-8 hours per week on repetitive tasks.",
    gallery: [
      "/images/devflow-cli-terminal.jpg",
      "/images/devflow-dashboard-overview.jpg",
      "/images/devflow-pipeline-view.jpg",
    ],
  },
  {
    slug: "echosphere",
    title: "EchoSphere",
    tagline: "Spatial audio social platform",
    description:
      "A real-time spatial audio platform for virtual events, conferences, and social gatherings with immersive 3D soundscapes and avatar-based navigation.",
    longDescription:
      "EchoSphere reimagines online social interaction by placing users in a virtual 3D space where audio naturally fades with distance, just like in the real world. Users navigate as avatars, join spontaneous conversations, and experience events in a way that feels genuinely social. The platform supports up to 500 concurrent users per room with sub-50ms audio latency.",
    image: "https://s3-alpha.figma.com/hub/file/2326286474803058335/69870d2b-5360-402a-9f67-c03400505d93-cover.png",
    tags: ["WebRTC", "Three.js", "WebAudio API", "Socket.io", "React", "AWS"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
    year: "2023",
    role: "Frontend Engineer & Audio Systems",
    challenges:
      "Implementing true 3D spatial audio in the browser required deep work with the WebAudio API's PannerNode and custom HRTF convolution. Synchronizing avatar positions across hundreds of clients with minimal jitter was solved using a custom CRDT-based state sync.",
    outcome:
      "Hosted 200+ virtual events with over 10,000 total attendees. Featured in Product Hunt's top 5 products of the week.",
    gallery: [
      "/images/echosphere-virtual-room.jpg",
      "/images/echosphere-event-view.jpg",
      "/images/echosphere-avatar-customization.jpg",
    ],
  },
  {
    slug: "quantumledger",
    title: "QuantumLedger",
    tagline: "Next-gen personal finance tracker",
    description:
      "A privacy-first personal finance app with AI-powered spending insights, automated categorization, and beautiful data visualizations.",
    longDescription:
      "QuantumLedger takes a fundamentally different approach to personal finance: all data stays on your device, AI processing happens locally, and you get bank-level insights without sacrificing privacy. The app connects to 10,000+ financial institutions via Plaid, automatically categorizes transactions with 97% accuracy, and provides actionable insights through an intuitive dashboard.",
    image: "https://ledger-wp-website-s3-prd.ledger.com/uploads/2024/09/hero_visual_global_crypto_wallet.webp",
    tags: ["React Native", "TypeScript", "Plaid API", "TensorFlow.js", "SQLite"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: false,
    year: "2023",
    role: "Mobile Developer & ML Engineer",
    challenges:
      "Running a transaction categorization model entirely on-device required aggressive model quantization and a custom inference pipeline. We reduced the model size from 45MB to 3.2MB while maintaining 97% accuracy.",
    outcome:
      "4.9 stars on the App Store with 8,000+ downloads. Users report saving an average of $340/month after using the app for 3 months.",
    gallery: [
      "/images/quantumledger-dashboard.jpg",
      "/images/quantumledger-insights.jpg",
      "/images/quantumledger-transactions.jpg",
    ],
  },
  {
    slug: "stormwatch",
    title: "StormWatch",
    tagline: "Hyperlocal weather intelligence",
    description:
      "A weather app that combines satellite data, community reports, and ML forecasting to deliver hyperlocal predictions accurate to your street.",
    longDescription:
      "StormWatch aggregates data from 50+ weather APIs, personal weather stations, and community-submitted observations to build a hyperlocal weather model. The ML pipeline processes over 1 million data points per hour to generate 72-hour forecasts with street-level accuracy. The app features beautiful animated weather visualizations and severe weather alerts.",
    image: "http://www.stormwatchplus.com/uploads/4/0/3/9/4039752/sw-logo-stores_orig.png",
    tags: ["Python", "FastAPI", "React", "D3.js", "TensorFlow", "PostgreSQL"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: false,
    year: "2023",
    role: "Backend Engineer & Data Scientist",
    challenges:
      "Fusing data from heterogeneous sources with different update frequencies and accuracy levels required building a custom Kalman filter implementation to weight and blend observations in real time.",
    outcome:
      "Achieves 23% better accuracy than national weather services for hyperlocal predictions. 15,000 active users across 40 cities.",
    gallery: [
      "/images/stormwatch-map-view.jpg",
      "/images/stormwatch-forecast-detail.jpg",
      "/images/stormwatch-alerts.jpg",
    ],
  },
  {
    slug: "codebridge",
    title: "CodeBridge",
    tagline: "Collaborative coding education platform",
    description:
      "An interactive coding education platform with live pair programming, AI tutoring, and a curriculum built around real-world projects.",
    longDescription:
      "CodeBridge bridges the gap between learning to code and building real products. Students work on actual open-source projects from day one, with an AI tutor that provides contextual hints, code review, and personalized learning paths. The platform includes a browser-based IDE, live pair programming sessions, and a job placement program.",
    image: "https://cdn.prod.website-files.com/625e84e49258fe6c9a43a311/6864073e113462f0fa6c4da4_The%20Evolution%20of%20Educational%20Technology%20Tools%20(1).png",
    tags: ["Next.js", "Monaco Editor", "WebSockets", "OpenAI", "Supabase"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: false,
    year: "2022",
    role: "Full-Stack Developer",
    challenges:
      "Building a low-latency collaborative code editor required implementing operational transformation (OT) for conflict-free concurrent edits, similar to Google Docs but optimized for code with syntax awareness.",
    outcome:
      "500+ students enrolled, with an 89% course completion rate (vs. industry average of 15%). 70% of graduates landed developer jobs within 6 months.",
    gallery: [
      "/images/codebridge-ide-view.jpg",
      "/images/codebridge-curriculum.jpg",
      "/images/codebridge-pair-programming.jpg",
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}
