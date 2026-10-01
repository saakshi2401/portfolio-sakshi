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
    tag: "Data Analytics • Frontend Development • AI/ML • UI/UX",
    name: "Sakshi Patil",
    highlight1: "data insights",
    highlight2: "digital products",
    highlight3: "actually use",
    subtitle: "Final-year Computer Science Engineering student working with data and frontend technologies while exploring AI, machine learning, product design and creative technology.",
  },
  about: {
    profilePictureUrl: "/profile.jpg",
    polaroidTitle: "Sakshi Avinash Patil",
    polaroidSubtitle: "Final-year CSE student",
    quickFacts: [
      "Final-year B.Tech CSE student at WIT Solapur",
      "CGPA: 9.2",
      "Bachelor's in Computer Science and Engineering (2023 - 2027)",
      "Data Analysis and Frontend Development",
      "Exploring AI/ML and UI/UX",
      "Data Science Intern — SkillCraft Technology",
      "Content Writing Intern — Pehchaan The Street School",
      "Open to internship opportunities",
      "Based in Maharashtra, India",
    ],
    storyTitle: "Building with data, design and product thinking",
    storyParagraphs: [
      "I am a final-year Computer Science Engineering student at Walchand Institute of Technology, Solapur, with a strong interest in Data Analytics, Frontend Development and product-oriented technology.",
      "I enjoy working with data to identify patterns and insights, building responsive web experiences, and exploring how technology can be used to solve practical problems. I am also developing my knowledge of Artificial Intelligence and Machine Learning and strengthening my understanding of UI/UX and product design.",
      "Beyond technical work, I enjoy developing new ideas and thinking about how people interact with digital products. I am particularly interested in UI/UX, branding, marketing, advertising and digital storytelling.",
      "My current goal is to continue building practical projects that strengthen both my technical skills and my ability to communicate, collaborate and think critically about products and problems.",
    ],
    whyAiTitle: "💡 Exploring AI",
    whyAiText: "I am interested in how AI can support better decision-making, simplify workflows and improve digital experiences when used thoughtfully.",
    myMissionTitle: "🚀 My focus",
    myMissionText: "I am building practical projects that sit at the intersection of analytics, product thinking and design while continuing to strengthen my fundamentals across technical and communication skills.",
  },
  experiences: [
    {
      id: "skillcraft",
      role: "Data Science Intern",
      company: "SkillCraft Technology",
      duration: "Mar 2025 - Apr 2025",
      location: "Remote",
      points: [
        "Executed end-to-end data science workflows involving data cleaning, exploratory data analysis and predictive model building using Python on real-world datasets.",
        "Applied statistical methods including correlation analysis and hypothesis testing to surface actionable insights and improve model performance.",
        "Worked with data preparation, pattern analysis and interpretation to support project outcomes.",
        "Gained hands-on exposure to practical data science workflows and analytical problem solving.",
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
        "Contributed to communication-focused work that connected campaign goals with audience needs and platform-specific storytelling.",
      ],
      color: "lavender",
      rotation: -1,
    },
  ],
  skills: [
    {
      title: "Languages",
      skills: ["Python", "SQL", "JavaScript", "C", "C++", "HTML", "CSS"],
      color: "pink",
    },
    {
      title: "Data & Analytics",
      skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Power BI", "FastF1", "Excel"],
      color: "green",
    },
    {
      title: "Frontend",
      skills: ["HTML", "CSS", "JavaScript", "React", "React.js", "Tailwind CSS"],
      color: "blue",
    },
    {
      title: "Frameworks & Databases",
      skills: ["Node.js", "Express.js", "MongoDB", "MySQL", "PostgreSQL", "MERN Stack"],
      color: "yellow",
    },
    {
      title: "UI/UX",
      skills: ["Figma", "Wireframing", "Prototyping", "Responsive Design", "UI/UX"],
      color: "lavender",
    },
    {
      title: "AI / ML",
      skills: ["Machine Learning", "scikit-learn", "LLM APIs", "AI Applications", "NLP"],
      color: "cream",
    },
    {
      title: "Tools",
      skills: ["Git", "GitHub", "Jupyter Notebook", "VS Code", "VS Code Copilot", "Claude Code"],
      color: "pink",
    },
  ],
  currentlyBuilding: {
    tag: "Personal Product Idea",
    title: "Lorely",
    description: "Lorely is a personal learning platform for people who genuinely love learning about random things but don't always know where to start. It combines curiosity, structured learning paths, and idea organization into one space that feels more like exploring a personal world of knowledge than completing a course.",
    tech: ["HTML", "CSS", "JavaScript", "React", "Python"],
    status: "Concept / Early Development",
  },
  playground: {
    bookshelfTitle: "Professional Strengths",
    bookshelfSubtitle: "Analytical thinking, collaboration, curiosity and product-minded execution",
    bookshelfDeskList: [
      "Analytical Thinking",
      "Problem Solving",
      "Communication",
      "Team Collaboration",
      "Adaptability",
      "Curiosity & Continuous Learning",
      "Creativity & Ideation",
      "Attention to Detail",
      "Python Foundation Certificate — Infosys Springboard",
      "Fundamentals of C — Infosys Springboard",
      "Data Analytics Job Simulation — Deloitte Australia",
    ],
    aiLabTitle: "Beyond Code",
    aiLabSubtitle: "UI/UX, branding, marketing, advertising and digital storytelling",
    aiLabSandboxText: "My interests extend beyond programming. I enjoy exploring UI/UX, branding, marketing, advertising and digital storytelling, particularly where design, technology and user behavior intersect.",
    rabbitHoles: [
      {
        id: "ml",
        num: "01",
        tag: "Machine Learning",
        colorClass: "text-accent-pink",
        description: "Building practical foundations using Python and scikit-learn.",
      },
      {
        id: "analytics",
        num: "02",
        tag: "Advanced Data Analytics",
        colorClass: "text-accent-blue",
        description: "Strengthening SQL, statistics, Pandas and Power BI.",
      },
      {
        id: "ai",
        num: "03",
        tag: "AI Applications",
        colorClass: "text-accent-green",
        description: "Learning how LLM APIs and AI techniques can be incorporated into practical applications.",
      },
      {
        id: "ux",
        num: "04",
        tag: "UI/UX & Product",
        colorClass: "text-accent-yellow",
        description: "Improving wireframing, prototyping, usability and product design.",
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
