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
    title: "Quick Commerce Web Application",
    category: "web",
    categoryLabel: "MERN Stack",
    color: "bg-accent-blue",
    techStack: ["MongoDB", "Express.js", "React.js", "Node.js"],
    problem: "A quick commerce platform needs a streamlined flow for product browsing, cart management and order placement.",
    solution: "Led a cross-functional team to design and ship a full-stack quick commerce platform with product browsing, cart management and order placement.",
    features: [
      "Designed and delivered a full-stack application for product browsing and shopping flows.",
      "Architected RESTful APIs and MongoDB schemas for users, products and orders.",
      "Built a responsive React.js frontend with search, filtering and a streamlined checkout flow.",
    ],
    illustrationKey: "commerce",
    github: "https://github.com/saakshi2401/quick_commerce_website",
  },
  {
    id: "social-chatbot",
    title: "AI Chatbot for Social Media Management",
    category: "ai",
    categoryLabel: "AI / NLP",
    color: "bg-accent-pink",
    techStack: ["Python", "AI API", "NLP", "JavaScript"],
    problem: "Generating platform-specific social media content repeatedly can be time-consuming and inconsistent.",
    solution: "Engineered a conversational AI assistant that generates captions and post copy using third-party AI APIs and NLP techniques.",
    features: [
      "Built an interactive chat UI that lets users refine AI-generated content iteratively.",
      "Used prompt-engineering patterns to improve the contextual relevance of generated outputs.",
      "Explored practical AI-assisted content generation for social media workflows.",
    ],
    illustrationKey: "chatbot",
    github: "https://github.com/saakshi2401/socialbot_ai",
  },
  {
    id: "eia-platform",
    title: "Environmental Impact Assessment (EIA) Preliminary & Sustainability Decision Support Platform",
    category: "web",
    categoryLabel: "Working / In Development",
    color: "bg-accent-blue",
    techStack: ["React", "HTML", "Tailwind CSS", "PostgreSQL", "Python"],
    problem: "Industrial projects require a structured way to assess environmental impact, engineering coefficients and sustainability trade-offs before decisions are made.",
    solution: "A decision-support platform designed to help assess environmental impact, support sustainability evaluation and assist in preliminary EIA workflows.",
    features: [
      "Built the frontend interface for a structured environmental assessment workflow.",
      "Organized engineering coefficient inputs and sustainability scoring logic.",
      "Worked on data-backed decision support and database-driven project records.",
      "Prepared the foundation for future AI-assisted report generation in the final EIA workflow.",
    ],
    illustrationKey: "generic",
    github: "https://github.com/saakshi2401",
  },
  {
    id: "f1-strategy",
    title: "F1 Race Strategy Analyzer",
    category: "data",
    categoryLabel: "Data Analysis",
    color: "bg-accent-green",
    techStack: ["Python", "FastF1", "Pandas", "Matplotlib", "Power BI"],
    problem: "Understanding race performance requires analyzing lap times, tire usage and strategy patterns across race sessions.",
    solution: "Built an end-to-end telemetry pipeline using FastF1 to ingest and process lap-by-lap race data across multiple Grand Prix events.",
    features: [
      "Performed lap-time trend analysis and tire-degradation analysis across sessions.",
      "Identified optimal pit-window strategies using race data and telemetry patterns.",
      "Developed Power BI dashboards visualizing pit windows, race pace and compound performance.",
      "Explored decision-making patterns and strategy insights from real racing data.",
    ],
    illustrationKey: "f1",
    github: "https://github.com/saakshi2401/f1-race-strategy-analyzer",
  },
  {
    id: "sql-sales",
    title: "E-Commerce Sales Intelligence",
    category: "data",
    categoryLabel: "Data Analysis",
    color: "bg-accent-yellow",
    techStack: ["SQL", "Python", "Pandas", "Power BI"],
    problem: "E-commerce sales data needs structured analysis to understand revenue trends, product performance and customer behavior.",
    solution: "An analytics project exploring e-commerce sales data to understand revenue trends, product performance and customer behavior.",
    features: [
      "Used SQL to query and analyze transactional data.",
      "Cleaned and explored data using Python and Pandas.",
      "Created visualizations to identify trends and patterns in revenue and product performance.",
      "Focused on business-oriented analysis and clear communication of findings.",
    ],
    illustrationKey: "sql",
    github: "https://github.com/saakshi2401/e_commerce-_sales_analysis",
  }
];
