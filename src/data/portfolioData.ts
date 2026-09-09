import type {
  PersonalInfo,
  MetricItem,
  ExperienceItem,
  ProjectItem,
  SkillGroup,
  AchievementItem,
  EducationItem,
} from '../types/portfolio';

export const personalInfo: PersonalInfo = {
  name: "ARIVAZHAGAN B",
  role: "Software Engineer & Backend Developer",
  tagline: "Building scalable backend architectures, real-time enterprise workflows, and AI-powered systems.",
  summary: "Computer Science and Engineering undergraduate (CGPA: 7.6/10) and Software Developer Intern at Aerele Technologies. Hands-on experience engineering scalable REST APIs supporting 2K+ concurrent users, cron-driven background systems reducing manual effort by 70%, enterprise ERP customization with Frappe/ERPNext, and production-ready machine learning pipelines.",
  email: "barivazhagan7@gmail.com",
  phone: "+91-7806870589",
  github: "https://github.com/ARIVAZHAGAN7B",
  linkedin: "https://www.linkedin.com/in/arivazhagan-b-5b64a6320/",
  portfolio: "#",
  resumeDriveUrl: "https://drive.google.com/file/d/1kTywN31pZTWWvScLWsiyvxWuVG2qwYJr/view?usp=sharing",
  resumeDownloadUrl: "https://drive.google.com/uc?export=download&id=1kTywN31pZTWWvScLWsiyvxWuVG2qwYJr",
  status: "Available for Software Engineer, Backend & Full-Stack roles",
  location: "Tamil Nadu, India",
};

export const keyMetrics: MetricItem[] = [
  {
    value: "2K+",
    label: "Concurrent Users",
    detail: "Validated via k6 load testing on GM Portal REST APIs",
  },
  {
    value: "70%",
    label: "Workflow Reduction",
    detail: "Manual operational effort eliminated through automated cron jobs",
  },
  {
    value: "400+",
    label: "LeetCode Problems",
    detail: "Demonstrated proficiency in algorithmic problem solving & DSA",
  },
  {
    value: "90%+",
    label: "Model Accuracy",
    detail: "Deep learning CNN classifier for real-time crop disease diagnosis",
  },
];

export const experienceData: ExperienceItem[] = [
  {
    company: "Aerele Technologies",
    role: "Software Developer Intern",
    period: "July 2026 – Present",
    employmentType: "Internship",
    description: "Architecting and implementing enterprise ERP modules, custom business logic, and automated workflows on Frappe Framework and ERPNext.",
    responsibilities: [
      "Designed and implemented ERP modules using Frappe Framework and ERPNext, developing custom DocTypes, workflows, reports, and business automation.",
      "Implemented role-based access control (RBAC), server-side validation, scheduled background jobs, and document lifecycle automation across enterprise workflows.",
    ],
    technologies: [
      "Frappe Framework",
      "ERPNext",
      "Python/DocTypes",
      "MariaDB",
      "Redis",
      "Role-Based Access Control",
      "Background Jobs",
      "Supervisor",
    ],
    companyUrl: "https://aerele.in/",
  },
];

export const projectsData: ProjectItem[] = [
  {
    id: "gm-portal",
    name: "GM Portal",
    tagline: "Automated Group Lifecycle & Evaluation System",
    problem: "Managing high-volume group lifecycle transitions, membership evaluations, and milestone progressions manually resulted in high operational friction, delays, and poor concurrency resiliency under peak activity.",
    approach: "Engineered scalable REST APIs stress-tested up to 2,000+ concurrent requests using k6. Implemented cron-driven background job queues for automated state progression, and integrated WebSockets for real-time member notification and state synchronization.",
    results: [
      "Built scalable REST APIs supporting 2K+ concurrent users and 5K+ daily active users, tested via k6.",
      "Implemented background job processing using cron jobs, reducing manual workflow effort by 70%.",
      "Engineered real-time, rule-driven workflows handling phases, eligibility, and memberships.",
    ],
    metrics: [
      {
        value: "2K+",
        label: "Concurrent Users",
        context: "Sustained load tested via k6 benchmarking",
      },
      {
        value: "5K+",
        label: "Daily Active Users",
        context: "Production-ready user capacity handling",
      },
      {
        value: "70%",
        label: "Manual Effort Reduction",
        context: "Automated lifecycle shifts through cron jobs",
      },
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MySQL",
      "REST API's",
      "Web Sockets",
      "Cron Jobs",
      "k6",
    ],
    highlights: [
      "Stress-tested REST APIs supporting 2,000+ concurrent connections with low response latency",
      "Cron-based asynchronous workers handling phase eligibility evaluation and lifecycle triggers",
      "WebSocket streaming providing instantaneous state sync across connected clients",
      "Rule engine validating complex membership criteria and stage completions dynamically",
    ],
    architectureOverview: "Features a decoupled architecture with a React.js client interface, an Express.js/Node.js API gateway, and an indexed MySQL relational data store. Asynchronous cron jobs execute scheduled phase validations without blocking the main event loop, broadcasting state mutations via WebSocket events.",
    githubUrl: "https://github.com/ARIVAZHAGAN7B",
  },
  {
    id: "corpio",
    name: "Corpio",
    tagline: "AI Powered Farm to Market Platform for Indian Farmers and Dealers",
    problem: "Indian farmers frequently suffer harvest and economic losses due to delayed identification of crop diseases, lack of personalized soil-specific advisory, and fragmented access to dynamic market commodity prices.",
    approach: "Engineered a dual-model machine learning pipeline combining a CNN computer vision model for leaf disease detection and an XGBoost model for soil (NPK, pH) recommendations. Aggregated 5+ external REST APIs to pull real-time weather forecasts, mandi prices, and government subsidies.",
    results: [
      "Built CNN (90%+ accuracy) and XGBoost models for real-time crop disease detection and crop recommendation based on soil (NPK, pH) and environmental data.",
      "Integrated 5+ external APIs (weather, pricing, subsidies) to provide dynamic market insights.",
      "Built an AI/ML-driven cultivation guide generating personalized crop-growing recommendations for farmers.",
    ],
    metrics: [
      {
        value: "90%+",
        label: "CNN Accuracy",
        context: "High precision real-time crop disease classification",
      },
      {
        value: "5+",
        label: "External APIs Integrated",
        context: "Live weather, market commodity pricing, and subsidy streams",
      },
      {
        value: "Dual ML",
        label: "Pipeline Architecture",
        context: "CNN for vision diagnosis + XGBoost for soil NPK/pH analytics",
      },
    ],
    technologies: [
      "React.js",
      "CNN",
      "ML",
      "XGBoost",
      "Web Sockets",
      "Express.js",
      "MongoDB",
      "REST API's",
    ],
    highlights: [
      "Convolutional Neural Network (CNN) delivering 90%+ accuracy on real-time disease detection from leaf imagery",
      "XGBoost model correlating NPK levels, pH value, temperature, and humidity to recommend optimal crops",
      "Multi-stream integration aggregating 5+ live agricultural APIs into an actionable dashboard",
      "Personalized crop cultivation guide offering step-by-step lifecycle advice to maximize yield",
    ],
    architectureOverview: "Full-stack AI platform built on React.js and Express.js with a MongoDB document database. Includes an ML inference module handling computer vision classification alongside XGBoost tabular predictions. Real-time updates and market price shifts are transmitted via WebSockets.",
    githubUrl: "https://github.com/ARIVAZHAGAN7B",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    description: "Core programming languages utilized for system logic, algorithms, and applications.",
    skills: ["Python", "Java", "C/C++", "Javascript"],
  },
  {
    category: "FullStack",
    description: "Modern client and server web technologies for high-performance responsive applications.",
    skills: ["React.js", "Node.js", "Express.js"],
  },
  {
    category: "Database",
    description: "Relational, document, and in-memory databases for scalable data persistence and caching.",
    skills: ["MySQL", "MongoDB", "MariaDB", "Redis"],
  },
  {
    category: "Cloud & Devops",
    description: "Cloud infrastructure, containerization, web servers, and process orchestration.",
    skills: ["AWS (EC2, RDS, S3, Lambda)", "Docker", "Nginx", "Supervisor"],
  },
  {
    category: "ERP Platforms",
    description: "Enterprise resource planning frameworks, custom DocTypes, and business automation.",
    skills: ["Frappe Framework", "ERPNext"],
  },
  {
    category: "Tools",
    description: "Version control, developer collaboration, and API testing tooling.",
    skills: ["Git", "GitHub", "Postman"],
  },
];

export const achievementsData: AchievementItem[] = [
  {
    title: "Solved 400+ problems on LeetCode",
    organization: "LeetCode",
    type: "competitive-programming",
    detail: "Demonstrated strong computational problem solving and mastery of Data Structures and Algorithms including Trees, Graphs, Dynamic Programming, and Array manipulation.",
    credentialUrl: "https://leetcode.com",
  },
  {
    title: "JavaScript Data Structures and Algorithm",
    organization: "Freecodecamp",
    type: "certification",
    detail: "Comprehensive certification covering algorithmic problem solving, object-oriented programming, functional programming, and core JavaScript data structure implementations.",
  },
  {
    title: "Introduction to Artificial Intelligence",
    organization: "SpringBoard (Infosys)",
    type: "certification",
    detail: "Foundation in Artificial Intelligence and Machine Learning paradigms, data modeling, classification techniques, neural networks, and applied intelligent systems.",
  },
];

export const educationData: EducationItem[] = [
  {
    institution: "Bannari Amman Institute Of Technology",
    degree: "B.E Computer Science and Engineering",
    duration: "2023 - 2027",
    academicResult: "CGPA: 7.6/10",
    details: [
      "Rigorous undergraduate engineering program covering computer science fundamentals, data structures, algorithm design, database management systems, and software engineering.",
      "Applied hands-on focus in backend engineering, distributed systems, enterprise platforms, and artificial intelligence.",
    ],
  },
];
