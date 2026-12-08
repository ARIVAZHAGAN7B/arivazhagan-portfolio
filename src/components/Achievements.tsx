import React from 'react';
import { achievementsData } from '../data/portfolioData';
import { Award, Code2, ExternalLink, CheckCircle2, GitPullRequest } from 'lucide-react';

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-16 md:py-24 border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-2 font-mono">
            <span>05. Recognition</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Achievements & Open Source
          </h2>
          <p className="mt-2 text-base text-slate-600 dark:text-slate-400 max-w-2xl">
            Competitive programming milestones and upstream open-source contributions.
          </p>
        </div>

        {/* Cards Grid */}
        <div className={`grid grid-cols-1 ${achievementsData.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'} gap-6`}>
          {achievementsData.map((item, idx) => {
            const isLeetCode = item.type === 'competitive-programming';
            const isOpenSource = item.type === 'open-source';
            const badgeLabel = isLeetCode ? 'Problem Solving' : isOpenSource ? 'Open Source' : 'Certification';
            const footerLabel = isOpenSource ? 'Upstream Contributions' : 'Verified Profile';
            
            return (
              <div
                key={idx}
                className={`p-6 sm:p-7 rounded-2xl border transition-all flex flex-col justify-between ${
                  isLeetCode 
                    ? 'border-emerald-500/40 bg-emerald-50/20 dark:bg-emerald-950/15 ring-1 ring-emerald-500/20 shadow-sm'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 hover:border-slate-300 dark:hover:border-slate-700 shadow-sm'
                }`}
              >
                <div>
                  {/* Badge & Organization */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2">
                      <div className={`p-2 rounded-lg ${
                        isLeetCode 
                          ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-500/20' 
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}>
                        {isLeetCode ? (
                          <Code2 className="w-4 h-4" />
                        ) : isOpenSource ? (
                          <GitPullRequest className="w-4 h-4 text-emerald-500" />
                        ) : (
                          <Award className="w-4 h-4 text-emerald-500" />
                        )}
                      </div>
                      <span className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {item.organization}
                      </span>
                    </div>

                    <span className={`px-2 py-0.5 rounded-full text-[11px] font-mono font-medium ${
                      isLeetCode 
                        ? 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300' 
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                    }`}>
                      {badgeLabel}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight mb-2.5">
                    {item.title}
                  </h3>

                  {/* Detail */}
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4 text-justify">
                    {item.detail}
                  </p>
                </div>

                {/* Footer status */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{footerLabel}</span>
                  </span>

                  {item.credentialUrl && (
                    <a
                      href={item.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 inline-flex items-center gap-1 font-mono text-[11px]"
                    >
                      <span>Profile</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
