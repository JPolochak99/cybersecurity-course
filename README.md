# Cybersecurity Fundamentals: Protecting Yourself Online
Next.js (App Router) + TypeScript learning site. Progress and best score are saved in localStorage only.
## Run
`npm install` then `npm run dev` (http://localhost:3000). Build check: `npm run build`.
## Replace the Genially URL
Edit `GENIALLY_EMBED_URL` in `lib/config.ts` with your public Genially link (must start with https). If it fails to load, a fallback link opens it in a new tab.
## Add videos
Put a verified embed URL (e.g. CISA or IBM Technology YouTube `/embed/VIDEO_ID`) per lesson in `VIDEO_URLS` in `lib/config.ts`. Empty entries show a labeled placeholder. Every lesson includes a written summary as the transcript substitute; replace it with the real transcript when you add a video.
## Edit content
Lessons and the 10 quiz questions are in `lib/course.ts`.
## Deploy
Push to GitHub, import the repo in Vercel or Netlify (framework: Next.js). No environment variables needed.
