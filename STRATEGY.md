# Project X — CEO Strategy Memo

*From: your hired CEO. Audience: founder. Goal: ship fast, monetize cleanly, never become a broker.*

---

## TL;DR (the decision)

**Monetize the business side with a paid verification fee + visibility subscriptions — never with transaction/success fees, and (per founder decision) never by charging investors.** Success fees are the single fastest way to become a regulated broker-dealer. A "get Verified" fee + business visibility plans give us **revenue on day one of onboarding**, predictable ARR, and zero securities-licensing dependency. That is our fastest, safest ROI.

The product we are actually selling is **trust + access**, not deals. **Per founder decision, investors are 100% free** — browsing, filtering, and contacting cost nothing (no account needed until the moment they reach out). This maximizes demand and deal flow. We monetize the **business (supply) side only**: a verification fee plus visibility upgrades. We sell the picks and shovels, we never touch the gold.

---

## 1. The revenue model (recommended)

Three stacked streams, in order of how fast they pay back:

### A. Verification fee — *fastest cash, builds the moat* ⭐
- Businesses pay a **one-time (or annual) verification fee** to earn a **"Verified" badge** (KYB checks, doc review, identity).
- Why it's great:
  - **Revenue from the very first onboarded business.**
  - **It IS the product.** The whole reason an investor will browse without "feeling burdened to contact a small group" is that everyone shown is pre-vetted. We're charging for the thing that makes the platform work.
  - **It's a scam filter.** A fraudster won't pay a fee *and* submit real documents. Self-selecting quality.
  - **Not a securities fee.** It's a business-verification/KYB service fee — clean.

### B. Subscriptions (the durable ARR engine)
Free to join on both sides (free join = inventory grows = flywheel). Upsell to paid:

| | Free | Pro (paid) |
|---|---|---|
| **Business** | Verified profile, post updates, receive offers | Featured placement, "who viewed you" analytics, more document slots, priority in search, valuation history |
| **Investor** | **Everything free — browse, filter, and contact at no cost (founder decision). Free signup only at the contact step.** | — |

- **Investors are free, always (founder decision).** This maximizes demand-side liquidity and deal flow, and keeps the brand wholesome. **Trade-off I flagged:** we forgo investor-subscription revenue, so 100% of revenue rests on the business (supply) side. That's a common, healthy marketplace pattern (free demand, monetize supply) — it just means business verification + visibility upgrades must carry the whole model, so onboarding quality businesses is existential.

### C. À-la-carte credits / "Boost" (secondary upsell — *this is the "tokens" idea, done right*)
- Businesses buy **Boost credits** to feature a profile or a funding round for a period.
- Investors can buy credit packs for extra offers/unlocks beyond their plan.
- **Why credits are a side dish, not the main course:** a pure pay-per-action ("tokens") model *throttles the connections we want to maximize.* Every paywall between an investor and a business is friction against our core value. So credits only sit on top of *premium/optional* actions, never on the core connect-and-message loop.

### D. Later, once we have scale (not for launch)
- Referral partnerships (accountants, FinTech lenders, valuation firms, business insurers) — high-margin, zero securities risk.
- Sponsored/educational content.

### What we explicitly will NOT do (at launch)
- ❌ **Success/transaction fees** — broker-dealer trigger.
- ❌ Holding or moving money on-platform.
- ❌ Making credits/tokens the primary gate on core connections.

---

## 2. Why this is the fastest ROI

1. **No licensing gate.** Subscription + verification revenue needs no SEC/FINRA registration, so we can launch in weeks, not after a year of compliance.
2. **Revenue at onboarding,** not at deal close. We get paid whether or not a deal happens — we're a SaaS, not a bank.
3. **Self-funding trust.** The verification fee pays for the screening operation that is our entire differentiator.
4. **Predictable ARR** makes the business fundable and valuable (SaaS multiples >> marketplace-take multiples at our stage).

---

## 3. What you're not thinking about (CEO risk surfacing)

These are the things that kill platforms like this. Ranked by how much they'd hurt us.

1. **Cold start (chicken-and-egg).** This is the #1 startup killer for marketplaces. An empty platform converts nobody. **Do not launch nationwide-empty.** Pick ONE wedge — e.g. "main-street businesses in one metro/one industry" — hand-recruit ~25 quality businesses, concierge the first investor matches manually. Liquidity in a narrow niche beats emptiness everywhere.

2. **Securities marketing / general solicitation risk.** Even "connection only," publicly listing businesses as "raising capital" can brush against Reg D general-solicitation and accredited-investor rules. **Mitigation we should bake into the product now:** gate the investor side behind an **accredited-investor self-certification**, and frame businesses as **"profiles," never "securities offerings."** (Real answer comes from the securities lawyer — but the signup flow has to anticipate it. The demo already includes the self-cert checkbox.)

3. **Liability on the valuation estimate.** If an investor relies on a bad auto-valuation, we get sued. **Mitigation:** loud "estimate, not an appraisal, not investment advice" disclaimers everywhere the number appears. Never present it as advice.

4. **Financial-data privacy.** Businesses upload real P&Ls. A leak ends the company. **Mitigation:** sensitive documents are visible **only to Verified investors the business has approved** — access control is a trust feature, not a nice-to-have.

5. **Defensibility — why won't LinkedIn/AngelList do this?** Our moat must stay sharp: **main-street/small businesses (not just tech startups) + rigorous verification + flexible equity *and* debt + the valuation tool.** If we drift toward "AngelList but worse," we lose.

6. **Adverse selection.** Businesses that can't get a bank loan skew higher-risk. Screening + radical transparency mitigate it, and our messaging must **never imply endorsement** — we vet *legitimacy*, we do not vet *investment quality*.

7. **Retention without transaction fees.** Our LTV is capped at subscription, so churn matters. **The update feed is the retention engine** — it gives both sides a reason to return weekly. Push annual plans.

---

## 4. The 90-day go-to-market (CEO's plan)

- **Weeks 0–2:** Securities/FinTech lawyer engaged (connection-only opinion, ToS, accredited gating, disclaimers). Lock the verification + subscription pricing.
- **Weeks 2–6:** Build MVP (this demo → real app). Hand-recruit the first ~25 businesses in our wedge niche; verify them for free as design partners.
- **Weeks 6–10:** Recruit a small group of investors; concierge the first 10 matches. Charge verification + investor Pro from day one.
- **Weeks 10–13:** Measure: profile→offer conversion, investor activation, verification take-rate. Double down on the niche that shows liquidity.

**North-star metric:** number of **investor↔verified-business conversations started per week.** That's the liquidity heartbeat; revenue follows it.

---

*This memo is the strategic layer on top of `PLAN.md` (architecture) and the demo in `/demo`. The demo makes the revenue model tangible — Verified badges, investor Pro gating, Boost, accredited self-cert, and disclaimers are all in it.*
