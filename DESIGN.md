# Creovly Design System

This document is the source of truth for how Creovly looks and behaves. Change the visual system here first, then in code. Framework migrations and refactors preserve what is written here; they are not permission to redesign.

## Quick reference

- Theme: **Test card**. White canvas, ink actions, flat colour fields. Each tool category owns one colour, taken from a broadcast test card.
- Fonts: Archivo for everything, narrow and heavy in headings; Geist Mono only for real technical values.
- Primary buttons are ink. The tally orange marks focus, links and selection, never a button fill.
- Depth comes from flat colour and hairlines. Only floating layers (menus, dialogs, the consent bar) cast a shadow.
- Radii: 8px controls, 10 to 12px panels. No pills.

## 1. Product Identity

Creovly is a modern pre-publish workspace for YouTube creators.

Brand promise: **Create smarter. Publish better.**

Creovly should feel like a creator's workbench: focused, fast, trustworthy, and useful before a creator hits Publish. It must not look like a generic SEO-tools directory, an admin dashboard template, or a copy of another SaaS brand's palette and type.

## 2. Visual Theme: Test Card

Before a broadcast, a test card proves the picture is right. Creovly does the same job for an upload.

- **Bars**: yellow, sky, green, pink and tally orange. The first four are the tool categories; the fifth is the recording light.
- **Fields**: a page opens on its category's colour as one flat panel. Working areas below it are neutral.
- **Ink**: near-black text and actions on white. In dark mode the canvas is a cool near-black and the fields become deep tints.

Character: direct, bold, practical. Large narrow headings, real thumbnails and real values carry the page.

## 3. Color Tokens

Use CSS variables from `app/globals.css`. Never hard-code brand hex values in components.

### Brand

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--brand-primary` | `#131417` | `#f1f2f5` | Primary buttons, strong marks |
| `--brand-primary-hover` | `#33363e` | `#cfd3da` | Primary button hover |
| `--brand-on-primary` | `#ffffff` | `#131417` | Text on primary |
| `--brand-accent` | `#d6360f` | `#ff7a52` | Focus ring, selection, progress |
| `--brand-on-accent` | `#ffffff` | `#131417` | Text on accent |
| `--brand-accent-deep` | `#b02a08` | `#ff9d7e` | Text links |
| `--brand-accent-soft` | `#ffe8e0` | `#3a1c13` | Selected backgrounds |

### Category colour

| Category | `data-cat` | Bar | Field |
| --- | --- | --- | --- |
| Thumbnails and Shorts | `thumbnail` | `--bar-yellow` | `--field-thumbnail` |
| Titles | `title` | `--bar-sky` | `--field-title` |
| Money and growth | `money-growth` | `--bar-green` | `--field-money` |
| Publishing, guides, support | `publishing` | `--bar-pink` | `--field-publishing` |

Set `data-cat` on a wrapper and use `.cat-field` for the panel; it re-points the text tokens so nested text stays legible. Bars keep one value in both themes. A category name always appears with its colour.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--field-thumbnail` | `#ffdf5e` | `#37300f` | Yellow field |
| `--field-title` | `#a6dcff` | `#10303f` | Sky field |
| `--field-money` | `#97e6b6` | `#12351f` | Green field |
| `--field-publishing` | `#ffbfd8` | `#3e1f2c` | Pink field |
| `--field-ink` | `#131417` | `#f6f7f9` | Headings on a field |
| `--field-body` | `#33363e` | `#d5d8de` | Body text on a field |
| `--field-rule` | `rgb(19 20 23 / 0.2)` | `rgb(246 247 249 / 0.2)` | Rules on a field |
| `--bar-yellow` | `#ffd23c` | same | Bar, both themes |
| `--bar-sky` | `#74c8ff` | same | Bar, both themes |
| `--bar-green` | `#5fd98f` | same | Bar, both themes |
| `--bar-pink` | `#ff9cc3` | same | Bar, both themes |
| `--bar-tally` | `#ff5a30` | same | Bar, both themes |

### Surfaces, text and borders

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--bg-canvas` | `#ffffff` | `#121316` | Page background |
| `--bg-canvas-elevated` | `#ffffff` | `#1b1c21` | Panels, inputs, menus |
| `--bg-canvas-subtle` | `#f3f4f6` | `#25272d` | Hover rows, results pane |
| `--bg-canvas-inset` | `#e8eaee` | `#0b0c0e` | Wells, tracks, secondary buttons |
| `--mast-bg` | `#131417` | `#0b0c0e` | Footer |
| `--text-ink` | `#131417` | `#f1f2f5` | Headings, primary text |
| `--text-body` | `#3a3d45` | `#c9cdd5` | Body copy |
| `--text-muted` | `#5b5f69` | `#9a9faa` | Supporting text |
| `--text-faint` | `#9398a3` | `#666b76` | Disabled text and decoration only |
| `--border-hairline` | `#dfe2e7` | `#2b2e35` | Dividers |
| `--border-hairline-subtle` | `#eceef1` | `#25272d` | Quiet separators |
| `--border-hairline-strong` | `#c1c6cf` | `#40444e` | Panel outlines |
| `--border-control` | `#7d838f` | `#737985` | Input and outline-button borders, at least 3:1 |

### States

States never reuse the brand accent. Always pair state color with an icon and text. Each state has four tokens: `--state-{name}` (icons, dots, fills), `--state-{name}-text` (text), `--state-{name}-bg` (tinted background), `--state-{name}-border`.

| State | Icon / Text / Bg / Border (light) | Icon / Text / Bg / Border (dark) |
| --- | --- | --- |
| success | `#15803D` / `#166534` / `#DCFCE7` / `#BBF7D0` | `#4ADE80` / `#4ADE80` / `#0F2A1A` / `#14532D` |
| warning | `#B45309` / `#854D0E` / `#FEF3C7` / `#FDE68A` | `#FACC15` / `#FACC15` / `#2E2410` / `#713F12` |
| error | `#DC2626` / `#B91C1C` / `#FEE2E2` / `#FECACA` | `#F87171` / `#F87171` / `#2F1515` / `#7F1D1D` |
| info | `#1D4ED8` / `#1D4ED8` / `#DBEAFE` / `#BFDBFE` | `#60A5FA` / `#60A5FA` / `#13213A` / `#1E3A8A` |

Text on a `-bg` background uses the matching `-text` token.

### Contrast

All text pairs meet 4.5:1 and control borders meet 3:1 in both themes, including text on every category field. Recheck when a token changes.

## 4. Typography

| Role | Family | Loading |
| --- | --- | --- |
| Headings, interface, body | **Archivo** variable, with its width axis | `next/font/google` |
| Real technical values | **Geist Mono** | `next/font` |

- Japanese and Korean pages fall back to the system CJK fonts, and headings drop negative tracking.
- Mono is for real values and code only: dimensions, file names, storage keys, timestamps typed by the user. Figures in results use Archivo with `tabular-nums`.

| Class | Size | Weight | Width | Use |
| --- | --- | --- | --- | --- |
| `.t-display` | `clamp(2.75rem, 5.6vw, 5rem)` | 800 | 80% | Home hero |
| `.t-section` | `clamp(2rem, 3.6vw, 3.25rem)` | 750 | 82% | Section headings |
| `.t-page` | `clamp(2rem, 3.4vw, 3rem)` | 780 | 82% | Inner page H1 |
| `.t-title` | 1.375rem | 700 | 100% | Card and panel headings |
| `.t-lead` | `clamp(1.0625rem, 1.3vw, 1.25rem)` | 400 | 100% | Intro sentence |
| Body | 1rem / 1.65 | 400 | 100% | Prose, 68ch at most |
| `text-sm` / `text-xs` | 15px / 13px | 400 to 600 | 100% | Interface / captions |

Rules:
- Sentence case. No eyebrows, tracked capitals or one accented word inside a heading.
- Headings are left-aligned, on the same edge as the text below them.
- Nothing a person must read is smaller than 13px.

## 5. Shape, Spacing, and Elevation

- Radius: 8px buttons and inputs, 10px inner panels, 12px page panels, dialogs and the bench.
- 4px base unit. Panel padding `clamp(1.25rem, 2.2vw, 2rem)`; page-section padding `clamp(2.5rem, 5vw, 4.5rem)`.
- One container: `max-w-6xl`, set to 82rem.
- `--shadow-floating` is for menus, dialogs and the consent bar. Everything else is flat.
- `:focus-visible`: 2px `--brand-accent` outline, 2px offset. Every control has hover, focus, pressed, disabled, error and selected states.

## 6. Motion

CSS only, transform and opacity only.

| Motion | Where | Class |
| --- | --- | --- |
| Colour bars lift off the thumbnail | Home hero, once | `.test-card` |
| Bars grow with scroll | Above the footer | `.bars-grow` |
| Content rises into place with scroll | Home sections | `.reveal` |
| Menu drops, columns follow | Header menus | `.menu-drop`, `[data-col]` |
| Arrow slides in on hover or focus | Tool and guide links | `.row-link` |
| Answer fades in, plus turns | FAQ, mobile menu | `.fold` |

- Resting state is always the visible state, so content shows without scripts or scroll timelines.
- `prefers-reduced-motion` removes all of the above. No autoplay and no animation libraries.

## 7. Signature Treatments

These are the only decorative elements. Add to this list before adding another.

1. **The test card.** Five colour bars cover the hero thumbnail and lift to reveal it. The same bars sit above the footer.
2. **Category field.** Inner pages use the shared `PageHero`: one flat field in the category colour with the H1, one sentence and optional facts.
3. **Tool pictures.** `ToolIllustration` draws each tool's own subject at any size. Sample values are labelled "Example:". Never present one as a live result.
4. **Real pictures.** Sample thumbnails in `public/examples/` are real files, and any size printed beside one is that file's size.

## 8. Layout Principles

- Marketing content max width: 82rem.
- Tool workspace content may be wider where necessary.
- Mobile-first responsive behavior with strong vertical rhythm.
- Tool pages put the working interface above explanatory SEO content.
- On desktop, complex tools may use an input/workspace + results layout.
- On mobile, stack controls logically with primary actions easy to reach.

## 9. Components

Maintain reusable components for: Header, Footer, Wordmark/logo, Theme toggle, Button, Badge, Tool card, Tool page shell/layout, Inputs and number inputs, Select, Slider, Toggle, Textarea, Drop zone, Alert, Metric card, Progress bar, Score indicator, Result summary panel, SEO metadata helpers.

Do not duplicate these primitives inside individual pages.

### Specs

- **Button, primary**: `--brand-primary` fill. One per view or workspace section.
- **Button, outline**: `--border-control` border; the usual partner to a primary button.
- **Button, secondary / ghost**: inset fill / no fill.
- `Button` sets its own `display`. To hide one at a breakpoint, wrap it.
- **Inputs**: elevated fill, `--border-control`, 8px radius, label always visible, error border plus message.
- **Bench** (`ToolWorkspaceLayout`): one outlined panel, inputs left, results right on the subtle surface; stacked below 64rem.
- **Tool card**: picture, name, one sentence. No nested cards.
- **Drop zone**: dashed `--border-control`; drag-over uses `--brand-accent-soft`.
- **Doc section** (`.doc-section`): heading left and sticky, content right. Used by guides, FAQ, legal and about pages.
- **Links**: `.text-link` in prose, `.row-link` in lists.

## 10. Header, Menu and Footer

- Header: wordmark, Tools, Checklist, Creator Guides, then search, language, theme and Publish Studio.
- Tools opens a menu with every live tool grouped by category colour, read from `toolRegistry`.
- Below 64rem the same list becomes one disclosure per category, followed by the main pages, Publish Studio and languages.
- Menus close on Escape, outside press, focus leaving and navigation; Escape returns focus to the toggle.
- Footer: colour bars, then a dark panel with every tool by category, site pages, languages and legal links.
- Preserve existing category and tool URLs.

## 11. Tool Page Experience

1. Breadcrumbs
2. Category field: name, one-sentence benefit, and what you add, what you get, limits (`config/tool-facts.ts`)
3. The bench, before any explanation
4. Steps
5. A worked example when one exists
6. Specifications and background
7. FAQ
8. Related tools and guides

Facts must match the code: check the component before changing a limit. Facts are English only; other languages show the translated privacy and account lines. Do not fabricate functionality.

## 12. Homepage Rules

1. Hero: headline, one sentence, two actions, and a working title and thumbnail check
2. Jobs: common tasks linked straight to the tool that does them
3. Tool boards: every live tool, on its category colour
4. Workflow: three steps with real sample file sizes and real package file names
5. Destinations, guide links and frequent questions

Do not expose design tokens, implementation notes, inspiration sources, usage counts or product claims the code does not support.

## 13. Content Voice

Voice: concise, capable, creator-focused, practical.

Prefer:
- "Check your thumbnail before publishing."
- "Estimate revenue from views and RPM."
- "See how your title may truncate on mobile."

Avoid:
- generic SEO-tool filler
- exaggerated AI claims
- corporate buzzword stacks
- developer-facing language such as "design primitives," "tokens," or "component matrix" in customer copy

## 14. Accessibility

Minimum requirements:
- semantic HTML and keyboard-accessible controls
- visible focus states (section 5)
- labels for form fields; appropriate ARIA only where necessary
- AA contrast in both themes, using the verified pairs in section 3
- form control boundaries at 3:1 (`--border-control`)
- reduced-motion support
- no interaction or status that depends only on color; the orange accent and the error red must never be the only way to tell an action from a problem

## 15. Performance

Creovly should feel immediate.
- prefer server-rendered/static content where interaction is unnecessary
- use client components only for actual interaction
- lazy-load heavy modules and optimize images
- load fonts through `next/font`; ship only the display-font weights actually used
- avoid large animation libraries and JavaScript for static marketing sections

## 16. Framework Direction

Production foundation: Next.js App Router, React, TypeScript, Tailwind CSS.

Theme values live as CSS variables in `app/globals.css` (`:root` and `.dark`) and components read them with `var(--…)`, so a palette change is a token change, not a component rewrite.

## 17. Product Architecture Direction

Creovly grows around: tool directory, thumbnail tools, title tools, Shorts tools, revenue/RPM/monetization calculators, Publish Studio, Pre-Publish Checklist, and creator guides.

Build reusable patterns first. Do not create each tool as an isolated microsite.

## 18. Scope

Feature scope and the current phase are defined in `CLAUDE.md`. This document governs visual and interaction design only.

Unless the current phase allows it: no publishing to YouTube, external AI APIs, authentication, databases, payments, analytics vendors, automatic video/content analysis, or unrelated tool categories.

## 19. Do and Don't

Do:
- let category colour, type and real pictures do the work
- keep one ink button per view
- keep working areas neutral
- check contrast for every new text and field pair

Don't:
- add gradients, glass effects, glows or blobs
- use a category colour for state, or the tally orange for a button
- add soft card shadows or cards inside cards
- show fabricated scores, results, counts or testimonials

## 20. Intentional Exceptions

- **Info blue stays** in `Alert`, safe-zone guides, and the YouTube-style "…more" link in the description preview.
- **Platform previews** (YouTube cards, Shorts player) copy the platform's own small sizes and colours.
- **One primary per section** in long workspaces such as Publish Studio.
