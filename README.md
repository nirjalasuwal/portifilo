# Nirjala Suwal — Personal Portfolio

A custom-designed personal portfolio website built with **React**, **TypeScript**, and **Vite**.

## Features

- **Two Distinct Themes**:
  - **Dark Mode**: Deep obsidian canvas (`#0b0b0a`), bone typography, and Signal Vermilion (`#e84c2b`) accents.
  - **Light Mode**: Warm archival ivory (`#f5efe4`), espresso ink, Klein Ultramarine (`#1c3fd6`) and terracotta accents, editorial pill/shadow geometry, and subtle paper grain.
  - System preference detection, `localStorage` persistence, and pre-paint inline theme script in `index.html` to prevent theme flashing.
- **Desktop Star-Shaped Interactive Cursor (`✦`)**: Central 4-pointed star + trailing rotating star halo that morphs into contextual labeled pills (`VIEW`, `OPEN`, `EXPLORE`, `LIGHT`/`DARK`), disabled automatically on touch devices and when `prefers-reduced-motion: reduce` is active.
- **Structured Content Hierarchy**:
  1. Hero & Core Identity (`NIRJALA SUWAL` — *Have the audacity to do anything.*)
  2. About (concise 2-sentence introduction)
  3. Experience & Involvement (`NASA Space Apps Challenge — Bhaktapur 2026`, `Hult Prize — Khwopa Engineering College`)
  4. Hackathon Participation (supports multiple entries with optional photos & certificates)
  5. Technical Projects (`Student Marketplace` & `Persona Analyser for Hiring (PAH)`)
  6. Current Skills (`Technical`, `Creative`, `Organizational`)
  7. Things I'm Curious About (future learning wishlist, kept separate from current skills)
  8. Selected Graphic Work (compact secondary showcase with lightbox zoom)
  9. Instagram Promotional Section (*"I'm literally cooking on Instagram."*, no feed/posts/stats)
  10. Minimal Contact (`Email`, `LinkedIn`, `GitHub`)

---

## Project Structure

```text
├── index.html                  # SEO, Open Graph, favicon & pre-paint theme script
├── public/
│   ├── favicon.svg
│   └── og-image.svg
├── src/
│   ├── data/
│   │   └── portfolio.ts        # Single centralized configuration for all content
│   ├── components/
│   │   ├── CustomCursor.tsx
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── HeroComposition.tsx
│   │   ├── AboutSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── HackathonSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── CuriositySection.tsx
│   │   ├── CreativeWorkSection.tsx
│   │   ├── DesignLightbox.tsx
│   │   ├── InstagramSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── Footer.tsx
│   │   └── RevealBlock.tsx
│   ├── hooks/
│   │   ├── useReveal.ts
│   │   ├── useScrollSpy.ts
│   │   └── useTheme.ts
│   ├── styles/
│   │   ├── tokens.css
│   │   ├── global.css
│   │   └── sections.css
│   ├── App.tsx
│   └── main.tsx
└── package.json
```

---

## Local Development

```bash
npm install
npm run dev      # Local dev server
npm run build    # Type-check + production bundle into dist/
npm run preview  # Preview production build
```

---

## Updating Content

Edit **[src/data/portfolio.ts](src/data/portfolio.ts)**:
- **Contact (`contact`)**: Add `email`, `linkedinUrl`, and `githubUrl`.
- **Instagram (`instagram`)**: Add `username` and `profileUrl`.
- **Experience (`experiences`)**: Fill in verified `responsibilities` for NASA Space Apps Challenge and Hult Prize.
- **Hackathons (`hackathons`)**: Replace placeholder entry details, add `photoSrc` / `certificateUrl`, and duplicate entries as needed.
- **Projects (`projects`)**: Update `Student Marketplace` and `Persona Analyser for Hiring (PAH)` (including `contribution`, `technologies`, `screenshots`, and links).
- **Curiosity Wishlist (`curiosity.topics`)**: Add or remove future learning topics freely.
- **Selected Graphic Work (`creativeWork.items`)**: Place image files in `public/designs/` and set `imageSrc`.

---

## Deployment (Static Hosting + Custom Domain)

Deploy `dist/` to **Cloudflare Pages**, **Vercel**, or **Netlify**:
- **Build command:** `npm run build`
- **Output directory:** `dist`

To connect your custom domain, add the domain in your hosting dashboard, point your registrar's `A` / `CNAME` records as instructed by the host, wait for SSL provisioning, and update `<link rel="canonical">` and `og:image` in `index.html` with your domain URL.
