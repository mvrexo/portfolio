# Mariah Halim — Personal Portfolio

A single-page, static portfolio website for **Mariah Binti Halim**, Bachelor of Information
Technology (Honours) undergraduate at Universiti Malaysia Kelantan, seeking an IT internship from
February to July 2027.

Built with plain HTML5, CSS3 and vanilla JavaScript. No frameworks, no build step, no runtime
dependencies except locally hosted webfonts and inline SVG icons.

---

## 1. Quick start

The site is fully static. Any static file server works.

```bash
# from this folder
python -m http.server 8796
# then open http://127.0.0.1:8796/
```

> Opening `index.html` directly from the filesystem also works, but a local server is recommended
> because fonts, `fetch`-free assets and relative paths behave consistently across browsers.

---

## 2. File structure

```text
mariah-portfolio/
├── index.html                  # all sections, semantic markup, SEO + JSON-LD
├── css/
│   └── style.css               # design tokens, layout, components, responsive rules
├── js/
│   ├── main.js                 # navigation, reveals, counters, form, back-to-top
│   └── projects.js             # project data, filtering, case-study modal
├── assets/
│   ├── images/
│   │   ├── profile.webp        # portrait, background removed (transparent)
│   │   ├── profile.png         # same portrait as PNG fallback
│   │   ├── hero-background.webp   # user-supplied network-city artwork
│   │   ├── hero-background.jpg # used for Open Graph preview
│   │   └── projects/           # real project captures (webp)
│   ├── icons/
│   │   ├── favicon.svg
│   │   ├── sprite.html         # inline SVG sprite (already embedded in index.html)
│   │   ├── brand-*.svg         # technology marks (simple-icons)
│   │   └── lucide/             # icon sources (lucide)
│   ├── fonts/                  # self-hosted Inter + Plus Jakarta Sans (woff2)
│   └── documents/
│       └── resume-public.pdf   # privacy-safe resume used by Download buttons
├── screenshots/                # desktop + mobile previews of the finished site
├── robots.txt
└── .gitignore
```

---

## 3. Sections

| Section | Anchor | Notes |
|---|---|---|
| Hero | `#home` | Portrait cut-out, availability badge, resume download, tech strip |
| About | `#about` | Four achievement indicators + professional details card |
| Skills | `#skills` | Six expertise cards, no proficiency percentages |
| Projects | `#projects` | Category filters + four case studies in an accessible modal |
| Education | `#education` | Vertical timeline, CGPA, transition note |
| Experience | `#experience` | Four roles, clearly labelled as non-IT experience |
| Certifications | `#certifications` | Five credentials incl. Kementerian Digital modules |
| Leadership | `#leadership` | Club secretary + AI workshop facilitator |
| Internship CTA | `#internship` | Areas of interest + contact actions |
| Contact | `#contact` | Email / LinkedIn / GitHub + validated form |

The primary navigation carries eight items (Home, About, Skills, Projects, Education, Experience,
Certifications, Contact) and collapses to the full-height mobile menu at 1119 px and below, where the
desktop row would start to crowd.

---

## 4. Interactive behaviour

- Sticky glass header that hides on scroll-down and returns on scroll-up; the hamburger layout is used
  at 1119 px and below and the wordmark drops its subline under 420 px, so no header control is ever
  squeezed below its 44 px tap target.
- Scroll-spy active navigation indicator; smooth scrolling with header offset.
- Responsive full-height mobile menu (toggles `aria-expanded`, closes on Esc / outside click / link click).
- Project category filtering with a live result count.
- Accessible case-study modal: focus is moved into the dialog, Tab is trapped, Esc closes,
  focus returns to the triggering button, background scroll is locked, and `#project-<id>`
  deep links open the matching case study.
- Scroll-reveal animations, animated stat counters, back-to-top, dynamic footer year.
- Contact form validation (name, email, subject, message) with inline errors and `aria-invalid`.
- Full `prefers-reduced-motion` support: reveals, counters and smooth scrolling are disabled.
- Interactive blues (`#0E74E2` → `#0B5FC0`) are dark enough for white label text to clear 4.5:1; the
  brighter `--accent` is reserved for glows, borders and icon accents.
- Sections carry `scroll-margin-top` so direct `#hash` loads land clear of the fixed header.

---

## 5. Deployment

Everything is static — no server code, no environment variables.

**GitHub Pages**

1. Create a repository and push this folder (contents at the repository root).
2. Settings → Pages → Source: *Deploy from a branch* → branch `main`, folder `/ (root)`.
3. Site publishes at `https://<user>.github.io/<repo>/`.

**Netlify**

- Drag the folder onto app.netlify.com, or connect the repo with build command empty and
  publish directory `.`.

**Vercel**

- Import the repo; framework preset *Other*; no build command; output directory `.`.

### Before going live

1. **Open Graph URLs** — done: `canonical`, `og:url`, `og:image`, `twitter:image` and the JSON-LD
   `url` / `image` now point at `https://mvrexo.github.io/portfolio/`. Change them only if the site
   moves domain — social platforms do not resolve relative image paths, so those stay absolute.
2. **Contact email** — `js/main.js` → `const CONTACT_EMAIL`, plus the `mailto:` links in
   `index.html`.
3. **Resume** — replace `assets/documents/resume-public.pdf` if the CV changes (see §7).
4. Remove `screenshots/` from the deployment if you do not want preview images published.

---

## 6. Privacy

The published site and the public resume contain **no phone number, no street address and no
referee contact details**. Those exist only in the original CV, which is kept outside this folder
and is never served by the website.

Only professional channels are published: email, LinkedIn and GitHub.

---

## 7. Regenerating `resume-public.pdf`

The PDF is produced from `../mariah-portfolio-source/resume-print-source.html` — a purpose-written
print stylesheet (A4, 2 pages) that loads the same variable woff2 fonts as the site, so no
fixed-weight font files are needed. It is rendered with Chrome's `printToPDF` (printBackground on,
`preferCSSPageSize` on so the `@page` margins win), which embeds the fonts and keeps the text
selectable. To reproduce it:

1. Open `resume-print-source.html` in Chrome.
2. Print → *Save as PDF* → A4, margins *Default*, *Background graphics* enabled.

Two different documents exist, do not mix them up:

- `../mariah-portfolio-source/resume-print-source.html` — the **public** CV served by the site:
  contact channels only (email, LinkedIn, GitHub, state), no phone number, no street address and no
  referee details, per §6.
- Mariah's full CV (phone, address, referees) is kept outside these folders and is never served.

The print source is deliberately kept outside the public site folder; only the resulting PDF is
deployed. Any change to the CV content must be mirrored in `js/projects.js` (project copy) and the
relevant section of `index.html`.

---

## 8. Known placeholders and items needing configuration

These are intentional and documented rather than fabricated:

1. **Project media** — all four projects carry real media: the BizMar dashboard, the NB Car Rental
   Looker Studio dashboard, the Study Buddy login screen, and SecureTabung (prototype photo +
   INNOVATECH exhibition photo as a two-image gallery).
   Each project's `shots` array accepts any number of images, each with its own `alt` and `caption`,
   so further captures can be added without touching the templates.
2. **Repository / live-demo links** — no per-project repository or deployment is published, so no
   links are shown. Add `repo` / `demo` URLs to the relevant project objects in `js/projects.js`
   and the modal will render the buttons automatically.
3. **Certificate images and credential links** — not provided; the certifications section lists
   issuer and date only.
4. **Contact form** — posts directly to `mriahlim@gmail.com` through **FormSubmit**
   (`https://formsubmit.co/ajax/mriahlim@gmail.com`). Requires **one-time activation**: the first
   submission triggers a confirmation email to that address; until the link in it is clicked, the
   service rejects submissions and the page shows a fallback link to send the message from the
   visitor's own mail client. Nothing is stored on this site; the name, email and message are passed
   to FormSubmit for delivery only. To switch provider later, change the form `action` in
   `index.html` and keep the same JSON field names (`name`, `email`, `subject`, `message`).
5. **Event photography** — no photographs were supplied for the leadership section, so it uses text
   only (no placeholder gallery).
6. **Imagery** — the hero background is an aurora-over-Lofoten photograph matching the reference
   design, sourced at 2400 px (Pexels, free licence) and exported to 2200×1160 WebP; it also drives
   the internship banner layer. The portrait is Mariah's studio photograph, cut out fully offline with
   tiled U²-Net ONNX inference (six overlapping tiles give ~2.5× the matte resolution of a single
   320 px pass), gated by the coarse mask, cleaned with row-wise component walking, then framed 4:5,
   scaled to 1050×1312 and sharpened. No coloured glow is applied — only a soft neutral drop shadow.
   The image never left this machine.

---

## 9. Accessibility

- Skip link, semantic landmarks, one `h1`, ordered heading levels.
- Visible focus rings on every interactive element; 44 px minimum target size.
- Modal follows the dialog pattern: `role="dialog"`, `aria-modal`, focus trap, Esc, focus return.
- Filters expose `aria-pressed`; the result count uses `aria-live="polite"`.
- Form fields have labels, `aria-describedby` error links and `aria-invalid` states.
- Colour contrast: body copy ≥ 4.5:1, large headings ≥ 3:1 against `#080F1B`.
- `prefers-reduced-motion` disables reveals, counters and smooth scroll.

---

## 10. Browser support

Current Chrome, Edge, Firefox and Safari (desktop + iOS/Android). Uses `aspect-ratio`, CSS custom
properties, `backdrop-filter` (with graceful degradation), `:focus-visible` and `clamp()`.
JavaScript is required only for project cards, filtering and the modal; the rest of the page is
readable without it.

---

## 11. Update log

**2026-12-06 — resync with the latest CV**

- Content was checked section by section against `Mariah Halim_Resume.pdf`: profile summary,
  education, technical skills, the five projects, the four work roles, the five credentials and both
  leadership entries already matched the CV, so nothing was invented and nothing was removed.
  Added where the CV carried detail the site did not: state in the location (`Kedah, Malaysia`),
  Arduino / ESP8266 / Blynk IoT in the skills grid, and Artificial Intelligence & Machine Learning in
  the internship interests.
- Navigation: Education added to the primary nav; the desktop row now collapses at 1120 px.
- Accessibility and mobile: darker interactive blues for 4.5:1 white text, 44 px header controls on
  phones, and the availability badge no longer strands its separator when it wraps.
- SEO: the `example.com` placeholders were replaced with the live GitHub Pages URL.
- `assets/documents/resume-public.pdf` was rebuilt from the updated print source so the download
  matches the new CV wording (header subtitle, skill group labels, project section split into
  "Selected" plus "Additional", CV credential order). Still 2 pages, A4, fonts embedded, and still
  free of phone number, street address and referee contacts. It also no longer depends on the
  deleted fixed-weight font files — the print source now uses the variable fonts.

**2026-12-06 (later) — CV profile paragraph revised**

- Mariah's CV swapped its professional profile summary: the machine-learning framing (R² 0.97, 11+ years
  of Bursa Malaysia data) was replaced by a final-year summary built on business intelligence, data
  analytics, system development and mobile application development, with dashboard development,
  business performance analysis, software testing and technical documentation as the stated skills. The
  site now follows the CV: hero subtitle and description, about copy, projects intro, education note,
  internship CTA, footer line, page/meta/JSON-LD descriptions, the four stats (CGPA, projects,
  certifications, roles) and the internship interest list.
- The project grid was reordered to the CV's priority order (BI dashboard, NB Car Rental, Study Buddy).
- `assets/documents/resume-public.pdf` was re-rendered with the new profile paragraph. Still 2 pages,
  fonts embedded, no phone number, street address or referee details.

**2026-12-06 (final) — stock/LSTM project removed on request**

- `js/projects.js` no longer contains the Malaysian stock price prediction entry: the card, its case
  study, its metrics and its media are gone, along with the now-unused `machine-learning` category
  label and filter chip. Remaining projects: BI dashboard (FYP), NB Car Rental, Study Buddy,
  SecureTabung — the four that the CV lists.
- Copy updated to match: projects intro and noscript list, the projects stat (4), the counter
  (`4 of 4 projects`). The Machine Learning skill card stays (the CV's technical-skills line still
  lists TensorFlow/Keras, scikit-learn, feature engineering and time-series modelling) but its chips
  no longer name LSTM or Transformer.
- Layout: with four cards the grid is now 2×2 on desktop (2 columns at tablet, 1 on phones), with a
  slightly larger card title and a 58ch measure on the card description. No design tokens, navigation,
  filter or modal behaviour changed.
- `assets/images/projects/stock-model-evaluation.webp` was moved out of the repo to
  `../mariah-portfolio-backups/removed-stock-project/`.

---

© Mariah Binti Halim. Content is personal and factual; no fabricated achievements, employment or
testimonials are included anywhere in this project.
