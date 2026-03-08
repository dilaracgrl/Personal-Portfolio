import { Metadata } from "next";
import PageTransition from "@/components/layout/PageTransition";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ProjectGrid from "@/components/sections/ProjectGrid";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected projects by Dilara Cigerli — data science, design sprints, and student work.",
};

export default function ProjectsPage() {
  return (
    <PageTransition>
      <section className="pt-28 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <h1 className="font-display text-hero text-text-primary">My Work</h1>
            <p className="mt-4 text-text-secondary text-lg max-w-xl">
              A selection of projects I&apos;ve worked on — from data science and ML to
              design sprints and collaborative work at UCL.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-7xl mx-auto">
          <ProjectGrid />
        </div>
      </section>
    </PageTransition>
  );
}
