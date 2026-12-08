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
  tagline: "Building high-throughput backend architectures, real-time enterprise workflows, and decoupled AI microservices.",
  summary: "Computer Science and Engineering undergraduate (CGPA: 7.6 / 10.0) and Software Developer Intern at Aerele Technologies. Hands-on experience engineering Frappe/ERPNext backend modules, optimizing MariaDB and MySQL 8 queries, load-testing clustered Node.js REST APIs (~1,150 RPS under 500–2,000 VUs), and serving PyTorch and XGBoost models via FastAPI.",
  email: "barivazhagan7@gmail.com",
  phone: "+91-7806870589",
  github: "https://github.com/arivazhagan-b",
  linkedin: "https://www.linkedin.com/in/arivazhagan-b",
  leetcode: "https://leetcode.com/u/arivazhagan-b",
  portfolio: "https://arivazhagan.dev",
  resumeDriveUrl: "https://drive.google.com/file/d/1kTywN31pZTWWvScLWsiyvxWuVG2qwYJr/view?usp=sharing",
  resumeDownloadUrl: "https://drive.google.com/uc?export=download&id=1kTywN31pZTWWvScLWsiyvxWuVG2qwYJr",
  status: "Available for Software Engineer, Backend & Full-Stack roles",
  location: "Coimbatore, Tamil Nadu (Open to Relocate)",
};

export const keyMetrics: MetricItem[] = [
  {
    value: "~1,150 RPS",
    label: "Sustained Throughput",
    detail: "k6 load-tested (500–2,000 VUs on AWS EC2) at <165ms p95",
  },
  {
    value: "~45%",
    label: "Faster Batch Reports",
    detail: "Optimized MariaDB queries & background jobs across 6+ ERP workflows",
  },
  {
    value: "400+",
    label: "LeetCode Problems",
    detail: "220+ Medium, 45+ Hard | Contest Rating: 1,680",
  },
  {
    value: "0.91 F1",
    label: "PyTorch CNN Score",
    detail: "Leaf-disease classification on PlantVillage validation split",
  },
];

export const experienceData: ExperienceItem[] = [
  {
    company: "Aerele Technologies",
    role: "Software Developer Intern",
    period: "July 2026 – Present",
    employmentType: "Internship",
    description: "Engineering backend modules, RESTful integrations, and automated testing pipelines on Frappe Framework and ERPNext across inventory and order-management workflows.",
    responsibilities: [
      "Engineered backend modules and RESTful integrations in Python and JavaScript (Frappe Framework / ERPNext) across inventory and order-management workflows, implementing RBAC, server-side validation, and approval state machines.",
      "Optimized MariaDB queries and built scheduled background jobs for asynchronous document-lifecycle processing, cutting batch report generation time by ~45% across 6+ internal enterprise workflows.",
      "Authored automated integration tests and enforced schema and API validation checks across 20+ production pull requests, reducing QA regression defects during peer code reviews.",
    ],
    highlights: [
      {
        title: "Backend Modules & Workflows",
        detail: "Engineered backend modules and RESTful integrations in Python and JavaScript (Frappe Framework / ERPNext) across inventory and order-management workflows, implementing RBAC, server-side validation, and approval state machines.",
      },
      {
        title: "Query & Job Optimization",
        detail: "Optimized MariaDB queries and built scheduled background jobs for asynchronous document-lifecycle processing, cutting batch report generation time by ~45% across 6+ internal enterprise workflows.",
      },
      {
        title: "Testing & Code Quality",
        detail: "Authored automated integration tests and enforced schema and API validation checks across 20+ production pull requests, reducing QA regression defects during peer code reviews.",
      },
    ],
    technologies: [
      "Python",
      "JavaScript (ES6+)",
      "Frappe Framework",
      "ERPNext",
      "REST APIs",
      "MariaDB",
      "RBAC",
      "Background Jobs",
      "Integration Testing",
    ],
    companyUrl: "https://aerele.in/",
  },
];

export const projectsData: ProjectItem[] = [
  {
    id: "gm-portal",
    name: "GM Portal",
    tagline: "Group Lifecycle & Evaluation Platform",
    problem: "High-volume group lifecycle transitions and evaluation queries suffered from slow relational lookups (320ms p95) and concurrency bottlenecks without automated phase progression or real-time alerts.",
    approach: "Architected a clustered Node.js and TypeScript REST backend backed by MySQL 8 with composite B-Tree covering indexes and Redis read-through caching. Added event-driven cron workers, authenticated Socket.IO rooms, Google Gemini API query triage, Docker/Nginx containerization, and GitHub Actions CI.",
    results: [
      "Cut query p95 latency from 320ms to 18ms using composite B-Tree covering indexes (verified via EXPLAIN ANALYZE) and Redis read-through caching.",
      "Sustained ~1,150 RPS at <75ms p50 and <165ms p95 latency under 500–2,000 VUs with rate limiting on AWS EC2 t3.medium via k6.",
      "Automated phase finalization with event-driven cron workers, authenticated Socket.IO alerts, and Google Gemini API query triage.",
      "Containerized services with Docker and Nginx; configured GitHub Actions CI running Jest / Supertest API test suites on every PR.",
    ],
    metrics: [
      {
        value: "~1,150 RPS",
        label: "Sustained Throughput",
        context: "500–2,000 VUs on AWS EC2 t3.medium (<75ms p50, <165ms p95)",
      },
      {
        value: "18ms",
        label: "Query p95 Latency",
        context: "Reduced from 320ms via B-Tree covering indexes & Redis",
      },
      {
        value: "CI / CD",
        label: "Docker + GitHub Actions",
        context: "Containerized with Nginx; Jest / Supertest suites on every PR",
      },
    ],
    technologies: [
      "TypeScript",
      "Node.js",
      "Express.js",
      "React 19",
      "Redux Toolkit",
      "MySQL 8",
      "Redis",
      "Socket.IO",
      "Docker",
      "Nginx",
      "AWS EC2",
      "GitHub Actions",
      "Jest",
      "Supertest",
      "k6",
      "Google Gemini API",
    ],
    highlights: [
      "Clustered Node.js REST backend with MySQL 8 composite B-Tree covering indexes verified via EXPLAIN ANALYZE",
      "k6 load testing (500–2,000 VUs) with rate limiting sustaining ~1,150 RPS on AWS EC2 t3.medium",
      "Event-driven cron workers, authenticated Socket.IO rooms, and Google Gemini API automated query triage",
      "Docker + Nginx containerization with automated Jest / Supertest API test suites in GitHub Actions CI",
    ],
    architectureOverview: "Clustered TypeScript/Node.js REST APIs sit behind Nginx in Docker containers on AWS EC2, paired with MySQL 8 (covering B-Tree indexes) and Redis read-through caching. Event-driven cron workers handle phase finalization, authenticated Socket.IO rooms stream real-time alerts, and Google Gemini API automates query triage.",
    githubUrl: "https://github.com/arivazhagan-b",
  },
  {
    id: "cropio",
    name: "Cropio",
    tagline: "AI-Powered Farm-to-Market Platform",
    problem: "Farmers and agricultural dealers lacked unified real-time price discovery, resilient external mandi/weather/subsidy data aggregation, and fast ML-driven crop disease and soil advisory.",
    approach: "Built a real-time dealer marketplace using React.js, Node.js, Express.js, MongoDB, and authenticated Socket.IO channels, paired with a Redis-cached external API aggregator and a decoupled Python FastAPI ML microservice.",
    results: [
      "Built a real-time dealer marketplace supporting live crop-price updates, produce bidding, and inventory matching over authenticated Socket.IO channels and Express.js REST APIs.",
      "Developed an aggregation engine combining 5+ external mandi, weather, and subsidy APIs with Redis TTL caching and graceful fallback handling to prevent upstream rate-limit failures.",
      "Served a PyTorch CNN (leaf-disease classification, 0.91 F1-score on PlantVillage validation split) and an XGBoost crop-recommendation model via a decoupled FastAPI microservice consumed by Node.js.",
    ],
    metrics: [
      {
        value: "0.91 F1",
        label: "PyTorch CNN Score",
        context: "Leaf-disease classification on PlantVillage validation split",
      },
      {
        value: "5+",
        label: "External APIs Aggregated",
        context: "Mandi, weather & subsidy streams with Redis TTL & fallbacks",
      },
      {
        value: "FastAPI",
        label: "Decoupled ML Service",
        context: "Serving PyTorch CNN & XGBoost models to Node.js",
      },
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redis",
      "Socket.IO",
      "Python",
      "FastAPI",
      "PyTorch",
      "XGBoost",
    ],
    highlights: [
      "Authenticated Socket.IO channels and Express.js REST APIs for live crop-price updates, bidding, and inventory matching",
      "Multi-source aggregation engine across 5+ external mandi, weather, and subsidy APIs with Redis TTL caching and graceful fallbacks",
      "PyTorch CNN achieving 0.91 F1-score on the PlantVillage validation split for leaf-disease classification",
      "XGBoost crop-recommendation model served alongside PyTorch via a decoupled FastAPI microservice",
    ],
    architectureOverview: "A React.js frontend connects to an Express.js/Node.js backend backed by MongoDB, Redis TTL caching, and authenticated Socket.IO channels for real-time bidding and price updates. ML inference runs in a decoupled Python FastAPI microservice serving both the PyTorch CNN and XGBoost models.",
    githubUrl: "https://github.com/arivazhagan-b",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    description: "Core programming languages used for backend systems, scripting, querying, and algorithmic problem solving.",
    skills: ["TypeScript", "JavaScript (ES6+)", "Python", "SQL", "Java"],
  },
  {
    category: "Backend & Systems",
    description: "Server frameworks, real-time messaging protocols, and enterprise ERP platforms.",
    skills: ["Node.js", "Express.js", "REST APIs", "Socket.IO", "FastAPI", "Frappe Framework", "ERPNext"],
  },
  {
    category: "Frontend",
    description: "Modern component-based web interfaces and predictable client state management.",
    skills: ["React.js", "Redux Toolkit"],
  },
  {
    category: "Databases & Caching",
    description: "Relational, document, and in-memory data stores with query optimization and caching.",
    skills: ["MySQL 8", "MariaDB", "MongoDB", "Redis"],
  },
  {
    category: "Cloud, DevOps & Testing",
    description: "Cloud infrastructure, containerization, reverse proxies, CI/CD, and automated load/API testing.",
    skills: ["AWS (EC2, RDS, S3)", "Docker", "Nginx", "Git", "GitHub Actions (CI/CD)", "Jest", "Supertest", "k6"],
  },
];

export const achievementsData: AchievementItem[] = [
  {
    title: "Solved 400+ Problems on LeetCode",
    organization: "LeetCode",
    type: "competitive-programming",
    detail: "Solved 400+ algorithmic problems on LeetCode including 220+ Medium and 45+ Hard problems with a Contest Rating of 1,680.",
    credentialUrl: "https://leetcode.com/u/arivazhagan-b",
  },
  {
    title: "Upstream Frappe / ERPNext Contributions",
    organization: "Open Source",
    type: "open-source",
    detail: "Contributed 2 validation and bug-fix pull requests to upstream Frappe / ERPNext repositories.",
    credentialUrl: "https://github.com/arivazhagan-b",
  },
];

export const educationData: EducationItem[] = [
  {
    institution: "Bannari Amman Institute of Technology",
    degree: "B.E. in Computer Science and Engineering",
    duration: "2023 – May 2027",
    academicResult: "CGPA: 7.6 / 10.0",
    details: [
      "Relevant Coursework: Data Structures & Algorithms, Database Management Systems, Operating Systems, Computer Networks.",
      "Applied engineering focus on scalable backend systems, database query optimization, enterprise ERP workflows, and decoupled ML services.",
    ],
  },
];
