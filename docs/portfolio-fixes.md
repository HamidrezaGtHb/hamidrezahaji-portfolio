# Portfolio Fixes — Task Spec

Project: Next.js portfolio (CSS Modules, `next/image`), live at hamidrezahaji-portfolio.vercel.app.
Background color: `#F7F5F1`. Body font: Hanken Grotesk.

## Rules for the agent
- Work **one phase at a time**. After each phase: stop, list changed files, and wait for my "OK" before the next phase.
- Make **minimal, targeted diffs**. Do not refactor, rename, or restyle anything not listed here.
- Do not install new packages.
- Do not change copy/text unless the task says so.
- Both locales (`/de` and `/en`) must keep working.
- Before editing, find the relevant files yourself (search for the class names given below). Read only the files you need.

---

## Phase 1 — Hide project cards that have no real image
Cards for **Leitner, Payman, Phonepay, Carpino, FanavaCard** currently show a striped placeholder instead of an image.

- Find where the project list/data is defined.
- Add a boolean field (e.g. `featured` or `hasCover`) and **exclude** these 5 projects from the homepage work scroller (`#work`, `WorkScroller_*`).
- Keep their case pages and keep them listed on the "Alle Arbeiten / All work" page (if one exists), so I can re-enable them later by flipping the flag.

**Done when:** homepage work section shows only projects with real cover images; no striped placeholders visible on the homepage.

---

## Phase 2 — Navigation: floating glass pill
Current nav (`Nav_nav__*`, `position: fixed`) uses `mix-blend-mode: difference` and has no background → it becomes unreadable over images and large text, especially on mobile.

Change to a floating, rounded "island" nav:
- Remove `mix-blend-mode` from the nav and its children.
- Desktop: center pill containing the links (Arbeiten / Über mich / Lebenslauf). Logo "HH." and EN/DE toggle may stay left/right but each sits in its own small pill with the same surface style.
- Surface style:
  ```css
  background: rgb(247 245 241 / 0.78);
  backdrop-filter: blur(16px) saturate(1.4);
  -webkit-backdrop-filter: blur(16px) saturate(1.4);
  border: 1px solid rgb(20 19 17 / 0.08);
  box-shadow: 0 4px 24px rgb(0 0 0 / 0.06);
  border-radius: 999px;
  ```
- Position: `top: 16px`. Text color: normal dark text color of the site (no blend).
- Mobile (<768px): one full-width pill (`left/right: 12px`) with logo left, hamburger (and EN/DE if currently shown) right. Same surface style.
- Add a fallback for browsers without `backdrop-filter`: `@supports not (backdrop-filter: blur(1px)) { background: rgb(247 245 241 / 0.96); }`
- Visible keyboard focus style on all nav links/buttons (`:focus-visible` outline, 2px, offset 2px).
- Respect `prefers-reduced-motion` for any nav transition.
- Make sure anchored sections (`#work`, `#skills`, `#experience`, `#contact`) have `scroll-margin-top` so they don't sit under the nav.

**Done when:** nav text is readable over the hero, the work cards, the big skills marquee, and on mobile over body text.

---

## Phase 3 — Case page images: size and sharpness
On case pages (`/[locale]/work/[slug]`):

1. **Cover too tall on large screens.** At 1920×1080 the cover renders 1793×1009 and never fits in the viewport.
   - Wrap content in a container: `max-width: 1600px; margin-inline: auto;`
   - Cover image: `max-height: calc(100svh - 140px); width: 100%; object-fit: contain;` (keep aspect ratio, no cropping). Center it.
2. **Wrong `sizes` attribute.** The cover uses `sizes="100vw"`. Set realistic values, e.g. cover: `sizes="(max-width: 768px) 100vw, min(1600px, 92vw)"`; section images: `sizes="(max-width: 768px) 100vw, 50vw"`.
3. **Low-resolution sources.** Cover files are 1200×675 and section images 720×539, which look blurry on Retina. Do NOT try to fix this in code. Instead, output a list of every image file under `/public/work/**` with its current pixel size and the recommended export size (covers ≥ 2880px wide, section images ≥ 1400px wide). I will re-export them.

**Done when:** at 1440×900 and 1920×1080 the full cover is visible in one screen after scrolling to it; I have the image list.

---

## Phase 4 — Layout margins and contrast
1. Side padding is fixed at `56px` everywhere (nav, sections). Replace with a shared token:
   ```css
   --page-gutter: clamp(20px, 5vw, 96px);
   ```
   and apply it to nav, sections, and footer. Add a shared max-width (`1600px`) container for main content so it doesn't stretch on very wide screens. Full-bleed elements (marquee, dividers) may stay full width.
2. Contrast fixes (WCAG AA on `#F7F5F1`):
   - Muted hero text color `rgb(168,163,155)` (2.3:1) → `#8C877E` or darker (≥ 3:1 for large text).
   - Card description / small meta text `rgb(122,117,109)` at 13–14px (4.2:1) → `#6E6A63` (≥ 4.5:1).
   - If these are CSS variables, change the variable, not each usage.

**Done when:** at 1920px content no longer touches 56px edges; contrast values meet the targets above.

---

## Phase 5 — Work scroller affordance (homepage, desktop only)
The work section is a sticky, vertical-scroll-driven horizontal track (`WorkScroller_sticky`, `WorkScroller_track`, `WorkScroller_hint`, `WorkScroller_bar`, `WorkScroller_fill`). Users don't understand they must keep scrolling **vertically**.

- Hint: change the arrow from `→` to `↓` (both locales). Keep the label "Scrollen / Scroll". Keep it visible until the user has scrolled ~15% through the section (not only at the very start).
- Add a counter next to the section label: `01 / 05` format, updating as cards pass (use the active/most-visible card). Use tabular numbers (`font-variant-numeric: tabular-nums`).
- Progress bar: height 1px → 2px; track `rgb(20 19 17 / 0.12)` stays, fill keeps the dark color.
- Section height must scale with the number of cards so that after Phase 1 (fewer cards) the scroll distance is shorter. If height is hard-coded (currently ~3780px), compute it from card count.
- Keyboard: when a card link receives focus, the page must scroll vertically so that card is visible in the track (sync focus → scroll position).
- `prefers-reduced-motion: reduce` → render as a normal vertical grid (no horizontal scroll-jacking). Mobile already stacks vertically — keep that.

**Done when:** a first-time visitor sees "↓ Scrollen", a counter, and a visible progress bar; tabbing through cards keeps the focused card on screen.

---

## Final check (after all phases)
- Run `npm run build` and fix any type/lint errors you introduced.
- Give me a short list of what changed per phase and anything you could not do.
