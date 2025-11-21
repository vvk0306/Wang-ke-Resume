export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  achievements?: string[]; // Optional specific highlights if we want to break them out
}

export interface ProjectItem {
  name: string;
  role: string;
  period: string;
  location: string;
  description: string[];
  results?: string[];
}

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
  major: string;
}

export interface ProfileData {
  name: string;
  title: string;
  phone: string;
  email: string;
  summary: string;
  education: EducationItem;
  skills: string[];
  tools: string[];
  interests: string[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
}