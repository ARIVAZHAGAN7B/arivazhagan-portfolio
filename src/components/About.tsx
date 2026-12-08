import React from 'react';
import { educationData, experienceData } from '../data/portfolioData';
import { 
  Server, 
  Cpu, 
  Database, 
  Code2, 
  CheckCircle2 
} from 'lucide-react';

export const About: React.FC = () => {
  const currentExp = experienceData[0];
  const education = educationData[0];

  const focusAreas = [
    {
      title: "Backend & Distributed Systems",
      desc: "Architecting clustered Node.js/TypeScript REST APIs, B-Tree indexing, Redis caching, and k6 load testing (~1,150 RPS).",
      icon: <Server className="w-4 h-4 text-emerald-500" />,
    },
    {
      title: "Enterprise ERP & Automation",
      desc: "Engineering Frappe & ERPNext modules, RBAC, approval state machines, MariaDB optimization (~45% faster reports), and integration tests.",
      icon: <Database className="w-4 h-4 text-emerald-500" />,
    },
    {
      title: "Applied Machine Learning & Vision",
      desc: "Serving PyTorch CNNs (0.91 F1-score) and XGBoost crop-recommendation models via decoupled FastAPI microservices.",
      icon: <Cpu className="w-4 h-4 text-emerald-500" />,
    },
    {
      title: "DSA & Open Source",
      desc: "400+ problems solved on LeetCode (220+ Medium, 45+ Hard, 1,680 rating) and upstream Frappe / ERPNext PR contributions.",
      icon: <Code2 className="w-4 h-4 text-emerald-500" />,
    },
  ];

  return (
    <section id="about" className="py-16 md:py-20 border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-2 font-mono">
            <span>01. Profile</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Engineering Background & Philosophy
          </h2>
          <p className="mt-2 text-base text-slate-600 dark:text-slate-400 max-w-3xl">
            A software engineer grounded in systems programming, backend scalability, and automated business workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Narrative / Left Column */}
          <div className="lg:col-span-7 space-y-5 text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base text-justify">
            <p>
              I am a Computer Science and Engineering undergraduate at <strong className="text-slate-900 dark:text-white font-semibold">{education.institution}</strong> ({education.duration}, {education.academicResult}) and currently working as a <strong className="text-slate-900 dark:text-white font-semibold">{currentExp.role}</strong> at <a href="https://aerele.in/" target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-emerald-400 font-semibold underline decoration-emerald-500/40 hover:decoration-emerald-500 transition-colors">{currentExp.company}</a>.
            </p>
            <p>
              My work centers on building software that handles real operational stress. In enterprise applications, I build backend modules and RESTful integrations in Python and JavaScript (<strong className="text-slate-900 dark:text-white font-semibold">Frappe Framework</strong> and <strong className="text-slate-900 dark:text-white font-semibold">ERPNext</strong>) with RBAC, approval state machines, optimized MariaDB queries (~45% faster batch reports), and automated integration tests across 20+ production PRs.
            </p>
            <p>
              Beyond ERP systems, I have engineered full-stack architectures like <strong className="text-slate-900 dark:text-white font-semibold">GM Portal</strong>, cutting MySQL 8 query p95 latency from 320ms to 18ms and sustaining ~1,150 RPS under 500–2,000 VUs via k6. On <strong className="text-slate-900 dark:text-white font-semibold">Cropio</strong>, I combined real-time Socket.IO channels, Redis-cached market/weather aggregation, and a decoupled FastAPI microservice serving a PyTorch CNN (0.91 F1-score) and XGBoost model.
            </p>
            <p>
              I prioritize clean backend structure, high reliability, data integrity, and verifiable performance over unnecessary architectural complexity.
            </p>

            {/* Core Focus Cards */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {focusAreas.map((area, idx) => (
                <div 
                  key={idx} 
                  className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/40"
                >
                  <div className="flex items-center gap-2 mb-1.5 font-medium text-xs sm:text-sm text-slate-900 dark:text-white">
                    {area.icon}
                    <span>{area.title}</span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {area.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Facts & Credentials / Right Column */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Quick Facts Card */}
            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 shadow-sm">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-4 pb-2 border-b border-slate-100 dark:border-slate-800 font-mono">
                Technical Snapshot
              </h3>
              
              <dl className="space-y-3.5 text-xs sm:text-sm">
                <div>
                  <dt className="text-slate-500 dark:text-slate-400 text-xs">Current Role</dt>
                  <dd className="font-medium text-slate-900 dark:text-slate-100 mt-0.5">
                    {currentExp.role} @ <a href="https://aerele.in/" target="_blank" rel="noopener noreferrer" className="hover:underline text-emerald-600 dark:text-emerald-400 font-semibold">{currentExp.company}</a>
                  </dd>
                </div>
                
                <div>
                  <dt className="text-slate-500 dark:text-slate-400 text-xs">Academic Degree</dt>
                  <dd className="font-medium text-slate-900 dark:text-slate-100 mt-0.5">
                    {education.degree} ({education.duration})
                  </dd>
                  <dd className="text-xs text-emerald-600 dark:text-emerald-400 font-mono mt-0.5">
                    Academic Standing: {education.academicResult}
                  </dd>
                </div>

                <div>
                  <dt className="text-slate-500 dark:text-slate-400 text-xs">Primary Languages</dt>
                  <dd className="font-mono text-xs text-slate-800 dark:text-slate-200 mt-0.5">
                    TypeScript • JavaScript (ES6+) • Python • SQL • Java
                  </dd>
                </div>

                <div>
                  <dt className="text-slate-500 dark:text-slate-400 text-xs">Backend, Frontend & Data Stack</dt>
                  <dd className="font-mono text-xs text-slate-800 dark:text-slate-200 mt-0.5">
                    Node.js • Express.js • FastAPI • React.js • Frappe • ERPNext • MySQL 8 • MariaDB • MongoDB • Redis
                  </dd>
                </div>

                <div>
                  <dt className="text-slate-500 dark:text-slate-400 text-xs">Cloud, DevOps & Testing</dt>
                  <dd className="font-mono text-xs text-slate-800 dark:text-slate-200 mt-0.5">
                    AWS (EC2, RDS, S3) • Docker • Nginx • GitHub Actions • Jest • Supertest • k6
                  </dd>
                </div>
              </dl>
            </div>

            {/* Hiring Manager Notice */}
            <div className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-50/50 dark:bg-emerald-950/20 text-xs text-slate-700 dark:text-slate-300">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <p>
                  Targeting <strong className="text-emerald-700 dark:text-emerald-300">Software Engineer</strong>, <strong className="text-emerald-700 dark:text-emerald-300">Backend Engineer</strong>, and <strong className="text-emerald-700 dark:text-emerald-300">Full-Stack</strong> positions in high-growth product teams.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
