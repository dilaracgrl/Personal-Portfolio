import { Metadata } from "next";
import Link from "next/link";
import { Download } from "lucide-react";
import PageTransition from "@/components/layout/PageTransition";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Timeline from "@/components/sections/Timeline";
import { timeline } from "@/data/timeline";
import CVSkillsBreakdown from "@/components/sections/CVSkillsBreakdown";

export const metadata: Metadata = {
  title: "CV",
  description:
    "Experience, education, and skills of Dilara Cigerli — UCL student and data science enthusiast.",
};

export default function CVPage() {
  const certifications = timeline.filter((e) => e.type === "certification");

  return (
    <PageTransition>
      <section className="pt-28 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <h1 className="font-display text-hero text-text-primary">My Journey</h1>
            <p className="mt-4 text-text-secondary text-lg max-w-xl">
              Experience, education, and continuous learning.
            </p>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-editorial bg-accent text-text-on-accent font-medium hover:bg-accent-dark transition-colors shadow-soft"
            >
              <Download className="w-5 h-5" />
              Download CV
            </a>
          </ScrollReveal>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 pb-16">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <h2 className="font-display text-section text-text-primary mb-10">
              Experience & Education
            </h2>
          </ScrollReveal>
          <Timeline />
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <h2 className="font-display text-section text-text-primary mb-10">
              Skills Breakdown
            </h2>
          </ScrollReveal>
          <CVSkillsBreakdown />
        </div>
      </section>

      {certifications.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <ScrollReveal>
              <h2 className="font-display text-section text-text-primary mb-8">
                Awards & Certifications
              </h2>
            </ScrollReveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {certifications.map((c) => (
                <ScrollReveal key={c.title}>
                  <div className="rounded-editorial-lg bg-secondary border border-border p-6">
                    <h3 className="font-display text-lg text-text-primary">{c.title}</h3>
                    <p className="text-accent text-sm mt-1">{c.organisation}</p>
                    <p className="text-text-secondary text-sm mt-2">{c.endDate}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </PageTransition>
  );
}
