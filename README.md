# SANIN FUAD C P — Personal Portfolio

A modern, responsive personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**, featuring a deep burgundy (`#590C13`) and pale cream (`#F5E69A`) editorial design system.

## Quick Customization

### 1. Personal Info, Projects, Skills & Achievements
Edit `src/data/portfolioData.ts` to update:
- Social links (`GitHub`, `LinkedIn`, `Instagram`) and email address (`PERSONAL_INFO.contact`)
- Portrait image paths (`heroPortraitSrc`, `aboutPortraitSrc`)
- Projects (`PROJECTS` — includes **Project 01: Matrix Operations Calculator** + editable slots)
- Achievements (`ACHIEVEMENTS`), Education (`EDUCATION_HISTORY`), Journey (`JOURNEY_MILESTONES`), Certifications (`CERTIFICATIONS`), and Workshops (`WORKSHOPS`)

### 2. Adding Your Portrait Images
Place your photos inside `public/images/`:
- Hero portrait: `public/images/portrait.jpg` -> set `heroPortraitSrc: "/images/portrait.jpg"` in `src/data/portfolioData.ts`
- Secondary About portrait: `public/images/portrait-secondary.jpg` -> set `aboutPortraitSrc: "/images/portrait-secondary.jpg"`

### 3. Adding Your Resume PDF
1. Export your resume as `resume.pdf`.
2. Place it at `public/resume.pdf`.
3. Both **VIEW MY RESUME** (new tab) and **DOWNLOAD RESUME** (direct download) will automatically detect and serve `/resume.pdf`.

### 4. Connecting an Email Service (Optional)
By default, the contact form validates inputs and falls back to opening the visitor's email client (`mailto:`).
To enable direct in-page form submission with Formspree:
1. Create a `.env.local` file in the project root.
2. Add:
   ```env
   NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
   ```
3. Restart the dev server.

## Commands

```bash
npm run dev     # Start development server
npm run build   # Production build & type verification
npm run start   # Serve production build
```
