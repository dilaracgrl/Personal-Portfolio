"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export default function Footer() {
  return (
    <footer className="relative bg-accent-dark text-text-on-accent">
      {/* Organic wave divider */}
      <div className="absolute top-0 left-0 right-0 h-12 -translate-y-full overflow-hidden">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="var(--bg-accent-dark)"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Quick links */}
          <div>
            <h3 className="font-display text-section text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-text-on-accent/90 hover:text-text-on-accent transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-text-on-accent/90 hover:text-text-on-accent transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/cv" className="text-text-on-accent/90 hover:text-text-on-accent transition-colors">
                  CV
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-text-on-accent/90 hover:text-text-on-accent transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-display text-section text-lg font-semibold mb-4">Connect</h3>
            <div className="flex gap-4">
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-editorial text-text-on-accent hover:bg-white/10 transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-editorial text-text-on-accent hover:bg-white/10 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Let's work together */}
          <div>
            <h3 className="font-display text-section text-lg font-semibold mb-4">Let&apos;s work together</h3>
            <p className="text-text-on-accent/90 text-sm leading-relaxed mb-4">
              Have a project in mind or just want to say hello? I&apos;d love to hear from you.
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 text-highlight hover:underline font-medium"
            >
              <Mail className="w-4 h-4" />
              {siteConfig.email}
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center text-text-on-accent/70 text-sm">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
