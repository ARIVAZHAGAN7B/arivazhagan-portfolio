export interface PersonalInfo {
  name: string;
  role: string;
  tagline: string;
  summary: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  leetcode?: string;
  portfolio: string;
  resumeDriveUrl: string;
  resumeDownloadUrl: string;
  status: string;
  location?: string;
}

export interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

export interface ExperienceHighlight {
  title: string;
  detail: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  employmentType: string;
  description: string;
  responsibilities: string[];
  highlights?: ExperienceHighlight[];
  technologies: string[];
  companyUrl?: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  problem: string;
  approach: string;
  results: string[];
  metrics: { label: string; value: string; context: string }[];
  technologies: string[];
  highlights: string[];
  architectureOverview: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface SkillGroup {
  category: string;
  description: string;
  skills: string[];
}

export interface AchievementItem {
  title: string;
  organization: string;
  type: 'competitive-programming' | 'open-source' | 'certification';
  detail: string;
  credentialUrl?: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  duration: string;
  academicResult: string;
  details: string[];
}
