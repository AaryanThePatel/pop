# Pitch of Passion — working demo

A clickable prototype: a wholesome, trust-first marketplace where vetted small businesses pitch for funding and anyone can browse for free.

## Run it (zero install — uses the Python you already have)

```bash
cd "/Users/aaryanpatel/Desktop/Project X/demo"
python3 -m http.server 8000
```

Then open **http://localhost:8000** in your browser.

> Needs an internet connection (React + Tailwind load from a CDN). No npm, no build step.
> Edited the source? Run `bash build.sh` to regenerate `index.html` (it inlines the JS modules).

## What to try (the full loop)

1. **Landing** → click "Browse businesses — no sign-up".
2. **Browse with NO account** → you see all 4 verified businesses, all filters work, no paywall.
3. Open a business (e.g. **Brightleaf Coffee**) → read the profile, valuation estimate, pitch video, updates.
4. Click **Send offer** (or Message / Save) → a **free investor signup** pops up → fill it in → you're in, and it continues straight to your action.
5. Now signed in: the business's **contact email** shows, plus **Message on the platform** — chat on-site *or* by email.
6. **Pitch Reels** (top nav) → TikTok-style video feed → **♥ Like** / **✕ Pass** (or ← / → arrows), **comment**, **share**. Liking while logged-out triggers the free signup.
7. **For You** (sign in as an investor, e.g. Harold) → businesses ranked by match with reason chips, "▶ Watch pitch", and your liked ones flagged. Toggle **Open to pitches** / **Edit preferences**.
8. **Switch role** → a **business** → **Find investors**: only investors you *match* appear (capped free pitches); send one → it lands in their For You feed. Dashboard shows **Pitch likes ♥**. **Edit profile** → add a **pitch video URL**.
9. **Switch role → Admin** → **Screening** → approve **Volt Mobility** (Pending) → it appears in browse.
10. **Reset** (bottom-right) wipes demo data back to seed.

## How it maps to the strategy

- **Browsing is free & public** — no login to view listings (maximizes demand-side deal flow).
- **Free signup only at the contact step** — name + email + accredited self-cert, then continue.
- **Contact via web chat OR email** — the business email is shown so deals can move off-platform.
- **Verified badges + screening** = the trust moat (and the paid verification step for businesses).
- **No investor pricing** — revenue is business-side only (verification, visibility, Boost). See `../STRATEGY.md`.
- **Disclaimers everywhere** = staying a connection platform, not a broker.

## Files

| File | Role |
|------|------|
| `index.html` | generated shell with the JS modules inlined (run `build.sh` to rebuild) |
| `build.sh` | assembles `index.html` from the modules below |
| `data.js` | seed businesses/investors/offers + valuation formula |
| `store.js` | state, localStorage persistence, actions |
| `ui.js` | reusable components + theme tokens |
| `pages.js` | all screens |
| `app.js` | nav + router |

Production path: this React structure ports to **Next.js + SQLite/Prisma** (see `../PLAN.md`) once Node is installed.
