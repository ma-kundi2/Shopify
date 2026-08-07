# Next.js + Stripe starter (placeholder products)

This repository contains a minimal Next.js storefront that demonstrates product listing and Stripe Checkout integration.

Contents:
- Simple product listing and "Buy now" buttons that create a Stripe Checkout session
- API route: /api/create-checkout-session
- Webhook handler: /api/webhook to receive checkout.session.completed (example logs order)

Quick start:
1. Install dependencies:
   npm install
2. Create .env.local from .env.example and add your Stripe test keys.
3. Run locally:
   npm run dev
4. Deploy: push to GitHub and connect to Vercel. Add environment variables on Vercel:
   - STRIPE_SECRET_KEY
   - NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
   - STRIPE_WEBHOOK_SECRET
   - BASE_URL

NOTE: Replace placeholder product info and policy text before going live.
