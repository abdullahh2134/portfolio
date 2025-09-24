# Portfolio (Next.js 14 + TypeScript)

Modern, responsive, SEO-optimized developer portfolio for a Computer Science graduate.

## Tech
- Next.js 14 (App Router), TypeScript
- Tailwind CSS (dark/light), shadcn/ui
- Framer Motion animations
- Resend contact form API
- Deployed on Vercel

## Setup
1. Install dependencies:
```bash
npm install
```
2. Create `.env.local` with:
```
RESEND_API_KEY=your_resend_key
CONTACT_TO_EMAIL=you@example.com
```
3. Run locally:
```bash
npm run dev
```
4. Optional: put your resume at `public/resume.pdf`.

## Deploy (Vercel)
- Push to GitHub, import repo in Vercel
- Add env vars in Vercel Project Settings
- Trigger deploy; preview and production URLs will be created

## Edit Content
- Update `src/lib/site.ts` (name, description, links)
- Update data in `src/data/*` (skills, experience, projects)

