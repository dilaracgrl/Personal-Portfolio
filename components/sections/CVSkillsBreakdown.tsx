"use client";

import { motion } from "framer-motion";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { skills, skillCategories, type SkillCategory } from "@/data/skills";

const categories: SkillCategory[] = ["languages", "tools", "techniques", "soft", "spoken"];

export default function CVSkillsBreakdown() {
  return (
    <div className="space-y-8">
      {categories.map((cat) => {
        const categorySkills = skills.filter((s) => s.category === cat);
        if (categorySkills.length === 0) return null;
        return (
          <ScrollReveal key={cat}>
            <div>
              <h3 className="text-sm uppercase tracking-widest text-accent font-medium mb-4">
                {skillCategories[cat]}
              </h3>
              <div className="space-y-3">
                {categorySkills.map((skill) => (
                  <div key={skill.name} className="flex items-center gap-4">
                    <span className="w-32 text-text-primary font-medium shrink-0">
                      {skill.name}
                    </span>
                    <div className="flex-1 h-2 bg-border rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(skill.proficiency / 5) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="h-full bg-accent rounded-full"
                      />
                    </div>
                    <span className="text-text-secondary text-sm w-8">
                      {skill.proficiency}/5
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        );
      })}
    </div>
  );
}
