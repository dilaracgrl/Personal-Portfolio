"use client";

import { motion } from "framer-motion";
import { skills, skillCategories, type SkillCategory } from "@/data/skills";
import ScrollReveal from "@/components/ui/ScrollReveal";

const categories: SkillCategory[] = ["languages", "tools", "techniques", "soft", "spoken"];

export default function SkillsSection() {
  return (
    <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <h2 className="font-display text-section text-text-primary mb-12">
            What I Work With
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
          {categories.map((cat, catIndex) => {
            const categorySkills = skills.filter((s) => s.category === cat);
            if (categorySkills.length === 0) return null;
            return (
              <ScrollReveal key={cat} delay={catIndex * 0.1}>
                <div className="rounded-editorial-lg bg-secondary border border-border/50 p-6">
                  <h3 className="text-sm uppercase tracking-widest text-accent font-medium mb-4">
                    {skillCategories[cat]}
                  </h3>
                  <ul className="space-y-3">
                    {categorySkills.map((skill, i) => (
                      <motion.li
                        key={skill.name}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.05 * i }}
                        className="flex items-center justify-between gap-2"
                      >
                        <span className="flex items-center gap-2 text-text-primary">
                          {skill.icon && (
                            <span className="text-base" role="img" aria-hidden>
                              {skill.icon}
                            </span>
                          )}
                          {skill.name}
                        </span>
                        <div className="flex gap-0.5">
                          {[1, 2, 3, 4, 5].map((level) => (
                            <span
                              key={level}
                              className={`w-2 h-2 rounded-full ${
                                level <= skill.proficiency ? "bg-accent" : "bg-border"
                              }`}
                            />
                          ))}
                        </div>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
