"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { X } from "lucide-react";

const itemVariants = {
  closed: { x: 50, opacity: 0 },
  open: (i: number) => ({
    x: 0,
    opacity: 1,
    transition: { delay: 0.1 + i * 0.05 },
  }),
};

export default function MobileMenu({
  onClose,
  links,
  pathname,
}: {
  onClose: () => void;
  links: { href: string; label: string }[];
  pathname: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[60] bg-accent-dark"
    >
      <div className="flex flex-col h-full justify-center items-center gap-8 px-8">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-editorial text-text-on-accent hover:bg-white/10 transition-colors"
          aria-label="Close menu"
        >
          <X className="w-6 h-6" />
        </button>

        {links.map((link, i) => {
          const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
          return (
            <motion.div
              key={link.href}
              custom={i}
              variants={itemVariants}
              initial="closed"
              animate="open"
            >
              <Link
                href={link.href}
                onClick={onClose}
                className={`block font-display text-3xl text-text-on-accent hover:opacity-90 transition-opacity ${
                  isActive ? "underline underline-offset-4 decoration-highlight" : ""
                }`}
              >
                {link.label}
              </Link>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
