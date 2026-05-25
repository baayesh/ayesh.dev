# ayesh.dev — Project Context

Personal portfolio site for **Ayesh Bamunuarachchi**, a senior software engineer / mobile developer.
Built with **Next.js (App Router)**, **Tailwind CSS v4**, **Framer Motion**, **TypeScript**.

---

## Stack & Config

- Framework: Next.js (App Router, `"use client"` components throughout)
- Styling: Tailwind CSS v4 (`@import "tailwindcss"` in globals.css, no `tailwind.config.*`)
- Animation: Framer Motion v12
- Fonts: Lexend (headlines + body), monospace code font via CSS vars
- Icons: `react-icons` (fi, si, fa sets)
- Color tokens defined in `globals.css` `:root` and `@theme inline` — use `bg-surface`, `text-primary`, `text-on-surface-variant`, etc.
- Email: `@emailjs/browser` for contact form submissions

---

## Key CSS Classes (globals.css)

| Class | What it does |
|---|---|
| `.glass-panel` | Frosted glass card — `bg-white/4`, `backdrop-blur-20px saturate-140%`, inset highlight shadow |
| `.navbar-glass` | Fixed nav bar — `bg rgba(22,14,33,0.98)`, `blur(48px) saturate(160%)` |
| `.glow-effect` | Mouse-tracking radial gradient overlay (absolute, pointer-events-none) |
| `.font-headline` | Applies `var(--font-headline)` |
| `.font-code` | Applies `var(--font-code)` monospace |

---

## File Structure

```
src/
  app/
    page.tsx          — Main page (all sections inline)
    layout.tsx        — Root layout, font setup
    globals.css       — CSS variables, glass-panel, navbar-glass, glow-effect
    assets/
      lawrence/
        1.png         — Laptop mockup (home page)
        2.png         — Tablet mockup (about page)
        3.png         — Phone mockup (content page)
  components/
    Navbar.tsx        — Fixed nav, active-section detection, Resume button → ResumeModal
    HeroSection.tsx   — Animated hero with CyclingWord + HoverWord
    ProjectCard.tsx   — Card with optional screenshot showcase (zoom on hover) + optional link
    ResumeModal.tsx   — Glassy modal with PDF viewer + download + social links
    ContactForm.tsx   — EmailJS-wired contact form (name, email, message fields)
    Button.tsx        — motion.a, variants: primary | secondary | ghost
    SectionHeading.tsx
    Tag.tsx           — Skill tag with icon
    Footer.tsx
  assets/
    img-1.jpg         — Background image for "Years of Experience" card
    episodes/
      1.png, 2.png, 3.png  — Episodes app screenshots (phone-framed PNGs)
    resume/
      CV of Ayesh Bamunuarachchi.pdf  — Source (also copied to public/)
public/
  CV of Ayesh Bamunuarachchi.pdf  — Served at /CV%20of%20Ayesh%20Bamunuarachchi.pdf
.env.local            — EmailJS keys (gitignored via .env* in .gitignore)
```

---

## Page Sections (page.tsx)

### Hero (`#home`) — HeroSection.tsx
- `CyclingWord`: "Performant → Scalable → Resilient → Reliable" cycling every 2.5s, width-animated to prevent layout jump
- `HoverWord`: each word floats up + brightens on hover
- Layout: "Architecting {CyclingWord}" on line 1, "solutions for the web." on line 2
- Responsive: `text-[2rem] sm:text-5xl lg:text-6xl`, buttons in `flex-row flex-wrap`

### About (`#about`)
- Grid: `md:grid-cols-[1.9fr_1fr]` — left: About Me text card; right: 2-card column
- Right column on mobile: `grid-cols-2` (experience card + mindset card side by side)
- Experience card: `img-1.jpg` background with `bg-black/55` overlay, shows "4+ Years of Experience"
- Cards use `border-primary/30` (more visible than the default `/10` used elsewhere)

### Skills (`#skills`)
- 4 `glass-panel` cards: Languages, Frameworks, Databases, Tools
- Grid: `grid-cols-2 md:grid-cols-2 lg:grid-cols-4`
- Uses `Tag` component with icon + label

### Projects (`#projects`) — ProjectCard.tsx
- `Episodes` — React Native educational app (physics content: lectures, problem sets, lab sessions)
  - Screenshots: `src/assets/episodes/1.png, 2.png, 3.png` (phone-framed PNGs)
  - Hover on each screenshot → `scale: 1.85, y: -28` zoom with spring animation
  - Base transforms: side screens rotated ±5°, centre elevated
  - accent: `bg-violet-950/80 text-violet-200`
- `St. Lawrence's Convent` — School institutional website
  - Screenshots: `src/app/assets/lawrence/1.png, 2.png, 3.png` (laptop/tablet/phone mockups)
  - Tags: WordPress, PHP, MySQL
  - Link: https://stlawrences.lk/ (arrow badge is a real `<a>` tag)
  - accent: `bg-red-950/80 text-red-200`

### Contact (`#contact`)
- Two-panel grid: `lg:grid-cols-[1.2fr_0.8fr]`
- Left: contact info (email, location, phone)
- Right: `<ContactForm />` component (EmailJS-wired)

---

## Navbar (Navbar.tsx)
- Active section detection via `IntersectionObserver` on all `section[id]` elements
- **Resume button** (desktop + mobile) → opens `ResumeModal`
- Mobile: hamburger menu with slide-down panel

## ResumeModal (ResumeModal.tsx)
- Triggered by Resume button in Navbar
- Glassy dark modal (`max-w-5xl`, `rounded-[2rem]`)
- Features: AB avatar, stats (4+ years, 10+ projects, 3 languages), decorative glow blobs
- PDF viewer: `<object>` tag pointing to `/CV%20of%20Ayesh%20Bamunuarachchi.pdf`
- Footer: social icon links (email, LinkedIn, GitHub) + Download CV button
- Escape key closes, body scroll locked while open

## ContactForm (ContactForm.tsx)
- Uses `@emailjs/browser` — `emailjs.sendForm()` with a `ref` on the `<form>`
- Field names must match EmailJS template variables exactly: `name`, `email`, `message`
- `noValidate` on `<form>` — browser-native validation suppressed; all validation is custom
- Per-field inline validation: errors shown below each field only after the field is `touched` (blurred or submit attempted)
  - Name: required, min 2 chars
  - Email: required, regex format check
  - Message: required, min 10 chars
- State: `errors: Partial<Record<Fields, string>>`, `touched: Partial<Record<Fields, boolean>>`
- `validate(field, value)` — single-field validator; `validateAll(form)` — runs all fields on submit
- Invalid field border turns `border-red-500`; valid/untouched uses `border-primary/20 focus:border-primary`
- Submit blocked if `validateAll` returns any errors; EmailJS only called when form is clean
- Status states: `idle | sending | success | error` — button shows "Sending…" while in-flight
- On success: form resets, `errors` and `touched` cleared, green confirmation shown
- On error: red error message shown
- Labels use `htmlFor`/`id` pairs (not nested inputs) — avoids JSX ambiguous-spacing lint warning
- Env vars (stored in `.env.local`, set in Vercel dashboard for deployment):
  - `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
  - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
  - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`

---

## ProjectCard (ProjectCard.tsx)
- Props: `title`, `description`, `tags`, `accent`, `label`, `link?`, `screenshots?`, `previewLabel?`
- `link` (optional): when provided, the top label badge renders as `<a target="_blank">` linking to the live site
- Screenshots rendered with framer-motion `animate` (not `style`) so `whileHover` can override cleanly
- `overflow-hidden` intentionally absent from article and screenshot container — allows hover zoom to break out of bounds

---

## Design Tokens

```css
--primary:   #6366f1  (indigo)
--secondary: #c0c1ff
--surface:   #161121
--background:#100b1b
--on-surface:#e9def6
--on-surface-variant: #cfc2d6
```

---

## Known Patterns / Decisions

- All cards use `rounded-[2rem]` (responsive: `rounded-[1.5rem] sm:rounded-[2rem]`)
- `glass-panel` must be defined in `globals.css` — it has no Tailwind equivalent
- PDF must live in `public/` to be served; the `src/assets/resume/` copy is the source
- `ProjectCard` uses framer-motion `animate` (not `style`) for base screenshot transforms so `whileHover` can override them cleanly
- `CyclingWord` uses a hidden ghost span + `useLayoutEffect` to measure text width and animate the container — prevents "Architecting" from jumping
- `overflow-hidden` intentionally removed from ProjectCard article and screenshot container to allow hover zoom to break out of bounds
- Lawrence screenshots live in `src/app/assets/lawrence/` (not `src/assets/`) — imported with relative path `./assets/lawrence/` from `page.tsx`
- `.env*` is gitignored; Vercel env vars are set via dashboard (Settings → Environment Variables)
- Browser autofill background override in `globals.css` via `:-webkit-autofill` inset `box-shadow` trick — keeps input background at `--surface-container-lowest`, text at `--on-surface`; `transition: background-color 5000s` prevents the white flash on some browsers
