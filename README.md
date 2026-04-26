# MenuMind

A two-sided platform connecting Austin food content creators with restaurants. Creators log restaurant visits, rate dishes on three axes, and generate Instagram captions. Restaurants get an analytics dashboard showing which dishes are getting creator attention and can send collaboration briefs.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Test Credentials

**Restaurant dashboard login:**
- `owner@franklin.com` / `bbq` — Franklin Barbecue
- `owner@uchi.com` / `sushi` — Uchi

## Pages

| Route | Description |
|---|---|
| `/` | Landing page |
| `/creator` | Creator onboarding + restaurant check-in + dish rating + post composer |
| `/creator/profile` | Public creator profile with palate score and visit history |
| `/leaderboard` | Top Austin creators ranked by review count |
| `/restaurant/login` | Restaurant owner login |
| `/restaurant/dashboard` | Creator visit analytics and menu impact scores |
| `/restaurant/collab` | Send collab briefs to creators |

## Tech Stack

- **React 19** + **React Router v7**
- **Tailwind CSS v3**
- **Vite 8**
- No backend — all data persisted in `localStorage`

## How It Works

Creators rate each dish on three axes — vibe, taste, and plating (each 1–5). Those scores combine into a single 0–100 score: `(vibe + taste + plating) / 15 * 100`. After rating, a caption template is auto-generated and can be copied or exported directly to Instagram.

Restaurants see aggregated scores across all creator visits. Any dish scoring below 70 is automatically flagged for attention on the dashboard.

See [TECHNICAL.md](./TECHNICAL.md) for a full architecture walkthrough.
