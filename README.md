# Pratik Tulo — Portfolio (React + Vite + GSAP)

```bash
npm install
npm run dev      # development
npm run build    # production build into dist/
npm run preview  # serve the build
```

## Where content lives
| What | File |
|---|---|
| Name, bio, email, GitHub, LinkedIn, availability badge, education | `src/data/profile.js` |
| Projects | `src/data/projects.js` |
| Skills | `src/data/skills.js` |
| Experience, placement, certifications | `src/data/experience.js` |

Empty `email`, `github` and `linkedin` values are hidden everywhere. **They are blank right now — fill them in.**

## Projects
- **Add:** copy one object in `projects.js`, give it a unique `id`/`slug` and `displayOrder`. It appears in the grid and at `/work/<slug>`.
- **Edit:** change the fields in its object. Empty fields hide their section on the detail page.
- **Featured:** `featured: true` shows it on the home page; every project appears on `/work`.
- **GitHub / live demo:** set `githubUrl` / `liveUrl` to a full `https://…` URL. Empty means no button.
- **Screenshots:** put images in `public/projects/`, then set `coverImage: '/projects/name.png'` and `gallery: ['/projects/a.png', …]`.
- **Extra detail:** fill `goals`, `contributions`, and `challenges: [{ challenge, solution }]` — only add what is true.

## Contact form
It is only shown when `VITE_FORM_ENDPOINT` is set (e.g. a Formspree URL). Copy `.env.example` to `.env`, add the endpoint, restart. Otherwise the page shows a note and your direct email.

## Theme
Colors, fonts and spacing: `src/styles/variables.css`. Fonts load from Google Fonts in `index.html`; change the link and `--font-display` / `--font-body` together.

## Motion notes
GSAP + ScrollTrigger run inside `gsap.context` (`src/hooks/useGsap.js`), reverted on unmount, Strict-Mode safe, and skipped when `prefers-reduced-motion` is set. Locomotive Scroll is not used: native scroll keeps anchors, back/forward navigation and accessibility reliable.
