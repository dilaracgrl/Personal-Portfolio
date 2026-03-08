"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Badge from "@/components/ui/Badge";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <Link href={`/projects/${project.slug}`} className="block">
        <div className="relative rounded-editorial-lg overflow-hidden bg-secondary border border-border shadow-soft hover:shadow-soft-lg transition-shadow duration-300">
          <div className="aspect-[8/5] relative overflow-hidden">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-accent-dark/0 group-hover:bg-accent-dark/60 transition-colors duration-300 flex items-end p-6">
              <p className="text-text-on-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm line-clamp-2">
                {project.description}
              </p>
            </div>
          </div>
          <div className="p-6">
            <h3 className="font-display text-xl text-text-primary group-hover:text-accent transition-colors">
              {project.title}
            </h3>
            <p className="text-text-secondary text-sm mt-2 line-clamp-2">{project.description}</p>
            <div className="flex flex-wrap gap-2 mt-4">
              {project.tags.slice(0, 4).map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>
            <span className="inline-flex items-center gap-1 mt-4 text-accent font-medium text-sm group-hover:gap-2 transition-all">
              View Project
              <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
