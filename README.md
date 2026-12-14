# Sahibzada M. Shahzaib — AI Engineer Portfolio

A modern, responsive, component-driven portfolio built with pure **HTML5, CSS3, and ES Module JavaScript**.

## Architecture

- `index.html` — Semantic entry point with skip-link, landmark mounts, and live regions.
- `src/data/portfolioData.js` — Centralized portfolio content and metrics.
- `src/utils/dom.js` — Lightweight XSS-safe DOM factory (`el`), inline SVG icon set (`icon`), and toast helper (`showToast`).
- `src/components/widgets/` — Reusable UI primitives:
  - `Button.js`
  - `SectionHeading.js`
  - `ProjectCard.js`
  - `SkillCard.js`
- `src/components/` — Modular section components:
  - `Navbar.js` (includes scroll progress bar, active nav tracking, theme toggle, mobile drawer)
  - `Hero.js`
  - `About.js`
  - `Skills.js`
  - `Projects.js` (includes category filter, live item count, and case-study modal)
  - `Experience.js` (chronological timeline)
  - `Services.js` (with direct inquiry topic pre-fill)
  - `Testimonials.js`
  - `Contact.js` (inline validation, error recovery, loading state, success/error banners)
  - `Footer.js`
- `src/styles/` — Layered design system (`tokens.css`, `base.css`, `components.css`, `sections.css`).

## HCI & UX Implementation

- **Nielsen's 10 Usability Heuristics**:
  1. *Visibility of system status*: Scroll progress bar, active nav highlights, live project filter count, form character counter, submit loading state, and toast feedback.
  2. *Match between system and real world*: Clear AI domain terminology paired with business outcomes and chronological career timeline.
  3. *User control and freedom*: "All" filter reset, `Esc`/backdrop close for modal and mobile drawer, theme toggle, form reset, and back-to-top link.
  4. *Consistency and standards*: Shared widget primitives (`Button`, `SectionHeading`, `ProjectCard`, `SkillCard`) and design tokens.
  5. *Error prevention*: `blur` + `input` validation, character limits, email format checks, and double-submit protection.
  6. *Recognition rather than recall*: Sticky nav, inquiry topic selector, and one-click email copy.
  7. *Flexibility and efficiency of use*: Keyboard focus rings, skip link, `Esc` support, and service-to-contact pre-fill.
  8. *Aesthetic and minimalist design*: High-contrast dark/light palettes with focused card density.
  9. *Help users recognize, diagnose, and recover from errors*: Field-specific error guidance, error summary banner, and auto-focus on the first invalid field.
  10. *Help and documentation*: Case study modal architecture breakdowns, field placeholders, and response-time expectation.
- **Gestalt Principles**: Proximity, Similarity, Continuity (Experience Timeline & reading axis), Closure, Figure-Ground, and Common Region.

## Running Locally

Because the app uses native ES Modules (`<script type="module">`), serve it over HTTP rather than `file://`:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.
