# Vibritt — Ultimate Creative Code Prompt
### Dark Luxury Web Agency Portfolio · HTML/CSS/JS or React

---

## 0. ACTIVE BASELINE CONFIGURATION

```
DESIGN_VARIANCE:   9   // Asymmetric, editorial chaos — masonry, fractional grids, broken layouts
MOTION_INTENSITY:  8   // Scroll choreography, staggered reveals, magnetic physics, clip paths
VISUAL_DENSITY:    3   // Dark luxury — deep breathing room, expensive spacing, nothing cramped
```

These three numbers govern every decision in this document. Do not ignore them.

---

## 1. MISSION BRIEF

Build a **complete, single-page portfolio website** for **Vibritt** — a two-person web design and development agency. The site must feel like it was built by the people who understand the internet better than anyone else in the room. It should be so well-crafted that a potential client lands on it and immediately thinks: *"I need these people."*

**Primary goal:** Establish creative authority. The site itself is the portfolio.  
**Secondary goal:** Inbound lead generation. Every section should funnel toward the contact form.
**Stack:** React + Framer Motion + Tailwind CSS v3 · OR · Vanilla HTML/CSS/JS with GSAP ScrollTrigger  
**Do not mix** GSAP and Framer Motion in the same component tree.

---

## 2. BRAND IDENTITY

| Property | Value |
|---|---|
| **Name** | Vibritt |
| **Logo mark** | Wordmark with a sharp white diagonal slash cutting through the "V" — this slash is the brand's visual DNA |
| **Personality** | Culturally sharp. Young. Opinionated. Sees trends before they happen. |
| **Voice** | Direct. No fluff. Concrete verbs only. |
| **What they do** | Design and build digital experiences that stop people mid-scroll |
| **Their edge** | Two people who grew up on the internet. No bloated agency processes. Just fresh thinking. |

**BANNED copy words:** "Elevate", "Seamless", "Unleash", "Next-Gen", "Innovative", "Passionate", "Synergy"  
**USE instead:** Concrete verbs — *"We cut through clutter." "We build things that convert." "We make people stop."*

---

## 3. VISUAL SYSTEM

### Color Palette
```css
:root {
  --bg-base:       #090908;   /* Off-black with a breath of warmth */
  --bg-surface:    #111110;   /* Cards, sections */
  --bg-raised:     #1a1a18;   /* Hover states, elevated elements */
  --border:        rgba(255, 255, 255, 0.06);
  --border-warm:   rgba(201, 169, 110, 0.2);
  --gold:          #C9A96E;   /* ONE accent color — use sparingly */
  --gold-muted:    rgba(201, 169, 110, 0.12);
  --text-primary:  #F0EDE8;   /* Off-white — NEVER pure white */
  --text-secondary: rgba(240, 237, 232, 0.5);
  --text-muted:    rgba(240, 237, 232, 0.25);
}
```

**CRITICAL RULES:**
- NEVER use `#000000` or `#ffffff` — use the variables above
- NO purple gradients, NO neon glows, NO rainbow anything
- Gold is the ONLY accent — do not introduce a second color
- Shadows must be **tinted warm**, not black: `rgba(0,0,0,0.4)` is banned, use `rgba(10,8,5,0.6)`

### Typography
```
Display font:  Cormorant Garamond (weight 300, 400) — headlines, pull quotes, section numbers
UI font:       Syne (weight 400, 600, 800) — nav, labels, buttons, body
Fallback:      Georgia, serif / system-ui, sans-serif
```

**Rules:**
- Display headlines: `font-size: clamp(3rem, 8vw, 9rem)` — scale fluidly, never fixed
- Letter-spacing on headlines: `tracking-tighter` (−0.03em)
- Body text: `max-width: 60ch` — always constrain line length
- Section index numbers (01, 02...): Cormorant, italic, gold, huge — purely decorative

### Texture & Atmosphere
- **Film grain overlay:** Fixed `pseudo-element` covering the entire page — `pointer-events: none`, `z-index: 100`, SVG noise filter or a tiling PNG at `opacity: 0.04`. Apply ONLY to this fixed element — NEVER to scrolling containers (kills GPU).
- **Subtle warm radial glow:** Behind the hero headline — `radial-gradient(ellipse at 40% 50%, rgba(201,169,110,0.04) 0%, transparent 70%)`. Barely visible. Like candlelight in a dark room.
- **Section dividers:** Single `1px` lines in `var(--border)`. Never full-width — stop at `80%` of container with one end fading to transparent.

---

## 4. LAYOUT ARCHITECTURE

### Global Rules
- **Container:** `max-width: 1400px; margin: 0 auto; padding: 0 clamp(1.5rem, 5vw, 6rem)`
- **ANTI-CENTER BIAS:** Hero headline is LEFT-aligned. Never centered unless it's a CTA or single word.
- **Grid over flex-math:** Use `CSS Grid` with `grid-template-columns: 2fr 1fr`, `1fr 1fr 2fr` etc. — no `calc()` width hacks
- **Mobile (< 768px):** All asymmetric layouts collapse to `width: 100%; padding: 1.5rem`. No horizontal scroll ever.
- **Full-height sections:** ALWAYS `min-height: 100dvh` — NEVER `height: 100vh` (breaks iOS Safari)

---

## 5. ANIMATION ENGINE

### Philosophy
Animations should feel like **gravity** — things fall into place, don't pop in. Every reveal has weight. Nothing is instant. Nothing bounces like a toy.

### Load Sequence (Page Entry)
```
0ms     → Black screen
200ms   → Grain overlay fades in
400ms   → "Vibritt" wordmark — each letter clips upward from masked container, staggered 60ms per letter
800ms   → Nav links fade in left-to-right, staggered 80ms
1000ms  → Hero headline: each WORD clips upward (mask reveal, not fade), staggered 100ms per word
1400ms  → Sub-headline fades in translateY(20px → 0)
1600ms  → CTA link slides in from left
1800ms  → Vertical gold line on right draws downward (height: 0 → 100%, 600ms)
```

### Scroll Reveals (Global Rule)
Every section entry: `translateY(50px) + opacity(0) → translateY(0) + opacity(1)`, `duration: 800ms`, `easing: cubic-bezier(0.16, 1, 0.3, 1)`.  
Stagger child elements by `100ms` each. Use `IntersectionObserver` (vanilla) or Framer Motion `whileInView`.

### Section-Specific Animations

**Marquee:** Infinite horizontal scroll at `40s` loop. On hover: pauses. CSS `animation: marquee 40s linear infinite`.

**Services rows:** On scroll entry, each row's gold accent line grows `width: 0 → 100%` over `600ms` with a stagger delay. On hover: row background lifts to `var(--bg-raised)`, a thin gold left-border slides in.

**Work cards:** 
- Default: image at `scale(1.0)`, overlay hidden
- Hover: image `scale(1.04)`, dark overlay `opacity(0 → 0.75)`, project title + arrow slide up from bottom (`translateY(20px → 0)`)
- The arrow (`→`) itself translates `4px` to the right on hover

**Team photos:** Grayscale `filter: saturate(0)` by default → `saturate(1)` on hover, `transition: 600ms`

**CTA section:** On scroll entry, background warms slightly — `background-color` transitions from `#090908` to `#0f0d09` over `1200ms`. Like a candle being lit in a dark room.

**Gold accent lines (decorative):** Any standalone `<hr>` or decorative line grows from left: `scaleX(0, origin: left) → scaleX(1)` on scroll entry.

### Easing
```
Standard:  cubic-bezier(0.16, 1, 0.3, 1)   /* Ease out expo — fast start, soft landing */
Entrance:  cubic-bezier(0.22, 1, 0.36, 1)   /* For clip reveals */
Gold lines: cubic-bezier(0.87, 0, 0.13, 1)  /* Slow start, fast end — feels deliberate */
```
**BANNED:** `ease-in-out`, `linear`, spring physics, bounce. Nothing playful.

---

## 6. AI-GENERATED IMAGES — SPECIFICATION

Use AI image generation (Midjourney, DALL·E,NanoBanana Ideogram, or Stable Diffusion) for ALL placeholder images. Replace generic stock photos entirely.

### Hero Background Texture
**Prompt:** `Abstract dark luxury texture, deep charcoal surface with subtle warm gold mineral veins, macro photography, 8K, no people, dark moody atmosphere, editorial`  
**Usage:** Fixed background layer behind hero, `opacity: 0.15`, `object-fit: cover`

### Work / Case Study Mockups (generate 4 unique images)

| Project | Image Prompt |
|---|---|
| **Arclen** (E-commerce) | `High-end fashion e-commerce website displayed on a matte black MacBook Pro, dark studio lighting, product photography aesthetic, luxury clothing brand, deep shadows, warm accent colors, 16:9` |
| **Meridian Co.** (SaaS) | `Modern SaaS dashboard interface on ultrawide monitor, dark UI with data visualizations, ambient office lighting, cinematic depth of field, professional workspace, 16:9` |
| **Nōvum** (Brand Identity) | `Brand identity system spread on dark surface — logo, business cards, color swatches, editorial layout, luxury agency branding, flat lay photography, warm directional light, 4:3` |
| **Stark Studio** (Portfolio) | `Architect's portfolio website on iPad Pro and desktop monitor side by side, dark editorial design, brutalist layout, monochrome photography, deep contrast lighting, 16:9` |

### Team Photos (2 images)
**Prompt for both:** `Portrait of a young creative professional, mid-20s, candid and confident, dark studio background, soft warm side lighting, editorial magazine style, black and white, high contrast, shallow depth of field, no smile forced — natural`  
Make them clearly **two different people** — vary framing (one tight crop, one mid-shot).

### About Section Background
**Prompt:** `Abstract dark background with subtle warm light leak from top left, film photography grain, deep shadows, editorial mood, 16:9, no people, cinematic`

---

## 7. SECTIONS — FULL SPECIFICATION

---

### SECTION 01 — Hero

**Layout:** Asymmetric split. Left `65%`: typography stack. Right `35%`: vertical gold line + a single rotating circular text element ("Vibritt Studio · Web Design · Development ·" looping on a circle path, `font-size: 0.7rem`, rotating infinitely at `20s`).

**Background:** AI texture image at `opacity: 0.12` fixed behind everything. Warm radial glow centered at `40% 50%`.

**Content:**
```
[EYEBROW — gold, small caps, Syne]
Web Design & Development Studio — 2025

[HEADLINE — Cormorant, weight 300, clamp(3.5rem, 7vw, 8rem)]
The internet
has enough noise.
We cut through it.

[SUB — Syne, weight 400, var(--text-secondary), max-width: 50ch]
Vibritt is a two-person studio that builds digital
experiences businesses are proud to share.

[CTA]
Start a project →
[thin gold underline that grows left-to-right on hover]
```

**Right column elements:**
- Vertical `1px` gold line, full height of hero, fading at both ends
- Circular SVG text path rotating slowly
- A small stat block at the bottom right: `"14 projects · 3 years · 2 people"` — Syne, tiny, muted

---

### SECTION 02 — Marquee

Full-width. `80px` tall. Bordered top and bottom (`var(--border)`). Gold small-caps text, `letter-spacing: 0.15em`.

```
WEB DESIGN  ·  FRAMER  ·  WEBFLOW  ·  BRAND IDENTITY  ·  CUSTOM DEVELOPMENT  ·  CONVERSION DESIGN  ·  NO-CODE  ·  DARK LUXURY  ·  STOP THE SCROLL  ·
```

Two parallel tracks moving in **opposite directions** for depth. Second track slightly smaller text, more muted.

---

### SECTION 03 — Services

**Layout:** Left `20%`: large decorative `"02"` in Cormorant italic, gold, `font-size: clamp(6rem, 10vw, 12rem)`, `opacity: 0.15`. Right `80%`: service rows.

Each row: `display: grid; grid-template-columns: 1fr auto`. Left: service name (Syne, large). Right: one-line descriptor (Cormorant italic, muted).

Thin `1px` dividers between rows. On hover: gold left-border `4px` slides in, background lifts.

```
01  Web Design              Interfaces that feel inevitable
02  Web Development         Framer, Webflow, or fully custom code
03  Landing Pages           Built to convert, not just impress
04  Brand & Visual Identity The look that lives behind the site
05  Performance & CRO       Speed and clarity that drives results
```

---

### SECTION 04 — Work / Case Studies

**This is the hero section of the entire site.**

**Layout:** Asymmetric CSS Grid — `grid-template-columns: 2fr 1fr; grid-template-rows: auto auto`. Cards break the grid intentionally:
- Card 1 (Arclen): Full left column, tall — `aspect-ratio: 3/4`
- Card 2 (Meridian): Top right — `aspect-ratio: 16/9`
- Card 3 (Nōvum): Bottom right, offset by `margin-top: -4rem` to overlap slightly with Card 2
- Card 4 (Stark Studio): Full width below, landscape — `aspect-ratio: 21/9`, shorter

**Each card:**
- AI-generated mockup image, `object-fit: cover`, full bleed
- Bottom overlay on hover: dark gradient from transparent → `rgba(9,9,8,0.85)` from bottom
- Project name: Cormorant italic, large, white
- Industry tag: Syne small caps, gold, tiny
- `"View Project →"` slides up from `translateY(10px)` on hover

**Card hover:** `transform: scale(1.02)`, shadow deepens, overlay fades in — `transition: all 500ms cubic-bezier(0.16, 1, 0.3, 1)`

Below grid: `"See all work →"` right-aligned, Syne, muted, gold on hover.

---

### SECTION 05 — About (The Two of Us)

**Layout:** Left `55%` manifesto. Right `45%` team cards stacked.

**Left — Manifesto copy:**
```
[Section index — decorative, huge, muted]
"03"

[Headline — Cormorant, italic]
Two people.
No fluff.

[Body — Syne, var(--text-secondary)]
Most agencies hand you a project manager, a designer,
and three rounds of revisions until the work looks like
everything else. We don't do that.

We grew up online. We understand how attention works,
where trends are going before they arrive, and what
makes someone stop scrolling. Vibritt exists to give
businesses something the internet is actually hungry for:
a perspective that's genuinely fresh.
```

**Right — Team cards:**
Each card: `background: var(--bg-surface)`, `border: 1px solid var(--border)`, `padding: 2rem`.
- AI-generated portrait photo (black & white, grayscale by default, color on hover)
- Name: Syne, weight 700
- Role: Syne small caps, gold, small
- One-liner: Cormorant italic, muted

**Behind the section:** AI background image at `opacity: 0.06`, full bleed, creating a subtle atmospheric layer.

---

### SECTION 06 — Testimonials

**Layout:** Horizontal drag-scroll on mobile. On desktop: 3 cards in a `grid-template-columns: 1fr 1fr 1fr` with the middle card vertically offset by `3rem` (asymmetric).

Each card: `background: var(--bg-surface)`, `border: 1px solid var(--border-warm)`, `padding: 2.5rem`.

- Opening quote mark: Cormorant, `font-size: 6rem`, gold, `line-height: 0`, decorative
- Quote text: Cormorant italic, `1.25rem`, `var(--text-primary)`
- Author: Syne small caps, `var(--text-secondary)` — name + company

**Use realistic, non-generic names and companies. Examples:**
- *Lena Brandt, Head of Growth — Valcora Technologies*
- *Marcus Osei, Founder — Dune Collective*
- *Priya Iyer, CMO — Hollow & Co.*

---

### SECTION 07 — Work Experience Showcase

**Three-to-four notable past engagements.** Different from case studies — this is about context and credibility.

**Layout:** Timeline-style. Left: vertical `1px` gold line running full height. Each entry: connected to the line with a small gold dot. Alternating left/right text blocks (zigzag).

**Each entry:**
- Year range: Cormorant italic, gold, large
- Client/Project name: Syne, weight 700, large
- One paragraph description: what was built, what changed, what the impact was
- Tags: `[Web Design]` `[Framer]` `[3 months]` — small pill labels, `border: 1px solid var(--border)`, no filled backgrounds

**Example entries:**
```
2024  Arclen Fashion         Complete e-commerce redesign. Rebuilt
                             on Webflow from scratch. Conversion rate
                             lifted 34% within 60 days of launch.
                             [Web Design] [Webflow] [E-commerce]

2023  Meridian Co.           SaaS onboarding flow and marketing site.
                             Reduced time-to-first-value from 8 min
                             to 2 min. Built in Framer + custom JS.
                             [Framer] [SaaS] [UX Design]

2023  Nōvum Studio           Full brand identity + portfolio site.
                             Built in 3 weeks. Featured on Awwwards.
                             [Branding] [Portfolio] [Framer]

2022  Stark Architecture     Portfolio and client booking platform.
                             Custom-built in Next.js. Still running.
                             [Next.js] [Custom Dev] [Portfolio]
```

---

### SECTION 08 — Contact / CTA

**Layout:** Two rows. Top: giant headline. Bottom: form + email fallback.

**Background:** Slightly warmer than page — `#0f0d09`. Feels like a different "room."

**Headline (Cormorant, weight 300):**
```
Ready to stop
blending in?
```

**Form (dark surface card, `var(--bg-surface)`, `border: 1px solid var(--border)`, generous padding):**

Fields — label above input always, `gap: 1.5rem` between fields:
- Name
- Email (with inline validation — red border + error message below on blur if invalid)
- Tell us about your project (textarea, `min-height: 120px`)
- Budget range (styled `<select>` — `< $2k` / `$2k–$5k` / `$5k–$15k` / `$15k+`)
- `Send it →` button — Syne, gold text, `border: 1px solid var(--gold)`, no fill. On hover: fills gold, text goes dark. On click: `scale(0.98)` tactile press.

**Below form:** `or reach us directly at hello@vibritt.co` — plain text link, gold on hover.

**Footer:** Single line — `© 2025 Vibritt` · `Instagram ↗` · `LinkedIn ↗` · tiny Vibritt wordmark

---

## 8. FORBIDDEN PATTERNS (ANTI-SLOP RULES)

### Visual
- NO pure `#000` or `#fff` anywhere — use the palette variables
- NO purple, NO neon, NO colored text gradients on headlines
- NO generic box shadows — tint all shadows warm
- NO 3-equal-column card grids — use asymmetric layouts always
- NO centered hero headline — left-align or go home
- NO circular spinner loaders — use skeleton shimmer bars
- NO Unsplash URLs — they break. Use AI-generated images only
- NO emojis anywhere in the UI

### Typography
- NO Inter, NO Roboto, NO Arial — use Cormorant + Syne only
- NO oversized H1s that scream without hierarchy
- NO generic button text like "Submit" or "Click Here" — use `"Send it →"` or `"Start a project →"`

### Copy & Content
- NO fake numbers like `99.9%` or `10,000+` — use organic data: `34%`, `47.2%`, `14 projects`
- NO generic startup names: "Nexus", "Acme", "SmartFlow" — use the names provided in this brief
- NO AI copywriting filler — every sentence must say something concrete

### Code
- NEVER animate `top`, `left`, `width`, `height` — only `transform` and `opacity`
- NEVER use `h-screen` — use `min-h-[100dvh]`
- NEVER spam `z-index` without a system
- NEVER put grain/noise on scrolling containers — fixed pseudo-elements only
- NEVER mix GSAP and Framer Motion in the same component tree

---

## 9. PERFORMANCE CHECKLIST

Before shipping, verify:

- [ ] Grain overlay is on a `position: fixed` pseudo-element — NOT a scrolling container
- [ ] All animations use `transform` and `opacity` only — no layout-triggering properties
- [ ] `IntersectionObserver` thresholds set to `0.15` — not `0` (prevents premature triggers)
- [ ] Images lazy-loaded with `loading="lazy"` or React lazy
- [ ] Mobile layout is single-column and tested at `375px` viewport width
- [ ] `min-h-[100dvh]` used for hero — never `h-screen`
- [ ] No perpetual animations running in parent layout components — isolate in leaf components
- [ ] Form has empty, error, and success states — not just the default input state
- [ ] `useEffect` animation cleanup functions present (if React)
- [ ] Target Lighthouse score: **90+**

---

## 10. FINAL DIRECTIVE

This website IS the portfolio. It should make a potential client feel slightly inadequate about their current site the moment they land on it — not in an aggressive way, but in the way a well-tailored suit makes you aware of what you've been wearing.

The code should be clean enough to read like prose. The design should be opinionated enough to start a conversation. And every scroll interaction should feel like it was choreographed, not generated.

**Build it like Vibritt built it themselves.**

---

*Vibritt — a studio that builds websites worth stopping for.*