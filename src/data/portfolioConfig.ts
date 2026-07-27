export interface HeroConfig {
  tag: string;
  name: string;
  highlight1: string;
  highlight2: string;
  highlight3: string;
  subtitle: string;
}

export interface AboutConfig {
  profilePictureUrl: string;
  polaroidTitle: string;
  polaroidSubtitle: string;
  quickFacts: string[];
  storyTitle: string;
  storyParagraphs: string[];
  whyAiTitle: string;
  whyAiText: string;
  myMissionTitle: string;
  myMissionText: string;
}

export interface ExperienceConfigItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  location: string;
  points: string[];
  color: "pink" | "green" | "blue" | "cream" | "lavender" | "yellow";
  rotation: number;
}

export interface SkillCategoryConfigItem {
  title: string;
  skills: string[];
  color: "pink" | "green" | "blue" | "cream" | "lavender" | "yellow";
}

export interface CurrentlyBuildingConfig {
  tag: string;
  title: string;
  description: string;
  tech: string[];
  status: string;
}

export interface RabbitHoleItem {
  id: string;
  num: string;
  tag: string;
  colorClass: string;
  description: string;
}

export interface PlaygroundConfig {
  bookshelfTitle: string;
  bookshelfSubtitle: string;
  bookshelfDeskList: string[];
  aiLabTitle: string;
  aiLabSubtitle: string;
  aiLabSandboxText: string;
  rabbitHoles: RabbitHoleItem[];
}

export interface ContactConfig {
  email: string;
  linkedin: string;
  github: string;
  medium: string;
  whatsappNumber: string;
}

export interface PortfolioConfig {
  hero: HeroConfig;
  about: AboutConfig;
  experiences: ExperienceConfigItem[];
  skills: SkillCategoryConfigItem[];
  currentlyBuilding: CurrentlyBuildingConfig;
  playground: PlaygroundConfig;
  contact: ContactConfig;
}

export const defaultPortfolioConfig: PortfolioConfig = {
  hero: {
    tag: "✨ Welcoming Opportunities for 2027",
    name: "Sakshi",
    highlight1: "AI",
    highlight2: "products",
    highlight3: "actually enjoy",
    subtitle: "B.Tech CSE student at WIT Solapur. Full-stack developer & data analyst. Bridging the gap between robust software engineering and smart AI interfaces.",
  },
  about: {
    profilePictureUrl: "/profile.jpg",
    polaroidTitle: "Sakshi Avinash Patil",
    polaroidSubtitle: "Full-Stack Developer & AI Enthusiast",
    quickFacts: [
      "B.Tech CSE Student (WIT Solapur)",
      "Expected Graduation: 2027",
      "Current Academic CGPA: 9.2 / 10.0",
      "Based in Maharashtra, India",
      "Obsessed with telemetry pipelines & LLMs",
      "Languages: English (Fluent) & Marathi (Native)",
    ],
    storyTitle: "Building with Intent",
    storyParagraphs: [
      "I am a third-year Computer Science and Engineering student at Walchand Institute of Technology. Ever since I compiled my first C program, I fell in love with the sheer agency of writing code.",
      "My goal isn't just to write clean functions—it is to build meaningful products that people enjoy using. Over the past few semesters, I have expanded my toolkit from pure frontend scripting to architecting full-stack React and Express systems, integrating telemetry pipelines, and training NLP chatbots.",
      "I believe software engineering requires both technical rigor and creative design thinking. That is why I spend time wireframing layouts, designing schemas, and analyzing user flows to build highly tactile interfaces.",
    ],
    whyAiTitle: "💡 Why I Love AI",
    whyAiText: "It bridges logic and intuition. Building intelligent features allows apps to adapt to the user dynamically, creating highly personalized, conversational experiences.",
    myMissionTitle: "🚀 My Mission",
    myMissionText: "To create digital products that feel premium, perform flawlessly, and address actual pain points—whether that's managing commerce checkout friction or parsing F1 data.",
  },
  experiences: [
    {
      id: "skillcraft",
      role: "Data Science Intern",
      company: "SkillCraft Technology",
      duration: "Mar 2025 - Apr 2025",
      location: "Remote",
      points: [
        "Executed end-to-end data science workflows — data cleaning, exploratory data analysis, and predictive model building — using Python on real-world industry datasets.",
        "Applied statistical methods including correlation analysis and hypothesis testing to surface actionable insights and improve model performance.",
      ],
      color: "green",
      rotation: 1.5,
    },
    {
      id: "pehchaan",
      role: "Content Writing Intern",
      company: "Pehchaan The Street School",
      duration: "Feb 2025 - May 2025",
      location: "Remote",
      points: [
        "Authored outreach and awareness content for social impact campaigns, tailoring tone and messaging for diverse audience segments across platforms.",
        "Developed platform-specific digital content strategies that strengthened audience engagement and brand voice consistency.",
      ],
      color: "lavender",
      rotation: -1,
    },
  ],
  skills: [
    {
      title: "Languages",
      skills: ["JavaScript", "Python", "HTML5", "CSS3", "C"],
      color: "pink",
    },
    {
      title: "Frameworks & Libraries",
      skills: ["React.js", "Node.js", "Express.js", "MongoDB", "MERN Stack"],
      color: "green",
    },
    {
      title: "Databases",
      skills: ["MongoDB", "MySQL"],
      color: "blue",
    },
    {
      title: "Data & Analytics",
      skills: ["Power BI", "Pandas", "Matplotlib", "FastF1"],
      color: "yellow",
    },
    {
      title: "Tools & Design",
      skills: ["Git", "GitHub", "Figma", "VS Code"],
      color: "lavender",
    },
  ],
  currentlyBuilding: {
    tag: "Core Startup Side Quest",
    title: "Lorely • Learning Engine for Nerds",
    description: "Lorely is a production-level website and application engineered for people who love to learn anything deeply. Think of it as a creative combination of Duolingo, Obsidian, and digital notes. It auto-generates custom curriculums for your favorite niche topics, visualizes the connections between subjects, and graphs mindmaps of your learning path.",
    tech: ["Next.js", "MongoDB", "TypeScript", "Tailwind CSS", "React Flow", "Gemini AI"],
    status: "Architecting relational node mappings • Active development",
  },
  playground: {
    bookshelfTitle: "Current Bookshelf",
    bookshelfSubtitle: "reading for system designs",
    bookshelfDeskList: [
      "Designing Data-Intensive Applications • Martin Kleppmann",
      "Patterns of Enterprise Application Architecture",
    ],
    aiLabTitle: "AI Lab & Agents",
    aiLabSubtitle: "fine-tuning & orchestration",
    aiLabSandboxText: "Playing around with prompt flow libraries and local weights using Ollama. Building single-purpose LLM routers that categorize queries before forwarding to APIs.",
    rabbitHoles: [
      {
        id: "webgl",
        num: "01",
        tag: "WebGL Shader Art",
        colorClass: "text-accent-pink",
        description: "Learning raw canvas transformations to build organic liquid background blobs that ripple with mouse hover offsets.",
      },
      {
        id: "f1",
        num: "02",
        tag: "F1 Race Analytics",
        colorClass: "text-accent-blue",
        description: "Digging into FastF1 telemetry arrays to compare telemetry lines of Leclerc and Hamilton in qualifying laps.",
      },
      {
        id: "prompt",
        num: "03",
        tag: "Prompt Engineering",
        colorClass: "text-accent-green",
        description: "Documenting structured prompt patterns (chain-of-thought, few-shot prompt injection) for production chatbots.",
      },
    ],
  },
  contact: {
    email: "sakshipatil24january@gmail.com",
    linkedin: "https://linkedin.com/in/sakshi-patil-24jan",
    github: "https://github.com/saakshi2401",
    medium: "https://medium.com/@sakshipatil24january",
    whatsappNumber: "917350966186",
  },
};
