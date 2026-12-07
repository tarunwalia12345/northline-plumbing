# Northline Plumbing & Heating
Next.js 15, React 19, TypeScript, Tailwind 3, locally owned shadcn-style Radix components, React Hook Form, Zod and Resend.

## Start
Use Node.js 22. Open a terminal in this folder. Run `npm install`, copy `.env.example` to `.env.local`, then `npm run dev`. Open http://localhost:3000. Run `npm run typecheck` and `npm run build` before deployment. Google fonts are fetched at build time.

## Email
Create an API key in Resend and verify a sender domain. Set RESEND_API_KEY, QUOTE_FROM_EMAIL (e.g. Northline <quotes@your-verified-domain.com>), QUOTE_TO_EMAIL (your inbox). For Resend's onboarding sender, use the account's permitted test recipient. Never commit secrets. Test with fictional details. A success response means Resend accepted the email, not guaranteed inbox delivery.

## Vercel
Import this folder as a Git repository, select Next.js, add the three environment variables in project settings and deploy. No static export: the API needs a server runtime.

## Before client launch
Fictional business: replace sample telephone, prices, reviews, hours and service claims. Remove noindex only after approval. Add a privacy notice, retention policy, real address/service information, distributed rate limiting and CAPTCHA or equivalent abuse protection. The honeypot and input validation are not sufficient against determined abuse. Postcodes are format-checked, not verified against an address database. No real emails have been sent during creation.
