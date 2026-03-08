"use client";

import { motion } from "framer-motion";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export default function Badge({ children, className = "" }: BadgeProps) {
  return (
    <motion.span
      whileHover={{ scale: 1.05, backgroundColor: "var(--bg-accent)" }}
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-accent-light/30 text-text-primary ${className}`}
    >
      {children}
    </motion.span>
  );
}
