export interface TableData {
  headers: string[];
  rows: string[][];
}

export interface CaseStudyPage {
  pageNumber: number;
  section: string;
  title: string;
  subtitle: string;
  text: string;
  steps?: string[];
  stats?: { label: string; value: string }[];
  code?: string;
  tableData?: TableData;
  conclusion?: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  skills: string[];
  technologies: string[];
  thumbnail: string;
  accentColor: string;
  glowColor: string;
  projectUrl: string;
  githubUrl?: string;
  pages: CaseStudyPage[];
}

export interface SkillNode {
  name: string;
  x: number; // percentage coordinate 0-100
  y: number; // percentage coordinate 0-100
  size: number; // physical radius
  category: "Data" | "Python" | "SQL" | "Business Intelligence" | "Core";
  concepts: string[];
  learningOutcomes: string[];
  futureGoals: string[];
  projects: string[]; // Project IDs related to this skill
}
