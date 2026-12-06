# Himanshu Prajapati — Portfolio

A responsive Next.js portfolio built with **React, TypeScript, Tailwind CSS v4, Framer Motion and Lucide icons**.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Personalize everything in one place
Edit `src/data/portfolio.ts`. Update your name, role, introduction, education, skills, project descriptions, links and contact details.

## Add your resume
Place your latest PDF at `public/resume.pdf`. The **Download Resume** navigation button links to `/resume.pdf`.

## Add your photograph
Place your image at `public/images/profile.jpg`, then set `profileImage: "/images/profile.jpg"` in `src/data/portfolio.ts`. Until then, the hero displays an HP monogram.

## Build for deployment
```bash
npm run build
```
Import the GitHub repository into Vercel. Framework preset: Next.js. No environment variables are required.

## Before publishing
Review every detail in `src/data/portfolio.ts`, especially education dates, achievements, project descriptions, availability and contact information. Keep only facts and project claims you can demonstrate.
