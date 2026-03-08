import { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, Github, Linkedin, Calendar } from "lucide-react";
import PageTransition from "@/components/layout/PageTransition";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ContactForm from "@/components/sections/ContactForm";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Dilara Cigerli — for projects, questions, or just to say hello.",
};

export default function ContactPage() {
  return (
    <PageTransition>
      <section className="pt-28 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <ScrollReveal>
            <h1 className="font-display text-hero text-text-primary">Let&apos;s Connect</h1>
            <p className="mt-4 text-text-secondary text-lg">
              Whether you have a project in mind, a question, or just want to say hello — I&apos;d
              love to hear from you.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-3">
            <ScrollReveal>
              <h2 className="font-display text-xl text-text-primary mb-6">Send a message</h2>
              <ContactForm />
            </ScrollReveal>
          </div>

          <div className="lg:col-span-2 space-y-8">
            <ScrollReveal>
              <h2 className="font-display text-xl text-text-primary mb-4">
                Other ways to reach me
              </h2>
              <ul className="space-y-4">
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex items-center gap-3 text-text-primary hover:text-accent transition-colors"
                  >
                    <Mail className="w-5 h-5 shrink-0" />
                    {siteConfig.email}
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-text-primary hover:text-accent transition-colors"
                  >
                    <Linkedin className="w-5 h-5 shrink-0" />
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-text-primary hover:text-accent transition-colors"
                  >
                    <Github className="w-5 h-5 shrink-0" />
                    GitHub
                  </a>
                </li>
                <li>
                  <span className="flex items-center gap-3 text-text-secondary">
                    <MapPin className="w-5 h-5 shrink-0" />
                    {siteConfig.location}
                  </span>
                </li>
              </ul>
            </ScrollReveal>

            <ScrollReveal>
              <div className="rounded-editorial-lg bg-accent/10 border border-accent-light/30 p-6">
                <h3 className="font-display text-lg text-text-primary flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-accent" />
                  Book a chat
                </h3>
                <p className="text-text-secondary text-sm mt-2 mb-4">
                  Prefer to schedule a call? Book a slot that works for you.
                </p>
                <a
                  href="https://calendly.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-accent font-medium hover:underline"
                >
                  Open Calendly →
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
