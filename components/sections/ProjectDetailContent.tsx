"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import type { Project } from "@/data/projects";
import Badge from "@/components/ui/Badge";
import PageTransition from "@/components/layout/PageTransition";

interface ProjectDetailContentProps {
  project: Project;
  prevProject: Project | null;
  nextProject: Project | null;
}

export default function ProjectDetailContent({
  project,
  prevProject,
  nextProject,
}: ProjectDetailContentProps) {
  return (
    <PageTransition>
      <article>
        <div className="pt-24 pb-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-text-secondary hover:text-accent transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Projects
            </Link>
          </div>
        </div>

        <div className="relative w-full aspect-[21/9] lg:aspect-[3/1]">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
          <div className="noise-overlay" aria-hidden />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <header>
            <h1 className="font-display text-section text-text-primary">{project.title}</h1>
            <p className="text-text-secondary mt-2">
              {project.date} · {project.role}
            </p>
            <div className="flex flex-wrap gap-2 mt-4">
              {project.tags.map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>
            <div className="flex flex-wrap gap-4 mt-6">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-accent hover:underline"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live site
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-accent hover:underline"
                >
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
              )}
            </div>
          </header>

          <div className="prose prose-lg mt-12 max-w-none">
            <p className="text-text-primary leading-relaxed" style={{ lineHeight: 1.75 }}>
              {project.longDescription}
            </p>

            {project.problem && (
              <section className="mt-12">
                <h2 className="font-display text-xl text-text-primary mb-2">Problem</h2>
                <p className="text-text-secondary">{project.problem}</p>
              </section>
            )}
            {project.approach && (
              <section className="mt-8">
                <h2 className="font-display text-xl text-text-primary mb-2">Approach</h2>
                <p className="text-text-secondary">{project.approach}</p>
              </section>
            )}
            {project.outcome && (
              <section className="mt-8">
                <h2 className="font-display text-xl text-text-primary mb-2">Outcome</h2>
                <p className="text-text-secondary">{project.outcome}</p>
              </section>
            )}

            {project.gallery && project.gallery.length > 0 && (
              <section className="mt-12">
                <h2 className="font-display text-xl text-text-primary mb-4">Gallery</h2>
                <div className="grid grid-cols-1 gap-4">
                  {project.gallery.map((src, i) => (
                    <div key={i} className="relative aspect-video rounded-editorial overflow-hidden">
                      <Image
                        src={src}
                        alt={`Screenshot ${i + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 800px"
                      />
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          <nav
            className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row gap-4 justify-between"
            aria-label="Project navigation"
          >
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.slug}`}
                className="inline-flex items-center gap-2 text-accent hover:underline"
              >
                <ArrowLeft className="w-4 h-4" />
                {prevProject.title}
              </Link>
            ) : (
              <span />
            )}
            {nextProject ? (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="inline-flex items-center gap-2 text-accent hover:underline sm:ml-auto"
              >
                {nextProject.title}
                <ExternalLink className="w-4 h-4 rotate-180" />
              </Link>
            ) : null}
          </nav>
        </div>
      </article>
    </PageTransition>
  );
}
