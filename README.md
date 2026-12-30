# DispatchFlow: Field Service Management for High-Demand Home Services

## The Opportunity

US mid-size markets show clear demand > supply for home services.

**Top openings (Town Demand Dec 2026):**
- AC repair in New Brunswick, NJ: score 82, 1,300 searches/mo, $73 CPC
- Garage door repair in Fort Lauderdale, FL: score 77, 2,820 searches/mo
- Garage door repair in Rochester, NY: score 70

Garage door repair is the #1 most open service nationwide (openings in 374 of 386 towns). AC repair is #2.

Small HVAC/garage door companies (3-15 techs) lack affordable software between Google Calendar and $500/mo enterprise tools like ServiceTitan.

**This solves it:** simple booking, dispatch, quoting, and invoicing. Target $49-149/mo per company.

## Action Plan to Start & Profit

1. **Validate locally (Week 1-2):** Call 10 AC/garage door companies in New Brunswick NJ or Fort Lauderdale. Ask: "How do you schedule emergency jobs and send invoices?" Offer free trial.
2. **Deploy MVP (Day 1):** `npm install && npm run dev`. Deploy to Vercel in 5 minutes.
3. **Acquire first 5 customers:** Post in local Facebook groups, Google Business Profile outreach, or Craigslist. Offer 30-day free + setup help.
4. **Monetize:** Stripe subscription. Target 20 customers = $2k-3k MRR.
5. **Expand:** Add SMS notifications, photo uploads, QuickBooks export.
6. **Scale:** White-label for other trades (plumbing, roofing).

**Realistic unit economics:** CAC < $200 via outbound, LTV $1,500+ (12+ month retention in sticky trades).

## Tech Stack (KISS, enterprise-grade clean)

- Next.js 15 App Router + TypeScript
- Tailwind CSS
- In-memory store for demo (swap for Prisma + Postgres easily)
- API routes for jobs, customers
- Clean folder structure: `/app`, `/components`, `/lib`

Easy to deploy: Vercel, Railway, or any Node host. Reusable for any local service business.

## Run Locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Architecture

- Server Components by default
- Client components only for interactive dashboard
- Simple data layer in `lib/store.ts` (ready for real DB)
- No over-engineering. Practical and useful.
