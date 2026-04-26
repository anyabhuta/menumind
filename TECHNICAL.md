# MenuMind — Technical Documentation

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack](#2-tech-stack)
3. [Project Structure](#3-project-structure)
4. [Dependency Versions](#4-dependency-versions)
5. [Routing Architecture](#5-routing-architecture)
6. [State Management](#6-state-management)
7. [Data Layer](#7-data-layer)
8. [Scoring System](#8-scoring-system)
9. [Authentication Model](#9-authentication-model)
10. [Page-by-Page Breakdown](#10-page-by-page-breakdown)
11. [Shared Components](#11-shared-components)
12. [Styling System](#12-styling-system)
13. [localStorage Schema](#13-localstorage-schema)
14. [Data Flow Diagrams](#14-data-flow-diagrams)
15. [Known Constraints & Extension Points](#15-known-constraints--extension-points)

---

## 1. Project Overview

MenuMind is a two-sided platform connecting Austin food content creators with restaurants. Creators log restaurant visits, rate individual dishes on three axes, and generate Instagram captions. Restaurants get a read-only analytics dashboard showing which of their dishes are getting creator attention, and can send collab briefs to creators.

The entire app is a client-side React SPA with zero backend. All persistence is handled through the browser's `localStorage` and `sessionStorage` APIs. Seed data is bundled into the JavaScript module at build time.

---

## 2. Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 |
| Routing | React Router v7 |
| Styling | Tailwind CSS v3 |
| Build tool | Vite 8 |
| Language | JavaScript (JSX) |
| Persistence | `localStorage` + `sessionStorage` |
| Backend | None |

---

## 3. Project Structure

```
menumind/
├── src/
│   ├── main.jsx              # React root mount
│   ├── App.jsx               # Router, route definitions, auth state
│   ├── index.css             # Tailwind directives + base layer
│   ├── App.css               # Cleared (was Vite default)
│   │
│   ├── data/
│   │   └── mockData.js       # All seed data + localStorage helpers + scoring functions
│   │
│   ├── components/
│   │   ├── Nav.jsx           # Sticky top nav, context-aware (creator vs. restaurant)
│   │   ├── StarRating.jsx    # 1–5 button rating row for a single axis
│   │   └── ScoreBar.jsx      # Horizontal progress bar for a 0–100 score
│   │
│   └── pages/
│       ├── Landing.jsx           # / — marketing landing page
│       ├── Creator.jsx           # /creator — 4-step check-in flow
│       ├── CreatorProfile.jsx    # /creator/profile — public creator page
│       ├── Leaderboard.jsx       # /leaderboard — ranked creator list
│       ├── RestaurantLogin.jsx   # /restaurant/login — mock auth form
│       ├── RestaurantDashboard.jsx  # /restaurant/dashboard — analytics
│       └── RestaurantCollab.jsx  # /restaurant/collab — collab invite flow
│
├── tailwind.config.js        # Custom color tokens + font stack
├── postcss.config.js         # PostCSS with Tailwind + Autoprefixer
├── vite.config.js            # Default Vite React config
└── package.json
```

---

## 4. Dependency Versions

```json
"dependencies": {
  "react": "^19.2.5",
  "react-dom": "^19.2.5",
  "react-router-dom": "^7.14.2"
},
"devDependencies": {
  "tailwindcss": "^3.4.19",
  "postcss": "^8.5.10",
  "autoprefixer": "^10.5.0",
  "vite": "^8.0.10",
  "@vitejs/plugin-react": "^6.0.1"
}
```

React 19 is used (current stable release). React Router v7 uses the `<BrowserRouter>` + `<Routes>` + `<Route>` API (same as v6 — v7 added a framework mode but the components-based mode used here is unchanged).

---

## 5. Routing Architecture

All routing lives in `src/App.jsx`. The router is a standard `BrowserRouter` (HTML5 history API — URLs like `/creator/profile` with no hash).

```
/                        → Landing
/creator                 → Creator (check-in flow)
/creator/profile         → CreatorProfile
/leaderboard             → Leaderboard
/restaurant/login        → RestaurantLogin
/restaurant/dashboard    → RestaurantDashboard  [protected]
/restaurant/collab       → RestaurantCollab     [protected]
*                        → redirect to /
```

### Route protection

The two restaurant routes are wrapped in a `ProtectedRestaurant` component defined inline in `App.jsx`:

```jsx
function ProtectedRestaurant({ children, restaurantId }) {
  if (!restaurantId) return <Navigate to="/restaurant/login" replace />;
  return children;
}
```

If `restaurantId` is null (not logged in), it redirects to `/restaurant/login`. This is purely client-side — it doesn't call a server — but it makes the UX behave correctly.

### Nav context-awareness

`Nav.jsx` reads `useLocation().pathname` and switches between two link sets:

- If pathname starts with `/restaurant` → show Dashboard, Collabs, ← Creator Side
- Otherwise → show Check In, Profile, Leaderboard, Restaurant button

This means the nav is always correct without any prop drilling.

---

## 6. State Management

There is no global state library (no Redux, no Zustand, no Context API). State is handled in two places:

### App-level state (session auth)

`App.jsx` holds one piece of state:

```jsx
const [restaurantId, setRestaurantId] = useState(() => {
  return sessionStorage.getItem('mm_resto') || null;
});
```

The lazy initializer reads `sessionStorage` on mount so that a page refresh doesn't log the restaurant out mid-session. The state is passed down as props to `RestaurantDashboard` and `RestaurantCollab`.

Login writes to both React state and `sessionStorage`. Logout clears both.

### Page-level state

Every other piece of UI state (form inputs, step tracking, ratings map, modal open/closed) is local `useState` inside each page component. Nothing is lifted higher than it needs to be.

The `Creator.jsx` page has the most complex local state:

| State variable | Type | Purpose |
|---|---|---|
| `step` | string | Which of the 4 flow steps is active |
| `profile` | object | Form values for the creator profile |
| `search` | string | Restaurant search input |
| `selectedRestaurant` | object \| null | The restaurant chosen for check-in |
| `ratings` | `{ [dishId]: { vibe, taste, plating } }` | All dish ratings for the current visit |
| `activeDish` | string \| null | Which dish's rating panel is expanded |
| `caption` | string | The editable post caption |
| `copied` | boolean | Clipboard feedback state |
| `submitted` | boolean | Whether the visit has been saved |

---

## 7. Data Layer

All data lives in `src/data/mockData.js`. This file does three things: holds seed constants, provides localStorage helpers, and exports the two scoring functions.

### Seed constants

**`RESTAURANTS`** — array of 5 Austin restaurant objects:

```js
{
  id: 'franklin',           // used as a key everywhere
  name: "Franklin Barbecue",
  cuisine: 'BBQ',
  neighborhood: 'East Austin',
  address: '900 E 11th St, Austin, TX',
  image: 'https://...',     // Unsplash URL, 600px wide
  menu: [
    { id: 'f1', name: 'Brisket (lb)', category: 'Mains' },
    ...
  ]
}
```

Menu items have a `category` field used to group them into sections in the rating UI. Categories present across restaurants: Starters, Mains, Sides, Desserts, Small Plates, Rolls, Nigiri.

**`SEED_CREATORS`** — array of 5 creator objects:

```js
{
  id: 'c1',
  name: 'Maya Chen',
  handle: '@mayaeats',
  followers: 42800,
  city: 'Austin',
  bio: '...',
  avatar: 'MC'   // two-letter initials used for avatar circles
}
```

**`SEED_REVIEWS`** — array of 12 pre-written reviews covering 4 of the 5 restaurants:

```js
{
  id: 'r1',
  creatorId: 'c1',
  restaurantId: 'uchi',
  dishId: 'u1',
  dishName: 'Machi Cure',
  vibe: 5,
  taste: 5,
  plating: 5,
  date: '2026-04-10'
}
```

### localStorage helpers

**`getReviews()`** — merges seed reviews with any user-created reviews stored in `localStorage`:

```js
export function getReviews() {
  const stored = localStorage.getItem('mm_reviews');
  if (!stored) return SEED_REVIEWS;
  return [...SEED_REVIEWS, ...JSON.parse(stored)];
}
```

Seed reviews always come first and are never modified. New reviews are appended to the `mm_reviews` array in localStorage.

**`saveReview(review)`** — reads the existing `mm_reviews` array, appends the new review object, and writes it back:

```js
export function saveReview(review) {
  const stored = localStorage.getItem('mm_reviews');
  const existing = stored ? JSON.parse(stored) : [];
  existing.push(review);
  localStorage.setItem('mm_reviews', JSON.stringify(existing));
}
```

Each saved review has an ID generated as `` `local_${Date.now()}_${dishId}` `` — the timestamp prefix ensures uniqueness even if two dishes from the same visit are saved in the same millisecond (extremely unlikely, but safe).

**`getCreator()` / `saveCreator(creator)`** — read and write the single local user profile to/from `localStorage` under key `mm_creator`.

When a creator profile is saved, the `Creator.jsx` page assigns the id `'local'` to it. This is the fixed foreign key used when saving that creator's reviews (`creatorId: 'local'`), and how the leaderboard and profile pages identify reviews belonging to the local user.

---

## 8. Scoring System

Two scoring functions in `mockData.js` power all the numbers across the app.

### Combined Score — `calcCombined(vibe, taste, plating)`

Converts three 1–5 ratings into a single 0–100 integer score.

```js
export function calcCombined(vibe, taste, plating) {
  return ((vibe + taste + plating) / 15 * 100).toFixed(0);
}
```

The maximum possible sum of the three axes is 15 (5+5+5). Dividing by 15 normalises to 0–1, then multiplying by 100 gives 0–100. `.toFixed(0)` returns a string with no decimal point. Examples:

| Vibe | Taste | Plating | Combined |
|---|---|---|---|
| 5 | 5 | 5 | 100 |
| 5 | 5 | 3 | 87 |
| 4 | 4 | 4 | 80 |
| 3 | 3 | 4 | 67 |
| 1 | 1 | 1 | 20 |

This score appears on:
- The dish card while rating (once all three axes are filled)
- The compose step's "Top Rated Dish" summary card
- The creator profile's top dishes list
- The restaurant dashboard's top 3 and full menu impact section

### Palate Score — `calcPalateScore(reviews)`

A creator-level aggregate displayed on their public profile.

```js
export function calcPalateScore(reviews) {
  if (!reviews.length) return 0;
  const avg = reviews.reduce((acc, r) => acc + (r.vibe + r.taste + r.plating) / 3, 0) / reviews.length;
  return avg.toFixed(1);
}
```

For each review it computes the unweighted average of vibe, taste, and plating (dividing the sum by 3, not by 15), then averages those per-review averages across all of the creator's reviews. The result is on a 1.0–5.0 scale with one decimal place. A creator who consistently gives 5/5/5 has a palate score of 5.0.

### ScoreBar colour thresholds

The `ScoreBar` component applies different colours based on the score percentage:

```js
const color = pct >= 80 ? 'bg-amber' : pct >= 60 ? 'bg-amber-light' : 'bg-stone-300';
```

- 80–100: warm amber `#BA7517`
- 60–79: lighter amber `#D4891E`
- 0–59: neutral grey

### Leaderboard ranking

Creators are sorted by `reviewCount` descending, with `avgScore` as the tiebreaker:

```js
.sort((a, b) => b.reviewCount - a.reviewCount || b.avgScore - a.avgScore)
```

`avgScore` here is computed as the mean of `calcCombined` values (0–100 scale) across all of a creator's reviews.

### Dashboard "Needs Attention" flag

The lowest-scoring dish on the restaurant dashboard is flagged only if its combined score is below 70:

```js
{lowest && lowest.combined < 70 && (
  <div className="border border-red-100 bg-red-50 ...">
```

A dish scoring 70 or above is considered acceptable and won't trigger the flag even if it's last in the sorted list.

---

## 9. Authentication Model

The restaurant login is entirely mock — no network request is made. The credentials are hardcoded in `RestaurantLogin.jsx`:

```js
const TEST_ACCOUNTS = [
  { email: 'owner@franklin.com', password: 'bbq', restaurantId: 'franklin' },
  { email: 'owner@uchi.com', password: 'sushi', restaurantId: 'uchi' },
];
```

On submit, the component uses a `setTimeout(..., 600)` to simulate network latency before checking credentials. If matched, it calls the `onLogin(restaurantId)` prop, which is wired to `App.jsx`'s `handleLogin` function. That function writes the `restaurantId` string to `sessionStorage` under key `mm_resto` and updates React state.

**Why `sessionStorage` and not `localStorage`?** `sessionStorage` is scoped to the browser tab and cleared when the tab is closed. This prevents a restaurant owner's session from persisting indefinitely across browser restarts, which better matches the expected behaviour of a login.

The `restaurantId` string is passed as a prop to `RestaurantDashboard` and `RestaurantCollab`. Both pages use it to look up the restaurant object from `RESTAURANTS` and to filter reviews to only those for that restaurant.

---

## 10. Page-by-Page Breakdown

### `Landing.jsx` — `/`

A pure presentational page with no state. Renders two feature sections (one for creators, one for restaurants), each with a mock preview card, feature list, and CTA link. No data is fetched or read — all content is inline.

### `Creator.jsx` — `/creator`

The most complex page. Implements a 4-step wizard using a `step` string variable (`'profile'`, `'restaurant'`, `'menu'`, `'compose'`). Each step renders a different UI block conditionally using `{step === 'x' && <div>...</div>}`.

**Step: profile** — shown only if `getCreator()` returns null. A controlled form that writes to the `profile` state object on every keystroke. On submit, it auto-prefixes `@` to the handle if missing, generates a 2-letter avatar string from the name initials, assigns the fixed id `'local'`, and calls `saveCreator()`.

**Step: restaurant** — displays all 5 restaurants filtered by a search string. The filter runs on both `name` and `neighborhood`. Clicking a restaurant calls `handleSelectRestaurant(r)` which stores the restaurant in state and moves to the menu step.

**Step: menu** — groups the selected restaurant's menu by `category` using the `groupByCategory` reducer, then renders each category with an accordion-style row per dish. Each dish row uses `activeDish` state to track whether its rating panel is open (only one can be open at a time — clicking a dish while another is open collapses the previous one). Ratings are stored in the `ratings` object keyed by `dishId`. Once all three axes on a dish are non-zero, the dish is considered "rated" and its border changes to amber. A sticky `Compose Post` button appears at the bottom once at least one dish is fully rated.

**Step: compose** — calls `topRatedDish()` to find the highest-scoring fully-rated dish, then builds a caption template string with the restaurant name, dish name, and per-axis scores. The caption is placed into a `<textarea>` for editing. "Copy Caption" uses `navigator.clipboard.writeText()`. "Export to IG" also copies the caption and opens `https://www.instagram.com` in a new tab. "Save Visit to Profile" calls `handleSubmit()` which iterates over all fully-rated dishes, calls `saveReview()` for each one, and sets `submitted` to true.

### `CreatorProfile.jsx` — `/creator/profile`

Reads the local creator from `getCreator()`. Falls back to `SEED_CREATORS[0]` (Maya Chen) if no profile exists, so the page is never empty for a new user. Reads all reviews via `getReviews()` and filters to the current creator's `id`.

Builds two derived datasets:
1. **Visited restaurants** — unique `restaurantId` values from reviews, resolved to full restaurant objects.
2. **Rated dishes** — groups reviews by `dishId`, computes per-axis averages for dishes reviewed more than once, calculates the combined score, and sorts descending.

The "Avg Score" stat in the stats row is computed inline as: mean of `calcCombined` values divided by 100 times 100, rounded — effectively the mean combined score.

### `Leaderboard.jsx` — `/leaderboard`

Merges `SEED_CREATORS` with the local creator (if one exists) into `allCreators`. Maps each creator to a stats object with `reviewCount`, `avgScore`, and `restaurants` (unique restaurants visited). Sorts by review count with avg score as tiebreaker.

The podium renders positions 2, 1, 3 in that column order (left-centre-right) with different heights (`h-28`, `h-36`, `h-24`) to create the classic Olympic podium shape. The full list below always shows all creators in rank order.

### `RestaurantLogin.jsx` — `/restaurant/login`

Controlled form with `email`, `password`, `error`, and `loading` state. Simulates a 600ms auth request with `setTimeout`. On success, calls `onLogin(restaurantId)` prop. Shows hardcoded test credentials below the form.

### `RestaurantDashboard.jsx` — `/restaurant/dashboard`

Receives `restaurantId` as a prop and immediately looks up the restaurant from `RESTAURANTS`. Reads all reviews with `getReviews()` and filters to only those where `restaurantId` matches.

Builds `dishMap`: an object keyed by `dishId` where each value holds an array of `{vibe, taste, plating}` objects (one per review). Then maps this to `dishStats` by averaging each axis across all reviews and calling `calcCombined` on the averages. Sorted descending by combined score.

`top3` is the first 3 elements of `dishStats`. `lowest` is the last element, only shown if `combined < 70`.

Creator visits section: extracts unique `creatorId` values from the filtered reviews and resolves them against `allCreators` (seed creators merged with the local creator if present).

### `RestaurantCollab.jsx` — `/restaurant/collab`

Splits creators into two lists: those who have already left reviews for this restaurant (`visitingCreators`) and everyone else (`otherCreators`). The `visitingCreatorIds` are derived from `getReviews()` filtered by restaurant.

The collab brief modal is a fixed-position overlay triggered by `setSelected(creator)`. It contains a controlled form with title, description, and a perk picker (4 options rendered as toggle buttons). Submit calls `handleSend` which simulates a 700ms send, adds the creator's id to the `sent` Set, and resets the form. The `sent` Set is local state — it only persists for the current page session, not across refreshes.

---

## 11. Shared Components

### `Nav.jsx`

**Props:** none (reads location itself via `useLocation` hook)

Reads `pathname` from React Router's `useLocation` hook. If the path starts with `/restaurant`, renders the restaurant nav links; otherwise renders the creator nav links. This keeps the nav self-contained with no prop drilling from `App.jsx`.

Rendered as a `<nav>` with `sticky top-0 z-50` so it stays pinned during scroll.

### `StarRating.jsx`

**Props:** `label` (string), `value` (number 0–5), `onChange` (function)

Renders a row: a text label on the left, five numbered buttons in the centre, and the current value on the right. Buttons 1 through `value` get the amber filled style; buttons above `value` get the outlined style. Clicking any button calls `onChange(n)` with that button's number.

This is a fully controlled component — it holds no internal state. The parent (`Creator.jsx`) owns the value and provides the setter.

### `ScoreBar.jsx`

**Props:** `score` (number), `max` (number, default 100)

Renders a thin `h-1.5` track with a filled bar at `(score / max) * 100` percent width. Width is set via inline style (`style={{ width: '73%' }}`), not a Tailwind class, because Tailwind can't generate arbitrary percentage widths at runtime. The fill colour is determined by three thresholds (see Scoring System section above). The `transition-all duration-500` on the fill makes the bar animate when the score changes.

---

## 12. Styling System

Tailwind CSS v3 with a custom theme extension defined in `tailwind.config.js`.

### Custom colour tokens

```js
colors: {
  amber: {
    DEFAULT: '#BA7517',   // used as bg-amber, text-amber, border-amber
    light:   '#D4891E',   // bg-amber-light (score bar medium tier)
    dark:    '#9A6010',   // hover states: hover:bg-amber-dark
  },
  charcoal: {
    DEFAULT: '#1C1C1E',   // primary text and dark backgrounds
    light:   '#3A3A3C',   // hover state on dark backgrounds
    muted:   '#6B6B70',   // secondary text, labels, metadata
  },
  cream: {
    DEFAULT: '#FAF8F4',   // page background
    warm:    '#F5F1EB',   // card highlight backgrounds
  },
}
```

These tokens replace the default Tailwind `amber` scale — there is no Tailwind `amber-500` etc. in this project, only the three custom shades above.

### Font stack

```js
fontFamily: {
  sans: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'system-ui', 'sans-serif'],
}
```

Uses the OS system font stack in priority order. No web fonts are loaded, keeping the page fast and giving it a native feel on both macOS and Windows.

### Base layer

`src/index.css` applies the font and background colour globally via the Tailwind base layer:

```css
@layer base {
  body {
    @apply bg-cream text-charcoal font-sans;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }
}
```

This means every page starts from an off-white background and deep charcoal text without needing to repeat those classes on every wrapper div.

### Design conventions used throughout

- **Cards:** `border border-stone-200 rounded-lg` — no shadows, thin neutral border
- **Inputs:** `border border-stone-200 rounded px-3 py-2.5 focus:outline-none focus:border-amber` — amber focus ring
- **Primary buttons:** `bg-charcoal text-cream` or `bg-amber text-white`
- **Section labels:** `text-xs font-semibold uppercase tracking-widest text-charcoal-muted`
- **Max widths:** `max-w-2xl` for single-column content pages, `max-w-4xl` for the dashboard, `max-w-5xl` for the landing page

---

## 13. localStorage Schema

All keys are prefixed with `mm_` to avoid collisions.

### `mm_creator` (localStorage)

Stores the single local creator profile as a JSON object. Written by `saveCreator()`, read by `getCreator()`.

```json
{
  "name": "Alex Rivera",
  "handle": "@alexeats",
  "followers": "22000",
  "city": "Austin",
  "id": "local",
  "avatar": "AR"
}
```

Note: `followers` is stored as a string because it comes from an `<input type="number">` whose value is always a string in React's controlled input model. Pages that display it use `fmt(c.followers)` which handles both strings and numbers (JavaScript coerces the string to number in the `>=` comparison).

### `mm_reviews` (localStorage)

Stores an array of user-created reviews as a JSON array. Written by `saveReview()`, read by `getReviews()` which merges it on top of `SEED_REVIEWS`.

```json
[
  {
    "id": "local_1714159200000_f1",
    "creatorId": "local",
    "restaurantId": "franklin",
    "dishId": "f1",
    "dishName": "Brisket (lb)",
    "vibe": 5,
    "taste": 4,
    "plating": 3,
    "date": "2026-04-26"
  }
]
```

The `id` field is `` `local_${Date.now()}_${dishId}` ``. `date` is today's date in ISO format (`new Date().toISOString().split('T')[0]`).

### `mm_resto` (sessionStorage)

Stores the restaurant ID string of the currently logged-in restaurant owner. Cleared when the tab is closed. Written by `handleLogin` in `App.jsx`, read on component mount via the `useState` lazy initializer.

```
"franklin"
```

---

## 14. Data Flow Diagrams

### Creator check-in flow

```
User fills profile form
        ↓
saveCreator() → localStorage['mm_creator']
        ↓
User selects restaurant from RESTAURANTS[]
        ↓
User rates dishes → ratings{} in component state
        ↓
User clicks "Compose Post"
        ↓
topRatedDish() computed from ratings{}
Caption template generated
        ↓
User clicks "Save Visit to Profile"
        ↓
For each fully-rated dish:
  saveReview() → localStorage['mm_reviews']
```

### Creator profile data assembly

```
getCreator() → localStorage['mm_creator'] (or SEED_CREATORS[0])
        +
getReviews() → SEED_REVIEWS + localStorage['mm_reviews']
        ↓
Filter: reviews where creatorId === creator.id
        ↓
Derive:
  visitedRestaurantIds → unique restaurantId values
  dishMap → { dishId: { name, restaurantId, ratings[] } }
        ↓
  ratedDishes → per-dish averaged scores + combined
        ↓
Render profile, stats, top dishes, visited spots
```

### Restaurant dashboard data assembly

```
restaurantId (from App state / sessionStorage)
        ↓
Lookup: RESTAURANTS.find(r => r.id === restaurantId)
        +
getReviews() → SEED_REVIEWS + localStorage['mm_reviews']
        ↓
Filter: reviews where restaurantId matches
        ↓
Build dishMap → average each axis across all reviews per dish
        ↓
dishStats[] sorted descending by combined score
        ↓
top3 = dishStats.slice(0, 3)
lowest = dishStats[dishStats.length - 1]  (flagged if < 70)
creatorIds = unique creatorIds in filtered reviews
visitingCreators = resolved from allCreators
```

---

## 15. Known Constraints & Extension Points

### Constraints (by design)

- **No backend** — all data is browser-local. Two different browsers or users on different machines share no data.
- **Single local creator** — the `id: 'local'` approach means only one creator profile can exist per browser. A second user on the same machine would overwrite the first.
- **Mock auth** — credentials are hardcoded strings. There is no token, no session expiry, no password hashing.
- **No real Instagram API** — "Export to IG" copies text to clipboard and opens instagram.com. It does not call any Instagram API.
- **Seed data is static** — the 5 restaurants and their menus cannot be changed through the UI.

### Extension points

| Feature | What to add |
|---|---|
| Real backend | Replace `getReviews()`/`saveReview()` with `fetch()` calls to a REST or GraphQL API. The function signatures stay the same. |
| Multiple creator accounts | Add an auth flow to the creator side and assign real user IDs instead of the hardcoded `'local'` string. |
| Real restaurant login | Replace `TEST_ACCOUNTS` array with a server-side credential check; store a JWT in `sessionStorage` instead of the raw `restaurantId`. |
| More restaurants | Add entries to the `RESTAURANTS` array in `mockData.js`. No other changes needed. |
| Date filtering on leaderboard | `SEED_REVIEWS` and saved reviews both have a `date` field. The leaderboard currently ignores it — filtering to `date >= '2026-04-01'` would give a true monthly board. |
| Real Instagram export | Use Instagram's Content Publishing API with a `media_type=REELS` or `media_type=IMAGE` call, passing the caption as a query parameter. |
| Persisting collab invites | `RestaurantCollab.jsx` tracks sent invites in a local `Set` (component state). Replacing `setSent` with a `saveInvite()` localStorage helper would persist them across refreshes. |
