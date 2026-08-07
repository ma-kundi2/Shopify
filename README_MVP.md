# Next steps to run the MVP locally and deploy

This branch implements the MVP features:
- Product CRUD API (/api/products) with simple admin protection using ADMIN_PASSWORD (send in X-Admin-Password header)
- Admin UI at /admin to list and create products (stores admin password in localStorage)
- Stripe Checkout integration (/api/create-checkout-session) using products from Prisma/SQLite
- Webhook handler (/api/webhook) that records successful orders into the Orders table
- Prisma schema at prisma/schema.prisma and seed script scripts/seed.js to populate initial products from lib/products.json

Quick local setup
1. Install deps:
   npm install
2. Generate Prisma client:
   npx prisma generate
3. Set env vars in .env.local (copy from .env.example and add):
   DATABASE_URL="file:./dev.db"
   ADMIN_PASSWORD=your_admin_password
   STRIPE_SECRET_KEY=sk_test_...
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
   STRIPE_WEBHOOK_SECRET=whsec_... (only required after creating webhook)
   BASE_URL=http://localhost:3000
4. Seed database:
   npm run seed
5. Start dev server:
   npm run dev
6. Visit http://localhost:3000 (store) and http://localhost:3000/admin (admin)

Deploying to Vercel
- Push branch to GitHub (already pushed to starter-complete).
- Import project into Vercel and set environment variables in the Vercel dashboard (same as .env.local, but set DATABASE_URL to a managed DB for production — Vercel's filesystem is ephemeral).
- Add Stripe webhook to point to https://<your-vercel-url>/api/webhook and set STRIPE_WEBHOOK_SECRET.

Notes
- For production, use a hosted Postgres database (Railway, Supabase, PlanetScale) and set DATABASE_URL accordingly. SQLite is convenient for local/testing only.
- Admin authentication is deliberately simple for the MVP. For production we should add a proper auth provider.
