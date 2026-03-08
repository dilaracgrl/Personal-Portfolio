export type SkillCategory =
  | "languages"
  | "tools"
  | "techniques"
  | "soft"
  | "spoken";

export interface Skill {
  name: string;
  category: SkillCategory;
  proficiency: number; // 1-5 (used for bar display; spoken is descriptive)
  icon?: string;
}

export const skills: Skill[] = [
  // Languages & Querying
  { name: "Python", category: "languages", proficiency: 5 },
  { name: "R", category: "languages", proficiency: 4 },
  { name: "SQL", category: "languages", proficiency: 5 },
  { name: "HTML/CSS", category: "languages", proficiency: 4 },
  // Tools & Platforms
  { name: "Git", category: "tools", proficiency: 5 },
  { name: "Jupyter", category: "tools", proficiency: 5 },
  { name: "Celonis Process Mining", category: "tools", proficiency: 3 },
  { name: "Google Ads", category: "tools", proficiency: 3 },
  { name: "Meta Business Suite", category: "tools", proficiency: 3 },
  // Techniques
  { name: "Machine Learning", category: "techniques", proficiency: 4 },
  { name: "Predictive Modelling", category: "techniques", proficiency: 4 },
  { name: "NLP", category: "techniques", proficiency: 4 },
  { name: "ETL Pipelines", category: "techniques", proficiency: 4 },
  { name: "Data Engineering", category: "techniques", proficiency: 4 },
  { name: "Classification", category: "techniques", proficiency: 4 },
  { name: "Feature Engineering", category: "techniques", proficiency: 4 },
  // Soft Skills
  { name: "Team Leadership", category: "soft", proficiency: 5 },
  { name: "Marketing Strategy", category: "soft", proficiency: 4 },
  { name: "Cross-functional Collaboration", category: "soft", proficiency: 5 },
  { name: "Public Speaking", category: "soft", proficiency: 5 },
  // Spoken Languages (display only)
  { name: "English (fluent)", category: "spoken", proficiency: 5 },
  { name: "Turkish (native)", category: "spoken", proficiency: 5 },
];

export const skillCategories: Record<SkillCategory, string> = {
  languages: "Languages & Querying",
  tools: "Tools & Platforms",
  techniques: "Techniques",
  soft: "Soft Skills",
  spoken: "Spoken Languages",
};
