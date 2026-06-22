# BAD INFLUENCE — Design System & UX Bible

> Supreme's discipline. Represent's polish. The internet's chaos. One cult.
> **Premium streetwear for the main character.**

This is the single source of truth for how BAD INFLUENCE looks, moves, speaks, and converts. Code tokens that implement this doc live in `app/globals.css` and `tailwind.config.ts`.

---

## 0. Brand Foundation

### 0.1 The One-Liner
**BAD INFLUENCE makes the uniform for people writing their villain arc in real time.**

### 0.2 Positioning Map
- **Above us:** Luxury houses (cold, gatekept, old money). We borrow their *restraint and material obsession*, reject their distance.
- **Below us:** Fast-fashion dropshippers (loud, cheap, infinite). We borrow their *speed and internet fluency*, reject their disposability.
- **Beside us:** Supreme (scarcity ritual), Represent (elevated basics), Corteiz (cult energy), Aimé Leon Dore (storytelling). We are the **emotional, internet-native, anime-coded** version.

### 0.3 The Feeling We Sell
Not clothes. **Aura.** A customer should feel they bought *evidence* of who they're becoming. Every screen answers one question: *"Does wearing this make me the main character?"* The answer is always yes.

### 0.4 Brand Pillars (everything ladders to these)
1. **Delusion as fuel** — confidence before proof.
2. **Villain arc** — growth through refusal to be small.
3. **Motion** — never static, always becoming.
4. **Lore** — every drop is canon, the customer is in the story.
5. **Aura** — presence you can wear.
6. **Belonging** — a cult, not a customer base.

---

## 1. Visual Identity

### 1.1 Design Principles (the 6 laws)
1. **Monochrome is the flex.** Color is a weapon, used at <5% of the surface. Black/bone does 95% of the work; the accent does the talking.
2. **Type is the hero.** We are a typographic brand first, image brand second. Oversized, confident, tight.
3. **Negative space = expense.** Cheap brands fear empty space and cram it. We let it breathe. Air signals price.
4. **Grid, then break it.** Establish a rigid editorial grid, then deliberately break one element per view for tension.
5. **Everything has weight.** Motion is heavy and decisive, never floaty. Things *land*.
6. **Red means now.** Color carries fixed meaning (see §1.4). Never decorative red.

### 1.2 Typography

**Type system = 3 voices.**

| Role | Recommended (Premium) | Free Alternative | Use |
|---|---|---|---|
| **Display / Hero** | `PP Neue Montreal` or `Druk Wide` | `Archivo Expanded` (variable) / `Anton` | Hero words, drop titles, collection names |
| **Body / UI** | `PP Neue Montreal` | `Geist` (Vercel) / `Inter` | Paragraphs, navigation, buttons, descriptions |
| **Mono / System** | `ABC Diatype Mono` | `Geist Mono` / `JetBrains Mono` | Prices, sizes, stock counts, timers, labels, SKUs |

**Why this works:** the expanded grotesque display = brutalist confidence (streetwear); the neutral body = premium calm (luxury); the mono = internet-native receipt energy (system text, prices, countdowns feel like a terminal). The mono voice is the single biggest "internet-native premium" signal — use it for anything numeric or systemic.

**Type Scale** (fluid, mobile → desktop, 1.250 major-third base with display jumps):

| Token | Mobile | Desktop | Tracking | Weight | Use |
|---|---|---|---|---|---|
| `display-mega` | 56px | 160px | -0.04em | 800 | Hero one-word statements |
| `display-1` | 40px | 96px | -0.03em | 700 | Section headers |
| `display-2` | 32px | 64px | -0.02em | 700 | Collection titles |
| `h1` | 28px | 40px | -0.02em | 600 | Page titles |
| `h2` | 22px | 28px | -0.01em | 600 | Sub-sections |
| `h3` | 18px | 20px | -0.01em | 600 | Card titles |
| `body-lg` | 17px | 18px | 0 | 400 | Lead paragraphs |
| `body` | 15px | 16px | 0 | 400 | Default |
| `caption` | 13px | 13px | 0 | 400 | Secondary |
| `mono-label` | 11px | 12px | 0.12em | 500 | UPPERCASE labels, prices, stock |

**Rules:**
- Display & mono-labels are **ALWAYS UPPERCASE**. Body sentence case.
- Display tracking is always negative (tight = expensive/modern). Mono tracking always positive & wide (terminal/label energy).
- Line-height: display `0.9`, headings `1.05`, body `1.5`.
- One display word per viewport max. Restraint is the brand.

### 1.3 Grid System
- **Desktop:** 12-column, 80px max gutter, `max-width: 1440px`, page margin `clamp(24px, 5vw, 96px)`.
- **Tablet:** 8-column.
- **Mobile:** 4-column, 16px margin, 16px gutter.
- **Editorial break rule:** Hero and storytelling sections may bleed full-width / off-grid. Product grids stay strict.
- **Product grid density:** Desktop 3-up (premium, large) or 4-up (drop/density). Mobile 2-up default, 1-up "focus mode" toggle for hero products.

### 1.4 Color System

Dark-mode first. The palette is **monochrome base + one signature accent + semantic-only red.**

**Base (Monochrome)**
| Token | Hex | Name | Use |
|---|---|---|---|
| `--void` | `#0A0A0B` | Void | Primary background |
| `--ink` | `#121214` | Ink | Cards, raised surfaces |
| `--smoke` | `#1C1C1F` | Smoke | Borders, hairlines, inputs |
| `--ash` | `#6B6B70` | Ash | Muted text, captions |
| `--bone` | `#F5F3EF` | Bone | Primary text on dark (warm off-white, NOT pure #FFF) |
| `--paper` | `#FCFBF8` | Paper | Light-mode background (rare, editorial) |

**Signature Accent — "VENOM"** (toxic acid-lime: gym/energy/internet/villain)
| Token | Hex | Use |
|---|---|---|
| `--venom` | `#C8FF00` | Brand accent: key CTAs, active states, links, focus, the logo's one moment of color |
| `--venom-dim` | `#A3CC00` | Hover/pressed |

**Semantic — "SIREN" (red = urgency ONLY, never decorative)**
| Token | Hex | Meaning |
|---|---|---|
| `--siren` | `#FF2D2D` | Low stock, countdown live, "selling fast", sold-out strike |
| `--siren-soft` | `#2A0E0E` | Urgency background fills (low-stock bar bg) |

**Functional**
| Token | Hex | Meaning |
|---|---|---|
| `--success` | `#00E5A0` | Added to cart / confirmed |
| `--warn` | `#FFB020` | Waitlist / pending |

**Usage law:** On any screen, the surface is ~90% void/ink, ~5% bone text, ~5% Venom. Siren red appears *only* tied to scarcity. This consistency makes red itself a conversion trigger — users learn red = act now.

> **Why acid-lime as signature:** it's simultaneously gym-supplement, energy-drink, hazard-sign, terminal-cursor, and anime power-aura. It reads "bad influence" instantly, photographs hard on black, and is ownable (most premium brands avoid it as "tacky" — which is exactly why claiming it is a flex).

### 1.5 Spacing System
8pt base scale. Tokens: `4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192`. Sections on desktop use `96–192px` vertical rhythm (luxury = generous space). Mobile compresses to `48–96px`. Never use arbitrary spacing — always a token.

### 1.6 Radius, Border, Elevation
- **Radius:** Mostly `0` (hard, brutalist, premium-streetwear). Allowed soft radius `4px` on inputs/chips only. Buttons sharp. *Sharpness = intent.*
- **Borders:** 1px `--smoke`. Hairlines are a core texture — use them like a luxury catalog.
- **Elevation:** No drop shadows on dark (they look cheap). Use **contrast + border + slight bg lift** (`--ink` over `--void`) for hierarchy. Shadows only for floating cart/modals, and then large, soft, near-black.

### 1.7 Texture & Imagery Treatment
- **Grain overlay:** subtle film grain (`~3–4% opacity` noise) across dark surfaces = analog, hand-crafted, premium.
- **Duotone option:** hero editorial shots can flash to Void+Venom duotone on launch moments.
- **Noise + high contrast B/W** for lookbook/lore content. Color photography reserved for product truth.

### 1.8 Hover States (desktop)
- **Buttons:** invert (Venom fill → text goes Void), or fill sweep left→right in 220ms.
- **Product cards:** image crossfade to alt/back shot (180ms), title underline draws in, price stays mono.
- **Links:** Venom underline grows from left.
- **Images:** scale `1.0 → 1.03` with `overflow:hidden` crop, never the container.
- Cursor: custom minimal cursor optional (a small Venom dot/crosshair) on hero only — premium-restrained, not gimmicky.

### 1.9 Loading States
- **No spinners.** Spinners read cheap. Use **skeletons** with a Venom shimmer sweep, or a **type-based loader**: brand wordmark with a Venom progress bar / a mono counter (`LOADING 04%… 38%… 100%`).
- **Drop pages:** a full-screen mono countdown is the loading state.
- Image loading: blur-up (LQIP) → sharp. Always reserve aspect ratio (no layout shift).

---

## 2. Psychological Principles (Ethical Persuasion)

The rule: **manufacture desire, never manufacture lies.** Every tactic below is real, not fake-timers or fake-stock.

| Principle | How we use it | Implementation |
|---|---|---|
| **Scarcity** | Real limited runs. Show *true* remaining stock, true drop windows. | Mono stock counter (`07 LEFT`), live countdown to drop, "made once, never restocked" badge. |
| **Exclusivity** | Gated access, members see drops first. | Waitlist, early-access tiers, member-only colorways. |
| **Social proof** | Show the cult, not testimonials. | UGC wall (#BADINFLUENCE), "worn by", live "X people viewing", recent-purchase ticker (real). |
| **Belonging** | You're joining a story, not buying a tee. | Member numbers (`#0428 of the cult`), lore, "you're early" messaging. |
| **Identity signaling** | Products are character classes, not SKUs. | Collection = archetype (Villain, Main Character). Copy speaks to who they ARE. |
| **Community status** | Status is earned + visible. | Tiers, referral leaderboard, "OG" badges for early members, drop attendance streaks. |
| **Collection mentality** | Complete the set. | "3/6 of MOTION collected", collection progress UI, gentle "complete your arc". |
| **FOMO (ethical)** | Anticipation > anxiety. | Countdown to *future* drops (excitement), recap of *past* sold-out drops ("you missed VILLAIN ARC 01 — never again"). |

**Anti-dark-pattern guardrails (non-negotiable):**
- Never fake countdowns, fake stock, fake "X bought in last hour."
- Never pre-check upsells or hide unsubscribe.
- Scarcity must be true scarcity. The brand's whole value is trust in the rarity. Faking it kills the $100M outcome.

**The core loop (why it's addictive):**
`Anticipation (countdown/teaser) → Ritual (drop goes live) → Acquisition (fast checkout) → Status (badge/member #) → Belonging (community) → Anticipation (next drop teased)`

---

## 3. Homepage — Full Wireframe

Mobile-first sequence. Desktop expands the same blocks. Goal of homepage: **convey aura in 3 seconds, route to the live drop, capture the email.**

```
┌─────────────────────────────────────────────┐
│ 00. ANNOUNCEMENT BAR (mono, scrolling)        │  ← live: "VILLAIN ARC 02 — DROPS FRI 8PM IST · JOIN THE LIST"
├─────────────────────────────────────────────┤
│ 01. NAV (minimal: logo · SHOP · DROPS ·       │
│     LORE · cart[2])  + Venom dot when live    │
├─────────────────────────────────────────────┤
│ 02. HERO                                      │
│  - Full-bleed video/loop or hero still        │
│  - DISPLAY-MEGA one word ("DELUSION")         │
│  - Sub line (mono): the thesis               │
│  - 2 CTAs: [SHOP THE DROP] [JOIN THE CULT]    │
│  - Live countdown if drop pending             │
├─────────────────────────────────────────────┤
│ 03. LIVE / NEXT DROP STRIP                    │
│  - Countdown (mega mono) OR "LIVE NOW"        │
│  - Featured drop hero product + CTA           │
│  - Real stock indicator                       │
├─────────────────────────────────────────────┤
│ 04. COLLECTIONS RAIL (horizontal scroll)      │
│  - 6 archetype tiles (MKB AAG, VILLAIN ARC…) │
│  - each: name + 1-line emotion + cover image  │
├─────────────────────────────────────────────┤
│ 05. PRODUCT HIGHLIGHTS ("THE CANON")          │
│  - 3-up hero pieces, large, editorial         │
│  - hover = alt shot, mono price, stock        │
├─────────────────────────────────────────────┤
│ 06. STORYTELLING / LORE BLOCK                 │
│  - Full-bleed editorial image + manifesto     │
│  - "READ THE LORE →"                          │
├─────────────────────────────────────────────┤
│ 07. SOCIAL PROOF / THE CULT                   │
│  - UGC grid (#BADINFLUENCE), member count     │
│  - live ticker (real recent drops/joins)      │
├─────────────────────────────────────────────┤
│ 08. WAITLIST / EARLY ACCESS                   │
│  - "GET IN BEFORE THE WORLD DOES"             │
│  - email + (optional) referral hook           │
├─────────────────────────────────────────────┤
│ 09. NEWSLETTER / CULT SIGNUP (full-bleed)     │
│  - big statement + single email field         │
│  - "NO SPAM. ONLY GOSPEL."                    │
├─────────────────────────────────────────────┤
│ 10. FOOTER (mono, dense, editorial)           │
│  - sitemap, socials, member #, mfg note,      │
│    "MADE ONCE. WORN FOREVER."                 │
└─────────────────────────────────────────────┘
```

**CTA placement strategy:**
- Primary CTA (`SHOP THE DROP` / `JOIN THE CULT`) appears in: hero, sticky on scroll (mobile bottom bar), drop strip, and final newsletter block — **4 capture points**, escalating from low-commitment (browse) to mid (email) without nagging.
- Sticky mobile bottom bar: `[ JOIN THE CULT ]` until email captured, then becomes `[ SHOP THE DROP ]`.

---

## 4. Product Pages (PDP) — Trust + Desire Engine

### 4.1 Layout (mobile-first)
```
[ Sticky mini-nav: back · title · cart ]
[ IMAGE GALLERY — full-width, swipeable, 4:5 ]
   · zoom on tap, alt angles, on-body + flat
   · last slide = "the lore" / detail macro shots
[ BREADCRUMB: COLLECTION / PRODUCT (mono) ]
[ TITLE (display-2) + PRICE (mono) ]
[ SCARCITY ROW: "07 LEFT · MADE ONCE" (siren) ]
[ SIZE SELECTOR (see 4.3) + size guide link ]
[ FIT NOTE: "oversized — size down for regular" ]
[ ADD TO CART (full-width, Venom, sticky on scroll)]
[ TRUST ROW: shipping · returns · authenticity ]
[ DETAILS ACCORDION: fabric, weight (GSM), care, made ]
[ THE STORY: this piece's role in the collection ]
[ COMPLETE THE FIT: pair suggestions ]
[ THE CANON: more from this collection ]
[ UGC: worn by the cult ]
```

### 4.2 Product Imagery Strategy
A premium PDP needs a **fixed shot sequence** (consistency = trust):
1. **Hero on-body** (full outfit, attitude, the aura shot).
2. **Front flat-lay** (product truth, true color).
3. **Back detail.**
4. **Macro / fabric texture** (proves quality — the "hand-crafted" claim made visible).
5. **Lifestyle / lore** (the world, the vibe).
6. **Scale reference** (model height + size worn).
- All shots same aspect (4:5 PDP, 1:1 grid). Dark or neutral backgrounds. Grain treatment on lifestyle, clean on product-truth shots.
- **Video micro-loop** as first slide for hero products (motion = aura).

### 4.3 Sizing UX (the #1 trust + return-rate lever)
- Sizes as **large tappable chips**, not a dropdown. Out-of-stock sizes shown but struck-through + "NOTIFY ME".
- **Fit intelligence:** every product tagged with fit (`OVERSIZED / REGULAR / BOXY`) + a one-line human note ("Runs big. Sized for layering.").
- **"Find my size" mini-flow:** height + weight + usual-fit preference → recommendation. Optional, mono-styled, feels like a system not a form.
- **Size guide** = drawer (not new page) with cm + inches + model specs + garment measurements (not just S/M/L — real numbers = premium).
- Persist last-chosen size across the site.

### 4.4 Scarcity Indicators (real-time, truthful)
- Stock count in mono, turns Siren red under threshold (`≤ 8`).
- "MADE ONCE — NO RESTOCK" badge on limited pieces.
- Live "X viewing" only if real.
- Sold-out: product stays visible, image desaturates, "SOLD" stamp, `NOTIFY FOR RESTOCK / NEXT DROP`. Sold-out items are **social proof** — never hide them.

### 4.5 Cart Behavior
- **Add-to-cart = drawer, not page redirect** (keeps shopping momentum). Slides from right (desktop) / up (mobile), 300ms with weight.
- On add: product flies to cart icon (micro-anim), cart badge ticks up, success state in Venom.
- Cart shows: line items, mono prices, **free-shipping progress bar** ("₹540 TO FREE SHIPPING"), real low-stock warnings per line, gentle "complete the fit" cross-sell (1 item max — never spammy).
- **No forced account.** Guest checkout default, account offered post-purchase ("save your member #").
- Persistent cart across sessions (logged-in & cookie). Abandoned-cart = a single, classy email, brand-voiced.

### 4.6 Mobile Purchase Flow (the money path)
`PDP → [ADD] → cart drawer → [CHECKOUT] → express pay (Razorpay UPI/cards/wallets) → confirmation w/ member # + share`
- Sticky `ADD TO CART` bar always visible on PDP scroll.
- Express checkout (UPI one-tap) above the fold in cart for India-first speed.
- Checkout = single screen, autofill, mono receipt aesthetic, address + pay. Minimal fields. **Sub-3-tap from cart to paid** is the target.

---

## 5. Collections — Emotional Architecture

Collections are **archetypes / character classes**, not seasons. Each has a distinct emotional temperature, palette accent moment, and copy voice. The customer self-selects the version of themselves they're dressing.

| Collection | Emotional core | Feels like | Palette moment | Voice |
|---|---|---|---|---|
| **MKB AAG** | Raw fire / hometown pride / rebellion (the flagship, "set it ablaze") | Walking out of a cypher, smoke behind you | Heavy black + ember/Siren flashes | Defiant, rooted, hood-luxury |
| **VILLAIN ARC** | The era you stop being nice. Power through refusal. | The glow-up montage's dark second act | Pure Void + Venom slash | Cold, confident, "they made me like this" |
| **MOTION** | Momentum, sport, grind, never static | Pre-PR adrenaline / 5am run | Monochrome + speed-blur, Venom | Kinetic, urgent, gym-coded |
| **LORE** | Origin myth, depth, the canon | Reading the brand's gospel by candlelight | Bone on Void, archival grain | Mythic, slow, sacred |
| **DELUSION** | Confidence before proof / manifestation | Believing it before it's real | High-contrast B/W, Venom whisper | Surreal, aspirational, unbothered |
| **MAIN CHARACTER** | Spotlight, self-belief, you're the plot | Entering the room, everything slows | Clean premium, max negative space, single Venom hit | Bold, generous, cinematic |

**Collection page structure (each):**
```
[ COLLECTION HERO: name (display-mega) + emotional thesis + cinematic media ]
[ THE STATEMENT: 2-3 line manifesto setting the emotional frame ]
[ DROP STATUS: live / countdown / archived ]
[ PRODUCT GRID (strict, the pieces) ]
[ LOOKBOOK / EDITORIAL break (full-bleed) ]
[ THE LORE: how this collection fits the canon ]
[ CROSS-COLLECTION: "your arc continues →" ]
```
Each collection gets a **signature transition** (see §6) so entering it feels like changing worlds.

---

## 6. Motion Design

**Philosophy: "Heavy & Decisive."** Nothing floats. Everything has mass, lands with intent, and respects the user's time. Motion creates *anticipation and ritual*, never delay.

**Global easing tokens:**
- `--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1)` — primary; fast start, soft confident landing.
- `--ease-in-out-quart: cubic-bezier(0.76, 0, 0.24, 1)` — page/section transitions.
- `--ease-spring` (Framer Motion `{type:'spring', stiffness:400, damping:34}`) — cart/interactive.

**Duration scale:** micro `120ms` · standard `220ms` · expressive `360ms` · cinematic `600ms`. Never exceed 600ms for functional UI.

| Moment | Motion |
|---|---|
| **Page transitions** | Venom wipe or Void curtain across the screen (300ms) covering the route change — feels like a scene cut. Collection→collection uses that collection's signature wipe. Text "settles" into place (mask reveal up, staggered 40ms). |
| **Cart interactions** | Item physically flies to cart; drawer springs in with weight; success pulse in Venom; quantity changes animate the number (mono roll). |
| **Hover** | Card image crossfades to alt shot; CTA fill-sweep; title underline draw. All ≤220ms. |
| **Product reveals** | On scroll, products mask-reveal upward (clip-path), staggered. Hero products scale-in from 0.96 w/ slight blur→sharp. |
| **Collection launches** | Full-screen mono countdown → at 00:00 a Venom flash + curtain drop → drop is live. Confetti? No. A single decisive flash. Premium restraint. |
| **Scroll** | Subtle parallax on hero/lore media only (8–12% depth). Never on product (truth must stay still). |
| **Loading** | Type-based / skeleton shimmer (see §1.9). |

**Performance rules:** animate only `transform` & `opacity`. Respect `prefers-reduced-motion` (cut to instant). 60fps or it doesn't ship. Motion budget: hero + 1 signature moment per page, not everywhere (over-animation reads cheap).

---

## 7. Brand Language (Voice & Copy)

**Voice:** Confident, cult-like, minimal, internet-native, a little unhinged but never cringe. Speaks *to* the customer as already one of us. Short sentences. No corporate softness. No exclamation-mark begging. Lowercase-internet meets prophetic.

**Voice do/don't:**
- ✅ "you're early." ❌ "Welcome to our store!"
- ✅ "made once. gone forever." ❌ "Limited stock available, buy now!!!"
- ✅ "the algorithm sent you here for a reason." ❌ "Check out our amazing products."

### CTA Copy
- Primary shop: `SHOP THE DROP` · `CLAIM IT` · `TAKE IT` · `SECURE THE BAG`
- Join: `JOIN THE CULT` · `GET ON THE LIST` · `ENTER THE LORE`
- Cart: `ADD TO CART` → on add: `IT'S YOURS` · `LOCKED IN`
- Checkout: `CHECKOUT` → `MAKE IT REAL`
- Waitlist: `GET IN EARLY` · `BEAT THE WORLD TO IT`
- Sold out: `NOTIFY ME` · `DON'T MISS THE NEXT ONE`

### Product Descriptions (template + example)
Structure: *one-line aura hook* → *what it is (honest)* → *the detail flex* → *fit note*.
> **"AURA HEAVYWEIGHT HOODIE"**
> the only layer you need to be the most interesting person in the room.
> 480 GSM brushed-back cotton fleece. boxy, dropped shoulders, garment-dyed so no two are identical.
> made once. oversized fit — size down if you want it less feral.

### Collection Descriptions (examples)
- **VILLAIN ARC:** "every great story needs the moment they stopped being nice. this is your uniform for it. cold. deliberate. unbothered by their opinion."
- **DELUSION:** "confidence is just delusion that came true. wear it before you believe it. believe it before they do."
- **MAIN CHARACTER:** "the room reorganizes when you walk in. dress like the plot follows you. because it does."

### Empty States
- Empty cart: "nothing here yet. that's a you problem. → SHOP THE DROP"
- No orders: "your legend hasn't started. fix that."
- Search no results: "even the algorithm's confused. try again."
- Empty wishlist: "you want everything. respect. start saving it here."

### Cart Copy
- Free-shipping bar: "₹540 away from free shipping. or don't. flex either way."
- Low stock in cart: "07 left. someone's about to take yours."
- Cart heading: "THE LOOT"

### Error Messages (human, on-brand, never blame-y but never bland)
- 404: "this page is in its disappearing arc. → GO HOME"
- Payment failed: "the bank got scared. it happens. try again."
- Form error: "we need more. fill it in."
- Server error: "we broke something. we're villains, not engineers (we're fixing it)."
- Out of stock at checkout: "someone beat you to it. brutal. here's what's still alive →"

---

## 8. Community Strategy (the moat)

The product is the entry fee; the **community is the retention engine** and the thing competitors can't copy.

### 8.1 Waitlists
- Drop waitlist with **position number** ("you're #428 in line"). Position = status.
- Climb the list by referring / sharing (ethical gamification).
- Waitlist members get a guaranteed early-access window before public.

### 8.2 Referral System
- "Bring your influence." Refer → both get early access / a member tier boost (not just discount — status > price for this audience).
- Referral leaderboard with OG badges. Top referrers get drop-day priority.
- Shareable referral card = a designed asset (their member # + Venom), built to post on stories.

### 8.3 Early Access Tiers
| Tier | Name | Earned by | Perk |
|---|---|---|---|
| 0 | **Outsider** | signed up | newsletter, public drops |
| 1 | **Initiate** | first purchase / verified email | 1hr early access |
| 2 | **Insider** | 3 drops attended / 1 referral | 6hr early, member colorways |
| 3 | **OG / Cult** | early member or top referrer | first access, exclusive pieces, name in lore |

### 8.4 Limited Drop System
- Scheduled drops (e.g. Friday 8PM IST) = **ritual & habit** (appointment shopping).
- Pre-drop: teaser + countdown + waitlist. Drop: live timer, real stock. Post-drop: "sold out in X min" recap = social proof + FOMO for next.
- Optional raffle/queue for hyped pieces (Supreme/Corteiz model) for fairness + hype.
- Drop calendar page so the cult plans their week around you.

### 8.5 Loyalty System
- **Aura points / Influence score** earned by: purchases, referrals, UGC posts, drop attendance, streaks.
- Visible member identity: **member number** (`#0428`), tier badge, drop streak. Identity > discounts.
- Rewards skew toward *access and status* (early drops, exclusive pieces, name in the lore, IRL invites) over % off — protects margin and premium positioning.

---

## 9. Mobile Experience (mobile-first, this is where 80%+ buy)

- **Sticky bottom action bar:** context-aware (`JOIN THE CULT` → `SHOP THE DROP` → on PDP `ADD TO CART`). Thumb-zone primary action always reachable.
- **One-hand everything:** key CTAs in bottom 1/3 of screen.
- **Gallery:** full-bleed swipe, pinch-zoom, dot indicators in mono.
- **Cart:** bottom sheet, not full page. Express UPI checkout first.
- **Drop mode:** dedicated full-screen countdown + live drop UI optimized for fast tapping under hype load.
- **Performance:** LCP < 2.0s on 4G, image lazy-load + blur-up, route prefetch, no layout shift. Speed IS luxury on mobile.
- **Haptics:** subtle haptic on add-to-cart / drop-live (where supported) = physical ritual.
- **Tap targets:** ≥ 44px. Size chips, qty, nav all thumb-sized.
- **Reduce hover-dependence:** all hover affordances have tap equivalents (alt image = tap to flip).

---

## 10. Implementation (Next.js 15 + TS + Tailwind + shadcn/ui)

### 10.1 Architecture
- **Next.js 15 App Router**, React Server Components for product/collection data (fast, SEO), Client Components for cart/interaction/motion.
- **Rendering:** SSG/ISR for collection & PDP (revalidate on stock change via webhook/tag), dynamic for cart/account/drop timers.
- **State:** `zustand` for cart (persisted to localStorage + synced to DB for logged-in). Server Actions for mutations.
- **DB:** MongoDB via Mongoose/native driver. Collections: `products`, `collections`, `users`, `orders`, `drops`, `waitlist`, `referrals`.
- **Auth:** JWT (httpOnly cookie), middleware-protected member/account/early-access routes. Consider `jose` for edge-compatible JWT.
- **Payments:** Razorpay (Orders API → checkout → webhook for verification; never trust client). UPI/cards/wallets, India-first.
- **Media:** Next/Image + a CDN (Cloudinary/Vercel) for responsive + blur placeholders.
- **Motion:** `framer-motion` (now `motion`) for transitions/cart/reveals. `next-view-transitions` or the View Transitions API for page wipes.

### 10.2 Design Tokens → Code
Tokens live in `app/globals.css` as CSS variables and are mapped into Tailwind v4 via `@theme inline` (see that file). shadcn/ui consumes the same `--background/--foreground/--primary` vars so every shadcn component is automatically on-brand. **Change a token once, the whole system updates.**

### 10.3 shadcn/ui Component Map
| BAD INFLUENCE component | Built on shadcn primitive | Notes |
|---|---|---|
| Cart drawer | `Sheet` | right (desktop) / bottom (mobile), spring motion |
| Size guide | `Drawer` / `Dialog` | cm+inch table |
| Add-to-cart toast | `Sonner` | "IT'S YOURS", Venom |
| Size chips | `ToggleGroup` | large, OOS struck-through |
| Details | `Accordion` | fabric/care/made |
| Mobile bottom bar | custom + `Button` | sticky, context-aware |
| Drop countdown | custom client comp | mono, server-synced time |
| Newsletter / waitlist | `Input` + `Button` + `Form` (+ `zod`) | mono styling |
| Nav | `NavigationMenu` / custom | minimal, Venom-dot when live |
| Filters | `Select` / `Popover` / `Checkbox` | collection/size/price |
| Member badges | `Badge` | tier + member # |
| Skeletons | `Skeleton` | Venom shimmer |
| Tabs (PDP story) | `Tabs` | details/story/shipping |

**Style overrides:** set shadcn buttons to `rounded-none`, mono uppercase labels, Venom primary. Use the CVA variants to add `drop`, `cult`, `ghost-venom` button variants.

### 10.4 Suggested Routes
```
/                       home
/drops                  drop calendar + live drop
/drops/[slug]           individual drop
/collections            all collections
/collections/[slug]     MKB-AAG, VILLAIN-ARC, MOTION, LORE, DELUSION, MAIN-CHARACTER
/products/[slug]        PDP
/lore                   brand story / canon
/cult                   community / membership / tiers
/account                member dashboard (#, tier, orders, streak)
/account/orders
/cart  /checkout
/waitlist/[drop]
api/ (razorpay, auth, stock, waitlist, referral)
```

### 10.5 Component Library Foundations to Build First
1. `Button` (variants: drop, cult, ghost-venom, sold-out) — sharp, mono.
2. `ProductCard` (hover flip, mono price, stock).
3. `CartDrawer` (Sheet + zustand + free-ship bar).
4. `Countdown` (server-time-synced, mono).
5. `SizeSelector` (ToggleGroup + fit note + notify-me).
6. `CollectionHero` (display-mega + media + signature transition).
7. `StockBadge` (truthful, Siren under threshold).
8. `MemberBadge` / tier system.
9. `PageTransition` wrapper (View Transitions / framer).
10. `AnnouncementBar`, `Newsletter`, `UGCWall`.

### 10.6 Performance & Quality Bars
- LCP < 2.0s (mobile 4G), CLS < 0.05, INP < 200ms.
- Fonts: `next/font` self-hosted, `font-display: swap`, subset.
- Lighthouse ≥ 95 perf/SEO/a11y.
- A11y: focus-visible Venom ring, semantic landmarks, alt text as brand-voiced copy, `prefers-reduced-motion`, AA contrast (bone-on-void passes; Venom used on dark, never small text on Venom).

### 10.7 Conversion Principles Summary (the checklist)
1. 3-second aura: hero communicates identity instantly.
2. One clear primary action per screen.
3. Real scarcity, visible and truthful.
4. Email capture before they leave (exit/scroll-triggered, once, classy).
5. Add-to-cart never leaves the page (drawer).
6. Express mobile checkout (UPI), < 3 taps cart→paid.
7. Sold-out = social proof, not dead ends.
8. Status & belonging on every member touchpoint.
9. Speed everywhere (speed = trust = luxury).
10. Every drop ends by teasing the next (close the loop).

---

## Visual References / Moodboard Direction
- **Layout & restraint:** Supreme, Represent, Aimé Leon Dore, SSENSE (editorial grid + air).
- **Cult energy & drops:** Corteiz (RTW), Trapstar, Broken Planet.
- **Type & motion:** Off-White (helvetica brutalism), Balenciaga.com (motion + monochrome), Vercel/Linear (premium dark UI, mono accents).
- **Internet-native premium:** Aphex/terminal aesthetics, energy-drink/gym branding for the Venom accent rationale.
- **Anime energy (no infringement):** original aura/speed-line motifs, glow, motion blur, "power-up" launch moments — vibe, never IP.

---

*Made once. Worn forever. — BAD INFLUENCE*
