"use client";

import { motion } from "framer-motion";
import { timeline, type TimelineEntry } from "@/data/timeline";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function Timeline() {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" />

      <ul className="space-y-12">
        {timeline.map((entry, i) => (
          <TimelineItem key={`${entry.title}-${entry.startDate}`} entry={entry} index={i} />
        ))}
      </ul>
    </div>
  );
}

function TimelineItem({ entry, index }: { entry: TimelineEntry; index: number }) {
  const isLeft = index % 2 === 0;

  return (
    <ScrollReveal delay={index * 0.1} direction={isLeft ? "left" : "right"}>
      <li
        className={`relative flex flex-col md:flex-row md:items-center gap-4 pl-12 md:pl-0 ${
          isLeft ? "md:flex-row-reverse" : ""
        }`}
      >
        <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-accent border-4 border-primary -translate-x-1/2 z-10" />
        <div
          className={`md:w-1/2 ${isLeft ? "md:text-right md:pr-12" : "md:pl-12"}`}
        >
          <span className="text-sm text-text-secondary font-mono">
            {entry.startDate} – {entry.endDate}
          </span>
        </div>
        <motion.div
          initial={{ opacity: 0, x: isLeft ? -20 : 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className={`md:w-1/2 rounded-editorial-lg bg-secondary border border-border p-6 shadow-soft ${
            isLeft ? "md:mr-12" : "md:ml-12"
          }`}
        >
          <span className="text-xs uppercase tracking-widest text-accent">
            {entry.type}
          </span>
          <h3 className="font-display text-xl text-text-primary mt-1">{entry.title}</h3>
          <p className="text-accent font-medium text-sm">{entry.organisation}</p>
          <p className="text-text-secondary text-sm mt-2 leading-relaxed">
            {entry.description}
          </p>
          {entry.achievements && entry.achievements.length > 0 && (
            <ul className="mt-3 space-y-1 list-disc list-inside text-text-secondary text-sm">
              {entry.achievements.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          )}
          {entry.technologies && entry.technologies.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-3">
              {entry.technologies.map((t) => (
                <span
                  key={t}
                  className="px-2 py-0.5 rounded bg-accent-light/20 text-xs text-text-primary"
                >
                  {t}
                </span>
              ))}
            </div>
          )}
        </motion.div>
      </li>
    </ScrollReveal>
  );
}
