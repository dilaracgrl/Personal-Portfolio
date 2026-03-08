"use client";

import { motion } from "framer-motion";
import { MapPin, Briefcase, Languages, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import Card from "@/components/ui/Card";
import ScrollReveal from "@/components/ui/ScrollReveal";

const facts = [
  { icon: MapPin, label: "Location", value: siteConfig.location },
  { icon: Briefcase, label: "Experience", value: "3 years at UCL" },
  { icon: Languages, label: "Languages", value: "English (fluent), Turkish (native)" },
  { icon: Sparkles, label: "Status", value: "UCL Student" },
];

export default function AboutContent() {
  return (
    <section id="about" className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <ScrollReveal>
            <h2 className="font-display text-section text-text-primary mb-6">About Me</h2>
            <p className="text-text-primary leading-relaxed text-lg" style={{ lineHeight: 1.7 }}>
              {siteConfig.about}
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {facts.map((item, i) => (
              <ScrollReveal key={item.label} delay={i * 0.1}>
                <Card>
                  <div className="flex items-start gap-3">
                    <item.icon className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs uppercase tracking-widest text-text-secondary">
                        {item.label}
                      </p>
                      <p className="font-medium text-text-primary mt-1">{item.value}</p>
                    </div>
                  </div>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
