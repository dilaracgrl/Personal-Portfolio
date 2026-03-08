export type TimelineType = "work" | "education" | "certification";

export interface TimelineEntry {
  type: TimelineType;
  title: string;
  organisation: string;
  startDate: string;
  endDate: string;
  description: string;
  achievements?: string[];
  technologies?: string[];
}

export const timeline: TimelineEntry[] = [
  {
    type: "education",
    title: "Undergraduate",
    organisation: "University College London (UCL)",
    startDate: "2022",
    endDate: "Present",
    description: "Studying at UCL with a focus on data science, analytics, and related disciplines. Active in student representation and extracurricular projects.",
    achievements: [
      "Representing 200+ students in my cohort",
      "1st Place Design Sprint Winner",
    ],
    technologies: ["Python", "R", "SQL", "Machine Learning", "NLP"],
  },
  {
    type: "certification",
    title: "Design Sprint — 1st Place",
    organisation: "UCL",
    startDate: "2024",
    endDate: "2024",
    description: "Won first place in a design sprint, combining problem-solving, teamwork, and rapid prototyping.",
    achievements: [],
    technologies: [],
  },
];
