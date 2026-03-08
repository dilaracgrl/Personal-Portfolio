import { Metadata } from "next";
import PageTransition from "@/components/layout/PageTransition";
import Hero from "@/components/sections/Hero";
import AboutContent from "@/components/sections/AboutContent";
import InterestsMarquee from "@/components/sections/InterestsMarquee";
import SkillsSection from "@/components/sections/SkillsSection";
import StatsBar from "@/components/sections/StatsBar";

export const metadata: Metadata = {
  title: "About",
  description:
    "Dilara Cigerli — UCL student, data science and ML enthusiast. Get to know my background, skills, and what I love.",
};

export default function HomePage() {
  return (
    <PageTransition>
      <Hero />
      <AboutContent />
      <InterestsMarquee />
      <SkillsSection />
      <StatsBar />
    </PageTransition>
  );
}
