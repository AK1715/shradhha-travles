# Shraddha Tours & Travels

Next.js 15 (App Router) + React 19 + Tailwind + shadcn/ui-style components + Neon Postgres.

## Run
1. `npm install`
2. Create a free project at https://neon.tech and copy the connection string.
3. `cp .env.example .env.local` and fill in `DATABASE_URL` and `ADMIN_PASSWORD`.
4. `npm run dev` and open http://localhost:3000
   Tables are created automatically on first load (same SQL is in lib/db.ts).

## Use
- Public site `/`: current and upcoming rides, customer reviews and star ratings.
- Admin `/admin`: sign in with ADMIN_PASSWORD to add rides, mark them On the road now / Upcoming / Completed (completed rides are hidden from the site), and delete spam reviews.

## Deploy
Push to GitHub, import in Vercel, add DATABASE_URL and ADMIN_PASSWORD as environment variables.
