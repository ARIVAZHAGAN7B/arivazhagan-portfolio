import React from 'react';
import { experienceData } from '../data/portfolioData';
import { Calendar, Shield, Layers, ExternalLink } from 'lucide-react';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-16 md:py-20 border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-50/50 dark:bg-[#0d121c]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-2 font-mono">
            <span>02. Experience</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Professional Engineering Experience
          </h2>
          <p className="mt-2 text-base text-slate-600 dark:text-slate-400 max-w-3xl">
            Direct hands-on engineering work delivered in enterprise environments.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="space-y-8">
          {experienceData.map((exp, index) => (
            <div 
              key={index}
              className="relative p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 shadow-sm transition-all hover:border-slate-300 dark:hover:border-slate-700"
            >
              {/* Header Info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-5 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      {exp.role}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                      {exp.employmentType}
                    </span>
                  </div>
                  {exp.companyUrl ? (
                    <a
                      href={exp.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-semibold text-emerald-600 dark:text-emerald-400 mt-0.5 inline-flex items-center gap-1.5 hover:underline"
                      title={`Visit ${exp.company} website`}
                    >
                      <span>{exp.company}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-emerald-500" />
                    </a>
                  ) : (
                    <div className="text-base font-semibold text-emerald-600 dark:text-emerald-400 mt-0.5">
                      {exp.company}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-lg w-fit">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span>{exp.period}</span>
                </div>
              </div>

              {/* High-level Description */}
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 mb-6 leading-relaxed text-justify">
                {exp.description}
              </p>

              {/* Core Engineering Responsibilities Breakdown */}
              <div className="space-y-4 mb-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 font-mono">
                  Key Technical Responsibilities & Systems Built
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Item 1 */}
                  <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-950/40">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 mt-0.5">
                        <Layers className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-slate-900 dark:text-white mb-1">
                          ERP Modules & Custom DocTypes
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed text-justify">
                          Designed and implemented ERP modules using Frappe Framework and ERPNext, developing custom DocTypes, workflows, reports, and business automation.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Item 2 */}
                  <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-950/40">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 mt-0.5">
                        <Shield className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-slate-900 dark:text-white mb-1">
                          RBAC, Validation & Background Jobs
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed text-justify">
                          Implemented role-based access control, server-side validation, scheduled background jobs, and document lifecycle automation across enterprise workflows.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Technologies Utilized */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 font-mono mb-2.5">
                  Platform & Technologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
