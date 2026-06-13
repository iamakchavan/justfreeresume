export interface PersonalDetails {
  fullName: string;
  email: string;
  phone: string;
  linkedin: string;
  summary: string;
}

export interface EducationItem {
  college: string;
  degree: string;
  year: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  description: string;
}

export interface ProjectItem {
  title: string;
  stack: string;
  description: string;
}

export interface ResumeData {
  personal: PersonalDetails;
  education: EducationItem[];
  experience: ExperienceItem[];
  skills: string[];
  projects: ProjectItem[];
  certifications: string[];
  languages: string[];
}

export type TemplateType = 'minimal' | 'sidebar' | 'executive' | 'compact' | 'creative';
