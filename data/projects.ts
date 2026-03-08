export type ProjectCategory = "web" | "mobile" | "design" | "other";

export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  category: ProjectCategory;
  liveUrl?: string;
  githubUrl?: string;
  date: string;
  role: string;
  problem?: string;
  approach?: string;
  outcome?: string;
  gallery?: string[];
}

export const projects: Project[] = [
  {
    slug: "data-science-project",
    title: "Data Science Project",
    description: "A data analytics and machine learning project exploring real-world datasets and building predictive models.",
    longDescription: `A project from my studies at UCL, combining data engineering, exploratory analysis, and machine learning. I worked with Python, SQL, and common ML libraries to clean data, engineer features, and train classification models.`,
    image: "https://placehold.co/800x500/6b7f4e/f5f1eb?text=Data+Science",
    tags: ["Python", "SQL", "Machine Learning", "Jupyter"],
    category: "other",
    date: "2024",
    role: "Solo / Team project",
  },
  {
    slug: "design-sprint-winner",
    title: "Design Sprint — 1st Place",
    description: "Winning project from a UCL design sprint, focusing on rapid prototyping and user-centred solutions.",
    longDescription: `Our team won first place in a design sprint at UCL. We tackled a real problem through structured ideation, prototyping, and testing, delivering a clear solution and presentation under time pressure.`,
    image: "https://placehold.co/800x500/8fa670/f5f1eb?text=Design+Sprint",
    tags: ["Design", "Collaboration", "Problem-solving"],
    category: "design",
    date: "2024",
    role: "Team member",
  },
];
