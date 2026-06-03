# Project X — Technical Plan & Architecture

> **Status:** Planning (no app code yet). This document is the agreed blueprint we build against.
> **Source of truth for product vision:** `Summer Project - Project X.docx`.
> **How we build:** governed by `CLAUDE.md` (Karpathy guidelines) — simplicity first, surgical changes, verify each step.

---

## 1. What Project X is (one paragraph)

A **"LinkedIn for small businesses seeking funding."** Businesses build a verified profile with an update feed, financials, a funding ask, and an estimated valuation. Investors search/filter those businesses and send structured funding offers (3 preset tiers + custom). A screening workflow keeps out scams. The two sides message each other to take the conversation forward.

## 2. The single most important constraint: **connection-only**

The platform **connects** businesses and investors. It does **not** hold money, execute trades, or close deals on-platform. All negotiation, due diligence, and legal closing happen **off-platform**. This is repeated from your own doc's critique and is the thing that keeps us out of broker-dealer / securities-portal registration in the MVP stage.

**Concrete rules this imposes on the build:**
- No real payment processing. No "invest now" button that moves money.
- The valuation tool is an **estimate** with a loud disclaimer, never an appraisal.
- Offers are **proposals/intents**, not binding transactions.
- A persistent "Project X facilitates connections only and is not a broker-dealer" disclaimer in the footer and offer flow.

Everything below respects this.

## 3. Tech stack (decided)

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js (App Router) + React + TypeScript** | One codebase for UI + API routes; easy to deploy; right tool for a marketplace |
| Styling | **Tailwind CSS** | Fast, consistent, matches the "clean, modern, trustworthy" aesthetic in your doc |
| Data layer | **SQLite via Prisma**, seeded with demo data | "Local seeded data" you chose — a real DB file on disk, real search/filter queries, **zero external accounts, zero cost**. Not a server like Postgres, so no infra setup |
| Auth | **Mocked role-based login** (Business / Investor / Admin) for the MVP | Real auth (passwords, MFA) is a later milestone; for a demo we just need role switching |
| Charts/valuation | Simple client-side calc + a small chart lib | The valuation "algorithm" is a transparent formula, not ML, in the MVP |

**Why SQLite+Prisma over plain JSON:** search, filtering, and offer tracking are core to the demo and read much more realistically against a real query layer — but it's still a single local file you can delete and re-seed. If even that feels heavy once we start, JSON is the fallback.

## 4. Data model (entities & key fields)

```
User
  id, email, role (BUSINESS | INVESTOR | ADMIN), createdAt

BusinessProfile  (1:1 with a BUSINESS user)
  id, userId, legalName, tagline, industry, location, website,
  about, foundedYear, logoUrl,
  fundingAmountSought, fundingPurpose, preferredInstrument (EQUITY|DEBT|CONVERTIBLE),
  screeningStatus (PENDING|APPROVED|REJECTED),
  // financials used by valuation:
  annualRevenue, netIncome, growthRatePct, grossMarginPct, assets, liabilities

TeamMember
  id, businessProfileId, name, title, bio, photoUrl

Update  (the feed post)
  id, businessProfileId, body, imageUrl, createdAt

Document
  id, businessProfileId, label, fileUrl, visibility (PUBLIC|APPROVED_INVESTORS)

InvestorProfile  (1:1 with an INVESTOR user)
  id, userId, name, title, company, photoUrl, linkedinUrl,
  bio, investmentThesis, industriesOfInterest[], preferredStages[],
  preferredInstruments[], typicalCheckMin, typicalCheckMax, geoPreference

Offer
  id, investorProfileId, businessProfileId,
  instrument (EQUITY|DEBT|CONVERTIBLE),
  tier (SEED|GROWTH|EXPANSION|CUSTOM),
  amount, equityPct (nullable), quarterlyRatePct (nullable), termMonths (nullable),
  note, status (PENDING|ACCEPTED|REJECTED|COUNTERED), createdAt

Conversation / Message
  conversation: id, businessProfileId, investorProfileId
  message: id, conversationId, senderUserId, body, createdAt

SavedBusiness
  id, investorProfileId, businessProfileId

ValuationSnapshot  (cached estimate)
  id, businessProfileId, low, mid, high, methodNote, computedAt

ScreeningApplication  (admin workflow)
  id, businessProfileId, submittedDocs[], checklistState (json),
  status (PENDING|APPROVED|REJECTED), reviewerNote, decidedAt
```

## 5. Valuation estimator (MVP version — transparent, not magic)

A simple, explainable blend so investors get a *range*, clearly labeled an estimate:

```
revenueBased  = annualRevenue        × industryRevenueMultiple
earningsBased = netIncome            × industryEarningsMultiple
assetBased    = assets − liabilities
mid  = weighted average of the three (weights depend on which inputs exist)
low  = mid × (1 − spread),  high = mid × (1 + spread)   // spread widens if data is thin
```

`industry*Multiple` lives in a small seeded lookup table. The UI always shows the inputs and a disclaimer. No black-box ML in the MVP — that's a deliberate "simplicity first" choice and also more defensible.

## 6. Screening (MVP version — mocked, but real-feeling)

- On business signup → a `ScreeningApplication` is created with `PENDING` status.
- Admin panel shows a **review queue** with a checklist (EIN format check, registration doc uploaded, financials present, sanctions-list = mocked pass/fail).
- Admin approves/rejects → business `screeningStatus` updates → only `APPROVED` businesses appear in investor search.
- No real third-party KYC vendor (Persona/Stripe Identity) is wired in — those are stubbed with a fake "verification result" so the flow is demonstrable. Wiring a real vendor is a post-MVP milestone.

## 7. Page / route map

```
/                         Landing page (the marketing site from your doc)
/login                    Pick a demo role (Business / Investor / Admin)

# Business side
/business/dashboard       Profile completeness, offers received, valuation card, feed
/business/profile/edit    Edit profile, financials, team, documents
/business/feed            Post & view updates
/business/offers          Offers received → accept / reject / counter

# Investor side
/investor/dashboard       Recommended + saved businesses, offers sent
/investor/search          Search + filters (industry, location, stage, revenue, instrument)
/business/[id]            Public business profile (investor view) + "Send Offer" / "Save" / "Message"
/investor/offers          Offers sent + statuses

# Shared
/messages                 Conversations between matched parties

# Admin
/admin/screening          Review queue, checklist, approve/reject
/admin/users              User management
```

## 8. Build roadmap (each milestone has a verifiable success check)

This is the **build** roadmap (days/sessions), distinct from the doc's 52-week *business* plan (legal, marketing, fundraising).

```
M0  Scaffold        Next.js + Tailwind + Prisma/SQLite, seed script
                    → verify: app runs, DB seeds, home route renders
M1  Roles + profiles  Mock login, business & investor profile pages from seed data
                    → verify: log in as each role, see the right dashboard
M2  Business feed + profile edit
                    → verify: post an update, it appears; edit a field, it persists
M3  Search & discovery  Investor search with working filters over seeded businesses
                    → verify: filter by industry/revenue returns correct subset
M4  Offer flow       3 tiers + custom; send → business sees it → accept/reject/counter
                    → verify: full offer lifecycle changes status end to end
M5  Valuation card   Estimator formula + disclaimer on business profile
                    → verify: changing financials changes the range sensibly
M6  Screening admin + messaging
                    → verify: pending business hidden until admin approves; two roles can message
M7  Landing page + polish  Hero, problem/solution, how-it-works, features, footer disclaimer
                    → verify: matches the dream-board described in the doc
```

We build **one milestone at a time**, you review each before we move on (surgical, no running ahead).

## 9. Explicitly OUT of scope for the MVP (so we don't bloat it)

- Real money movement / payments
- Real KYC/AML vendor integration (stubbed instead)
- Real LinkedIn API integration (manual fields + a profile link instead)
- Real email/SMS sending (in-app notifications only)
- Microservices (your doc mentions them; for an MVP a single Next.js app is correct — splitting into services now would be the exact over-engineering the guidelines warn against)
- Production auth/MFA, GDPR tooling, security audits — these belong to the real-launch phase with the legal/security specialists the doc lists

## 10. The non-code track (from your doc, parallel to building)

These are **not** things code solves — flagging so they're not forgotten:
- **Legal counsel (securities/FinTech) before any real transactions.** Hard gate.
- Terms of Service / Privacy Policy drafted by that counsel.
- Decision on revenue model (subscriptions vs. premium vs. success fees — success fees are the legally risky one).
- Real KYC vendor selection when moving past demo.

---

## Open questions for you (answer when ready — don't need all to start M0)

1. **App name.** "Project X" is a placeholder. Your doc floats SeedLink / CapitalConnect / BizFund. Want me to use a working name in the UI, or keep "Project X"?
2. **Visual style.** Your doc says deep blues/greens/grays with gold or teal accents, Inter font, rounded corners. Go with that, or do you have a brand/color in mind?
3. **Deliverable format for this plan.** It's in Markdown (good as living project context). Want me to also export a polished **.docx** version to share with non-technical people (lawyers, partners)?
