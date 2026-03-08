# Personal Portfolio

A responsive, editorial-style personal portfolio built with **Next.js 14** (App Router), **Tailwind CSS**, and **Framer Motion**.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (or the port shown in the terminal, e.g. http://localhost:3002 if 3000 is in use).

## Customisation

1. **Content**  
   Edit the data files in `/data`:
   - `siteConfig.ts` — name, tagline, roles, email, socials, about
   - `projects.ts` — project list and case studies
   - `skills.ts` — skills and proficiency
   - `timeline.ts` — work, education, certifications
   - `interests.ts` — hobbies and interests

2. **Resume**  
   Add your CV PDF as `public/resume.pdf`. The “Download CV” button on `/cv` links to this file. If the file is missing, the link will 404 until you add it.

3. **Images**  
   Replace placeholders (e.g. from [placehold.co](https://placehold.co)) with your own images in `public/images` and update paths in `data/projects.ts` and the Hero section.

4. **Contact form**  
   The contact form currently shows a success state without sending email. To send messages, integrate [Formspree](https://formspree.io), [EmailJS](https://www.emailjs.com/), or your own API in `components/sections/ContactForm.tsx`.

## Build

```bash
npm run build
npm start
```

## Tech stack

- Next.js 14 (App Router)
- Tailwind CSS (custom theme with CSS variables)
- Framer Motion
- Lucide React icons
- Google Fonts: DM Serif Display, Outfit, JetBrains Mono

## Structure

- `/app` — pages and root layout
- `/components/ui` — Button, Card, Badge, Input, AnimatedCounter, ScrollReveal
- `/components/layout` — Navbar, Footer, MobileMenu, PageTransition, ScrollProgress, CustomCursor
- `/components/sections` — Hero, AboutContent, InterestsMarquee, SkillsSection, StatsBar, ProjectGrid, ProjectCard, Timeline, ContactForm, etc.
- `/data` — config and content (no CMS)
