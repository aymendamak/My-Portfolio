# Aymen Damak — Portfolio

Personal portfolio of Aymen Damak, fullstack engineer (Angular · Node.js · AWS) based in Paris.

Sections: hero, about, experience, skills, featured projects (SWAY, Flowra) and a contact form.

## Stack

- React 18 + TypeScript, built with Vite
- Tailwind CSS
- GSAP (ScrollTrigger) for scroll reveal animations, Lenis for smooth scrolling
- Contact form handled by Getform

## Run locally

```bash
npm install
npm run dev      # dev server
npm run build    # type-check + production build into dist/
npm run preview  # serve the production build
```

## Editing content

| What | Where |
| --- | --- |
| Hero, availability | `src/components/Hero.tsx` |
| About text | `src/components/About.tsx` |
| Jobs and education | `src/components/Experience.tsx` |
| Skills | `src/Skill.tsx` |
| Projects (screenshots in `public/images/`) | `src/components/Work.tsx` |
| CV PDFs | `public/CV/` |
| SEO / social preview tags | `index.html` |
