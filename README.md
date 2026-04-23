# NordicHaul — Premium B2B Truck Website

A cinematic, minimalist B2B website for the fictional truck brand **NordicHaul**, inspired by Volvo Trucks, Tesla, and Apple's approach to product storytelling. Built with Next.js 14 App Router, TailwindCSS, and Framer Motion.

---

## Folder Structure

```
nordichaul/
├── src/
│   ├── app/                        # Next.js App Router pages
│   │   ├── layout.tsx              # Root layout (Navbar + Footer)
│   │   ├── page.tsx                # Home page
│   │   ├── globals.css             # Global styles, CSS utilities, animations
│   │   ├── not-found.tsx           # Custom 404 page
│   │   ├── about/
│   │   │   ├── page.tsx            # About metadata + server wrapper
│   │   │   └── AboutClient.tsx     # Client component (story, values, timeline)
│   │   ├── services/
│   │   │   ├── page.tsx            # Services metadata + server wrapper
│   │   │   └── ServicesClient.tsx  # Client component (6 service cards)
│   │   └── trucks/
│   │       ├── page.tsx            # Trucks listing with filter (client)
│   │       └── [id]/
│   │           ├── page.tsx        # Dynamic detail page (SSG)
│   │           └── TruckDetailClient.tsx  # Sticky nav, specs, gallery
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx          # Transparent→solid scroll, mobile menu
│   │   │   └── Footer.tsx          # Multi-column footer with CTA band
│   │   ├── sections/               # Home page section blocks
│   │   │   ├── HeroSection.tsx     # Fullscreen parallax hero
│   │   │   ├── FeaturedTrucks.tsx  # 3-column truck card grid
│   │   │   ├── SustainabilitySection.tsx  # Split image/content
│   │   │   ├── TechnologySection.tsx      # 4-column tech pillars
│   │   │   └── TestimonialsSection.tsx    # Animated testimonial carousel
│   │   └── ui/
│   │       ├── TruckCard.tsx       # Reusable truck card component
│   │       ├── AnimateOnScroll.tsx # IntersectionObserver scroll trigger
│   │       └── PageTransition.tsx  # Page-level fade-in wrapper
│   └── data/
│       └── trucks.ts               # All truck data, types, category labels
├── tailwind.config.ts              # Custom NH design tokens
├── next.config.mjs                 # Image domain config
└── tsconfig.json
```

---

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — Hero, Featured Trucks, Sustainability, Technology, Testimonials |
| `/trucks` | Full truck catalogue with category filter |
| `/trucks/[id]` | Individual truck detail — sticky sidebar nav, specs table, gallery |
| `/about` | Company story, core values, historical timeline |
| `/services` | Fleet Management, Financing, Maintenance, Support, Training, Global |

---

## Key Design Decisions

### Typography
**Barlow Condensed** for all display headings — it's industrial, tall, and commanding. Pairs with **Barlow** (regular weight) for body copy. **Share Tech Mono** for labels, tags, and specs — reinforcing the technical, precision engineering aesthetic.

### Colour System
```css
--nh-black:  #080A0D   /* near-black base */
--nh-dark:   #0D1117   /* cards, sections */
--nh-gray:   #161B22   /* elevated surfaces */
--nh-accent: #00D4FF   /* electric blue accent */
--nh-blue:   #1E90FF   /* secondary blue */
```
The electric blue accent (#00D4FF) references the EV charging glow, forward momentum, and Scandinavian ice. Used sparingly for maximum impact.

### Clip-path Chamfers
All buttons and key cards use CSS `clip-path: polygon(...)` to create asymmetric chamfered corners (cut diagonally). This gives the brand a mechanical, precision-engineered feel — like machined metal — without any borders.

### Parallax & Motion
- Hero section uses Framer Motion `useScroll` + `useTransform` for true CSS-layer parallax
- `AnimateOnScroll` wraps `IntersectionObserver` to trigger entrance animations once, on scroll
- Card `whileHover={{ y: -6 }}` provides subtle lift on hover
- Testimonials animate in/out with `AnimatePresence` for seamless transitions

### SSG for Truck Detail Pages
`generateStaticParams()` pre-renders all 6 truck detail pages at build time — zero server load, instant navigation.

### Sticky Sidebar Navigation
The truck detail page uses a custom `IntersectionObserver` array (one per section) to track scroll position and highlight the active sidebar link. Smooth `scrollIntoView` on click.

---

## Running Locally

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Build

```bash
npm run build
npm start
```

---

## Design System Quick Reference

### Buttons
```tsx
<button className="btn-primary">Primary CTA</button>
<button className="btn-secondary">Secondary CTA</button>
```

### Section Labels
```tsx
<span className="section-label">— Category</span>
```

### Scroll Animation
```tsx
<AnimateOnScroll delay={0.2} direction="up">
  <YourContent />
</AnimateOnScroll>
```

### Gradient Text
```tsx
<span className="gradient-text">Blue gradient headline</span>
```
