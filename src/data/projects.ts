export interface ProjectData {
  id: string;
  title: string;
  category: "web" | "ai" | "data";
  categoryLabel: string;
  color: "bg-accent-pink" | "bg-accent-green" | "bg-accent-blue" | "bg-accent-yellow" | "bg-accent-lavender" | "bg-accent-cream";
  techStack: string[];
  problem: string;
  solution: string;
  features: string[];
  illustrationKey: "commerce" | "chatbot" | "f1" | "sql" | "generic";
  github: string;
}

export const projectsData: ProjectData[] = [
  {
    id: "quick-commerce",
    title: "Quick Commerce Website (Zepto Clone)",
    category: "web",
    categoryLabel: "MERN Stack & AI Assisted",
    color: "bg-accent-blue",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "AI Tools"],
    problem: "Traditional checkout loops often suffer from cart latency, checkout friction, and unoptimized component load times.",
    solution: "Developed an instant-delivery clone (Zepto styled) built with full checkout arrays, MERN backend routes, and AI layouts assistance.",
    features: [
      "Led full-stack checkout flow design and React integration.",
      "Built responsive cart management with dynamic filtering controls.",
      "Optimized schema relationships inside MongoDB for rapid queries."
    ],
    illustrationKey: "commerce",
    github: "https://github.com/saakshi2401/quick_commerce_website",
  },
  {
    id: "social-chatbot",
    title: "AI Chatbot for Social Media",
    category: "ai",
    categoryLabel: "AI & NLP assisted",
    color: "bg-accent-pink",
    techStack: ["Python", "AI APIs", "Natural Language Processing", "JavaScript", "AI Helper"],
    problem: "Creators spend hours formatting platform-specific caption copy, hashtag arrays, and adjusting brand tones.",
    solution: "Engineered an AI-backed NLP social media copy writer that produces specific captions customized for platform tones.",
    features: [
      "Built an interactive content workbench for easy clipboard copying.",
      "Programmed prompt-engineering voice profiles to enforce styling.",
      "Integrated iterative feedback sequences for editing caption copy."
    ],
    illustrationKey: "chatbot",
    github: "https://github.com/saakshi2401/socialbot_ai",
  },
  {
    id: "f1-strategy",
    title: "Formula 1 Strategy Analyzer",
    category: "data",
    categoryLabel: "Data Science & Power BI",
    color: "bg-accent-green",
    techStack: ["Python", "FastF1 API", "Pandas", "Power BI", "Matplotlib"],
    problem: "Fast-paced racing streams make timing loops and tire wear curves difficult to analyze for race strategy planning.",
    solution: "Extracted race telemetry using Python and designed custom Power BI dashboards showing lap times, degradation curves, and pit stops.",
    features: [
      "Mapped raw race timing data streams using FastF1 and Pandas.",
      "Built Power BI metrics tracking tire wear profiles and pace differentials.",
      "Analyzed pit-stop strategy windows for qualifying and race laps."
    ],
    illustrationKey: "f1",
    github: "https://github.com/saakshi2401/f1-race-strategy-analyzer",
  },
  {
    id: "sql-sales",
    title: "E-Commerce Sales SQL Analysis",
    category: "data",
    categoryLabel: "SQL Database Analysis",
    color: "bg-accent-yellow",
    techStack: ["SQL", "Relational Databases", "Data Analytics", "Query Optimization"],
    problem: "Messy transaction tables and massive log archives make cohort retention and product performance metrics slow to calculate.",
    solution: "Constructed deep relational database query sequences to clean data logs and output sales patterns, cohorts, and metrics.",
    features: [
      "Calculated customer cohort retention rates and lifecycle values.",
      "Analyzed transactional trends and top-performing product paths.",
      "Optimized complex joins and subqueries to run on large databases."
    ],
    illustrationKey: "sql",
    github: "https://github.com/saakshi2401/e_commerce-_sales_analysis",
  }
];
