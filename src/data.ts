// interfaces.ts (or could be in data.ts for simplicity in this case)
export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  resumePdf: string;
}

export interface AboutMe {
  summary: string[];
  stats: { value: string; label: string }[];
}

export interface Skill {
  name: string;
  icon: string;
}

export interface Experience {
  title: string;
  duration: string;
  description: string[];
}

export interface Project {
  title: string;
  description: string[];
  githubLink?: string; // Optional property
}

export interface Education {
  degree: string;
  university: string;
  duration: string;
  details: string[];
}

export interface PortfolioData {
  personalInfo: PersonalInfo;
  aboutMe: AboutMe;
  skills: Skill[];
  experience: Experience[];
  projects: Project[];
  education: Education[];
}

// data.ts
const portfolioData: PortfolioData = {
  personalInfo: {
    name: "Annam Kumar",
    title:
      "Senior Engineer | Full-Stack Architect | Data & AI Specialist",
    email: "annamkumar07@gmail.com",
    phone: "+91 600 504 9767",
    linkedin: "https://linkedin.com/in/annam-kumar",
    github: "https://github.com/annamkumar",
    resumePdf: "annam_resume.pdf",
  },
  aboutMe: {
    summary: [
      "Senior Engineer with 3 years of experience designing scalable solutions and modernizing enterprise architectures. Expertise in Full-Stack Development (Java, Angular), API integration, and Agile methodologies.",
      "Proven track record in leading complex technical migrations and implementing Generative AI solutions. Strong ability to mentor teams, manage cross-functional stakeholders, and drive technical quality.",
      "Passionate about leveraging cutting-edge technologies including Azure AI, cloud architecture, and modern frontend frameworks to deliver exceptional user experiences and robust systems.",
    ],
    stats: [
      { value: "15+", label: "Customer-Facing Features" },
      { value: "92%", label: "Positive User Feedback" },
      { value: "3+", label: "Years of Experience" },
    ],
  },
  skills: [
    { name: "Java", icon: "☕" },
    { name: "Python", icon: "🐍" },
    { name: "JavaScript (ES6+)", icon: "JS" },
    { name: "TypeScript", icon: "TS" },
    { name: "SQL", icon: "🗃️" },
    { name: "Angular v18", icon: "🅰️" },
    { name: "Spring Boot", icon: "🍃" },
    { name: "React", icon: "⚛️" },
    { name: "RxJS", icon: "📡" },
    { name: "Web Components", icon: "🧩" },
    { name: "Stencil JS", icon: "⚡" },
    { name: "RESTful APIs", icon: "🔗" },
    { name: "Microservices", icon: "🏗️" },
    { name: "Azure APIM", icon: "☁️" },
    { name: "OAuth 2.0", icon: "🔐" },
    { name: "Builder.io", icon: "🏗️" },
    { name: "Azure AI Studio", icon: "🤖" },
    { name: "Terraform", icon: "🔧" },
    { name: "Docker", icon: "🐳" },
    { name: "CI/CD", icon: "🚀" },
    { name: "Generative AI", icon: "✨" },
    { name: "Agile/Scrum", icon: "🔄" },
  ],
  experience: [
    {
      title: "Senior Software Engineer, Schneider Electric",
      duration: "Jan 2025 - Present",
      description: [
        "Generative AI Integration: Built a conversational interface using Azure AI Foundry to streamline data operations. Implemented RAG workflows that accurately correlate industry-standard CIM models with device data, backed by robust Python/SQL data ingestion.",
        "Frontend Modernization & CMS Architecture: Spearheaded the frontend overhaul by migrating legacy CMS to Builder.io and upgrading Angular (v14 to v18). This reduced bundle size by 22%, empowered business teams with visual editing, and integrated Google Analytics for granular user insights.",
        "Cloud API & IaC Evolution: Executed a critical migration of API Gateways from Apigee to Azure APIM and refactored legacy Bicep templates to Terraform, standardizing cloud deployment protocols across the organization.",
        "Engineering Leadership: Championing code quality by conducting rigorous code reviews and debugging complex production issues. Conducted Knowledge Transfer (KT) sessions to upskill peers on modern frontend workflows and cloud best practices.",
      ],
    },
    {
      title: "Software Engineer, Schneider Electric",
      duration: "Jan 2023 - Dec 2024",
      description: [
        "Automated API Governance: Architected a secure self-service workflow using Python and CI/CD YAML pipelines, enabling LOB teams to independently publish and update APIs in a segregated repository. This decoupled architecture protected the main codebase while accelerating API release cycles.",
        "Component Architecture & UI Consistency: Designed a modular library of UI components and created reusable web components based on Stencil. This resulted in a 35% accelerated feature development process and a 40% shorter time to launch new features.",
        "Content Management Solutions: Reduced content update cycles by 78% and eliminated code changes during updates by utilizing CMS renderings for dynamic content populations.",
        "API Optimization & Quality: Achieved 92% positive user feedback after delivering more than 15 customer-facing features. Maintained 50K+ lines of code with less than 3% technical debt thanks to SonarQube integration.",
      ],
    },
  ],
  projects: [
    {
      title:
        "Machine Learning-Based Intrusion Detection System for IoV (Master's Project)",
      description: [
        "Engineered a high-accuracy Intrusion Detection System (IDS) for Internet of Vehicles (IoV) networks using ensemble learning, achieving 99.664% accuracy.",
        "Integrated real-time monitoring dashboard using Angular and D3.js for interactive visualization of security incidents.",
      ],
      githubLink: "https://github.com/annamkumar/your-ids-project-repo",
    },
  ],
  education: [
    {
      degree: "Master of Technology in Computer Science",
      university: "Shri Mata Vaishno Devi University, Katra, India",
      duration: "Sept 2021 - May 2023",
      details: [
        "CGPA: 8.3/10.0",
      ],
    },
    {
      degree: "Bachelor of Technology in Computer Science",
      university: "Uttarakhand Technical University, Dehradun, India",
      duration: "Aug 2016 - Dec 2020",
      details: [
        "CGPA: 7.00/10.0",
        "Received AICTE full scholarship based on academic merit",
      ],
    },
  ],
};

export default portfolioData;
