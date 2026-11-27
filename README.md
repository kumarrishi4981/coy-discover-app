# Coy SDE Intern Assignment: Discover Tab & Product Architecture

A mobile-first, swipe-based discovery application built as part of the **Coy SDE Intern Assignment**. Designed with a focus on privacy-first interactions, fluid 60fps gesture animations, and clean, persistent backend logic adhering to Coy's core promise: **zero revelation unless mutual**.

---

## Part A: Product Strategy & Core Feature Suggestions

Based on an exploration of Coy's live product (`https://app.getcoy.com`) and its core flows (Phone OTP login, Adding a crush, Email verification, Invite link, and Extra-slots screen), here are two high-impact core features designed to accelerate Coy's viral loop, boost retention, and solve critical privacy edge cases:

### Feature 1: "Ghost Clues" (Anonymized Mutual Nudges with $k$-Anonymity)

#### 1. Why this feature is required:
* **The Liquidity / Dead-End Problem**: In a secret crush app, if User A adds User B as a crush, but User B does not know someone has crushed on them, the match may never materialize. This creates a silent dead-end where User A feels disappointed and assumes Coy "doesn't work," leading to high early churn.
* **The Curiosity Flywheel**: Dating apps thrive on positive social intrigue. If User B receives a tasteful hint: *"Someone from your college batch added you as a crush!"*, their curiosity is piqued, directly driving organic re-engagement, app opens, and reciprocal crush additions.

#### 2. How it works:
* When a user receives an incoming crush, the recipient is shown 1–2 high-level aggregate hints (e.g., *"Likes Film Photography & Indie Rock"*, *"Belongs to IIT Delhi / Lady Shri Ram College"*, or *"Is in your graduating year"*).
* Users can unlock additional clues by inviting friends or through streak engagement.

#### 3. Privacy & Anti-Abuse Considerations:
* **$k$-Anonymity Enforcement ($k \ge 5$)**: Clues must only be revealed if at least $k$ users in the recipient's immediate network share that exact attribute. If only one person in a small batch has that interest, the system dynamically generalizes or suppresses the clue to prevent deanonymization.
* **Differential Timing Delays**: Notifications and hint unlocks are jittered across a random 2–6 hour window to prevent timing correlation attacks (e.g., someone adding a crush while standing next to them).

---

### Feature 2: "Campus Domain Circles & Anti-Enumeration Shield"

#### 1. Why this feature is required:
* **Anti-Scraping / Bulk Harvest Attack Vector**: Because crush systems often rely on phone numbers or social handles, malicious actors or campus gossips could attempt "dictionary attacks" or bulk-upload entire contact lists (e.g. class WhatsApp group exports) to see if anyone has a crush on them or enumerate vulnerable targets.
* **Contextual Trust**: College students and young adults are far more comfortable expressing vulnerability when they know interactions are bounded within verified, high-trust social bubbles rather than the open internet.

#### 2. How it works:
* **Campus Circles**: Users verify their official university or institutional email (`.ac.in`, `.edu`, or work domain) to enter a closed campus circle.
* **Cryptographic Contact Hashing (Blind Escrow)**: When adding crushes via phone numbers, contact numbers are salted and hashed client-side or via an HSM (Hardware Security Module) using Argon2id/HMAC with a rotating server salt. The server never stores plaintext phone numbers for unverified targets.
* **Strict Anti-Enumeration Rate Limiting**: Limit active crush slots (with progressive cooldowns for slot changes) to make automated brute-force discovery economically and computationally infeasible.

---

## Part B: "Discover" Tab Implementation

### Tech Stack
* **Frontend**: Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Framer Motion (buttery drag gestures & physics-based card tosses), Canvas Confetti (festive match celebration).
* **Backend**: Next.js API Routes (Node.js runtime) with route rewrites supporting both `/api/*` and root `/feed`, `/swipe`, `/matches`.
* **Persistence**: Atomic file-backed JSON database (`src/data/store.json`) that persists swipes and matches across page reloads and server restarts.
* **Design**: Mobile-first dark-mode aesthetic with Coy-inspired branding (custom glowing accents, glassmorphism, responsive desktop & mobile support).

### Key Architectural Highlights
1. **Zero-Leak Invariant**:
   * The server-side feed engine strictly strips all private flags (`hasLikedCurrentUser`) before serving profiles via `GET /feed`.
   * Clients cannot inspect network requests to "peek" who has already liked them.
2. **Double-Blind Mutual Matching**:
   * A match is generated **only** when both users have liked each other.
   * Swiping right on a user who hasn't liked the current user simply records the swipe and returns `{ match: false }`.
   * Swiping right on a pre-seeded admirer triggers `{ match: true, matchedProfile: ... }` and launches the celebratory match modal.
3. **No Duplicate Swipes**:
   * Profiles that have been swiped on (whether Liked or Passed) are recorded in the persistent database and excluded from future feed queries.
4. **Interactive Tab Bar**:
   * **Home Tab**: Blank placeholder as explicitly required in the assignment instructions.
   * **Discover Tab**: Swipe deck with drag gestures, animated LIKE/PASS stamps, tactile buttons, multi-photo navigation, and detailed profile metadata.
   * **Matches Tab**: Dedicated view listing all mutual matches with instant chat capability.
   * **Quick Reset**: One-click demo reset button in the header and empty-state to allow evaluators to test multiple runs effortlessly.

---

## API Specification

| Endpoint | Method | Description |
|---|---|---|
| `/feed` or `/api/feed` | `GET` | Returns an array of profile cards the user has not yet swiped on. Private like flags are sanitized. |
| `/swipe` or `/api/swipe` | `POST` | Accepts `{ targetUserId: string, direction: 'left' \| 'right' }` or `{ action: 'like' \| 'pass' }`. Returns `{ success: boolean, match: boolean, matchedProfile?: Profile, remainingCount: number }`. |
| `/matches` or `/api/matches` | `GET` | Returns an array of profiles with whom the logged-in user has achieved a mutual match. |
| `/reset` or `/api/reset` | `POST` | Resets the database to initial seed state (32 profiles, 16 pre-configured mutual admirers) for testing. |

---

## Getting Started

### 1. Prerequisites
* Node.js 18.x or 20.x or 22.x
* npm or pnpm or yarn

### 2. Installation
```bash
git clone <your-repo-url>
cd coy-discover-app
npm install
```

### 3. Initialize Seed Database
```bash
npm run seed:reset
# or
node scripts/init-store.mjs
```

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser. Use Mobile View (Cmd+Option+I / Ctrl+Shift+I -> Toggle Device Toolbar) for the intended mobile-first experience.

### 5. Run Automated Backend Test Suite
```bash
node scripts/test-apis.mjs
```

### 6. Production Build
```bash
npm run build
npm run start
```
