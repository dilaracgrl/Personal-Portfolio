"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProjectCard from "./ProjectCard";
import { projects, type ProjectCategory } from "@/data/projects";

const filters: { value: ProjectCategory | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "web", label: "Web" },
  { value: "mobile", label: "Mobile" },
  { value: "design", label: "Design" },
  { value: "other", label: "Other" },
];

export default function ProjectGrid() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory | "all">("all");

  const filtered =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section className="py-12 lg:py-16">
      <div className="flex flex-wrap gap-2 justify-center mb-12">
        {filters.map((f) => (
          <motion.button
            key={f.value}
            onClick={() => setActiveFilter(f.value)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              activeFilter === f.value
                ? "bg-accent text-text-on-accent"
                : "bg-secondary text-text-primary hover:bg-accent-light/30 border border-border"
            }`}
          >
            {f.label}
          </motion.button>
        ))}
      </div>

      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
