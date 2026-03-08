"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { useState, useEffect } from "react";

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((i) => (i + 1) % siteConfig.roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[100svh] flex flex-col lg:flex-row overflow-hidden">
      <div className="noise-overlay" aria-hidden />

      {/* Floating background shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] right-[15%] w-3 h-3 rounded-full bg-accent/30"
        />
        <motion.div
          animate={{ y: [0, 15, 0], x: [0, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[30%] left-[10%] w-4 h-4 rounded-full bg-accent-light/20"
        />
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[60%] right-[25%] w-2 h-2 rounded-full bg-accent/25"
        />
      </div>

      {/* Left: text */}
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-12 pt-24 lg:pt-0 order-2 lg:order-1">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-display text-hero font-bold text-text-primary leading-[1.1]"
        >
          <span className="block">{siteConfig.firstName}</span>
          <span className="font-normal opacity-90">{siteConfig.lastName}</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 h-8 flex items-center min-w-[200px]"
        >
          <span className="text-lg sm:text-xl text-text-secondary relative block h-7 overflow-hidden">
            {siteConfig.roles.map((role, i) => (
              <span
                key={role}
                className={`absolute left-0 block w-full transition-transform duration-500 ${
                  i === roleIndex ? "translate-y-0" : "translate-y-full"
                }`}
              >
                {role}
              </span>
            ))}
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 text-text-secondary max-w-md"
        >
          {siteConfig.tagline}
        </motion.p>
      </div>

      {/* Right: portrait - overlapping with name on large screens */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="flex-1 relative flex justify-center lg:justify-end items-center order-1 lg:order-2 lg:-ml-24"
      >
        <div className="relative w-full max-w-md lg:max-w-lg aspect-[3/4] lg:aspect-[6/8]">
          <Image
            src="/images/portrait.png"
            alt="Portrait of Dilara Cigerli"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover rounded-editorial-lg shadow-soft-lg"
            priority
          />
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-text-secondary hover:text-accent transition-colors"
        aria-label="Scroll to about"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.span>
      </motion.a>
    </section>
  );
}
