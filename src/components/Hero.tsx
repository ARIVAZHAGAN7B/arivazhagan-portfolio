import React from 'react';
import { personalInfo, keyMetrics } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './Icons';
import { 
  ArrowRight, 
  Download, 
  Mail, 
  Phone,
  MapPin,
  Code2
} from 'lucide-react';

export const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -80;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative pt-12 pb-16 md:pt-20 md:pb-24 overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80 bg-grid-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Availability / Status Pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-50/80 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 text-xs font-medium mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>Software Developer Intern @ <a href="https://aerele.in/" target="_blank" rel="noopener noreferrer" className="font-semibold underline decoration-emerald-500/40 hover:decoration-emerald-500 hover:text-emerald-900 dark:hover:text-emerald-200 transition-colors">Aerele Technologies</a></span>
          <span className="text-slate-400 dark:text-slate-600">•</span>
          <span className="text-slate-600 dark:text-slate-400">Available for Software Engineering Roles</span>
        </div>

        {/* Main Heading & Positioning */}
        <div className="max-w-5xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
            Hi, I'm <span className="text-emerald-600 dark:text-emerald-400">{personalInfo.name}</span>
          </h1>
          
          <h2 className="text-xl sm:text-2xl font-semibold text-slate-700 dark:text-slate-200 tracking-tight mb-4 flex items-center gap-2">
            <span>{personalInfo.role}</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-8 text-justify">
            {personalInfo.summary}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-10">
            <button
              onClick={() => scrollTo('projects')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 text-white font-medium text-sm transition-all shadow-sm shadow-emerald-500/20 active:scale-[0.99]"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => scrollTo('experience')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/80 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-medium text-sm transition-all shadow-sm"
            >
              <span>View Experience</span>
            </button>

            <a
              href={personalInfo.resumeDownloadUrl}
              download="Arivazhagan_B_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-emerald-500/40 bg-emerald-50/60 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 font-medium text-sm transition-all shadow-sm"
              title="Download Resume PDF"
            >
              <Download className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Download Resume</span>
            </a>

            <button
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              <span>Get In Touch</span>
            </button>
          </div>

          {/* Quick Contact & Profile Badges */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-400 pt-4 border-t border-slate-200/80 dark:border-slate-800/80">
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-1.5 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors font-mono"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{personalInfo.email}</span>
            </a>
            <span className="hidden sm:inline text-slate-300 dark:text-slate-700">|</span>
            <a
              href={`tel:${personalInfo.phone}`}
              className="inline-flex items-center gap-1.5 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors font-mono"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{personalInfo.phone}</span>
            </a>
            <span className="hidden sm:inline text-slate-300 dark:text-slate-700">|</span>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <span className="hidden sm:inline text-slate-300 dark:text-slate-700">|</span>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#0a66c2] dark:hover:text-[#388bfd] transition-colors"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
            {personalInfo.leetcode && (
              <>
                <span className="hidden sm:inline text-slate-300 dark:text-slate-700">|</span>
                <a
                  href={personalInfo.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>LeetCode</span>
                </a>
              </>
            )}
            {personalInfo.location && (
              <>
                <span className="hidden sm:inline text-slate-300 dark:text-slate-700">|</span>
                <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{personalInfo.location}</span>
                </span>
              </>
            )}
          </div>
        </div>

        {/* Highlighted Engineering Metrics Grid */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          {keyMetrics.map((metric, idx) => (
            <div 
              key={idx} 
              className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm transition-all hover:border-emerald-500/40 group"
            >
              <div className="text-2xl sm:text-3xl font-bold font-mono text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                {metric.value}
              </div>
              <div className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 mt-1">
                {metric.label}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-snug">
                {metric.detail}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
