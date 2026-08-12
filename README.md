# Jack -- 3D Creator Portfolio

A dark-themed, animation-driven portfolio landing page built with React, TypeScript, Tailwind CSS, and Framer Motion.

## Setup

```bash
npm install --legacy-peer-deps
npm run dev
```

> `--legacy-peer-deps` is needed because the scaffold uses React 19, and `lucide-react`'s
> published peer range hasn't caught up yet -- it works fine in practice.

## Build

```bash
npm run build
```

## Structure

- `src/components/` -- HeroSection, MarqueeSection, AboutSection, ServicesSection, ProjectsSection, and shared pieces (FadeIn, Magnet, ContactButton, LiveProjectButton, AnimatedText, ProjectCard)
- `src/data/content.ts` -- marquee image list, services copy, and project data
- `src/index.css` -- global reset, dark background, Kanit font, `.hero-heading` gradient text class
