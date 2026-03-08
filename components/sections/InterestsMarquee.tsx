"use client";

import { motion } from "framer-motion";
import { interests } from "@/data/interests";

export default function InterestsMarquee() {
  const duplicated = [...interests, ...interests];

  return (
    <section className="py-16 bg-secondary overflow-hidden">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-display text-section text-center text-text-primary mb-10 px-4"
      >
        What I Love
      </motion.h2>

      <div className="relative hidden md:block">
        <motion.div
          className="flex gap-4 w-max"
          animate={{ x: [0, -((interests.length * 180) + 32)] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        >
          {duplicated.map((interest, i) => (
            <motion.div
              key={`${interest.label}-${i}`}
              whileHover={{ scale: 1.05 }}
              className="group shrink-0 w-[160px] rounded-editorial-lg bg-primary border border-border shadow-soft p-4 flex flex-col items-center gap-2 cursor-default"
            >
              <span className="text-2xl" role="img" aria-hidden>
                {interest.emoji}
              </span>
              <span className="font-medium text-text-primary text-sm">{interest.label}</span>
              <span className="text-xs text-text-secondary text-center leading-tight opacity-0 group-hover:opacity-100 transition-opacity h-8">
                {interest.detail}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Static bento grid for mobile / fallback - show first row as grid */}
      <div className="mt-10 px-4 md:hidden">
        <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
          {interests.slice(0, 6).map((interest, i) => (
            <motion.div
              key={interest.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.02 }}
              className="rounded-editorial bg-primary border border-border p-3 flex items-center gap-2"
            >
              <span className="text-xl">{interest.emoji}</span>
              <span className="font-medium text-text-primary text-sm">{interest.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
