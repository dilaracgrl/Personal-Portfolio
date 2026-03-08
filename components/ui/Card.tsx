"use client";

import { motion } from "framer-motion";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className = "", hover = true }: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, boxShadow: "0 8px 32px rgba(44, 44, 44, 0.08)" } : undefined}
      transition={{ duration: 0.2 }}
      className={`rounded-editorial-lg bg-secondary border border-border/50 shadow-soft p-6 ${className}`}
    >
      {children}
    </motion.div>
  );
}
