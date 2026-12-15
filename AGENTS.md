# Heights Portfolio

Personal portfolio site for Daniel Okoh Yeboah.

## Stack

- React 19, Vite 7, Tailwind CSS v4, React Router DOM 7
- Plain JSX (no TypeScript, no tests)
- Tailwind v4: no config file needed — use `@import "tailwindcss"` in CSS
- Ionicons loaded from CDN in `index.html`

## Commands

```sh
npm run dev      # dev server
npm run build    # production build (outputs to dist/)
npm run preview  # preview production build
npm run lint     # ESLint (only verification tool)
npm run cv       # re-render public/resume/Daniel_Okoh_Yeboah_CV.pdf from resume/cv.html (needs Google Chrome)
```

No typechecker, no formatter config.

## Structure

- `src/main.jsx` — entrypoint, wraps App in `<BrowserRouter>`
- `src/App.jsx` — routes: `/` (home: hero, About, Work, Journey, Background, Contact) and `/projects/:slug` (case studies); `ScrollManager` handles `/#section` links
- Content lives in `src/data/`: `projects.js` (cards + case studies), `journey.js` (timeline, experience, education, skills), `links.js` (contact links). Null fields are unknown and are hidden, never guessed
- Shared components in `src/components/`: Navbar, Footer, Section, StatusBadge, TechList, SocialIcons
- Project screenshots in `src/assets/projects/`; CV source `resume/cv.html` → `npm run cv` → `public/resume/`
- `vercel.json` rewrites all paths to `index.html` so case-study URLs survive a refresh
- Deployed at https://heights-portfolio.vercel.app/

## Quirks

- Contact form uses [EmailJS](https://www.emailjs.com) — service ID, template ID, and public key are hardcoded in `src/pages/Contact.jsx`
- Social/contact URLs and the CV path live in `src/data/links.js`; `SocialIcons.jsx` renders them (hero, contact, footer)
- Hero photo is `src/assets/portrait-640.jpg`, a square crop of `Professional Portrait.png` (also copied to `public/og-image.jpg` for link previews)
- A project shows a repo or live link only when `links.repo` / `links.live` is set; private repos use `repoNote` instead (RoundUp's demo is hidden on purpose)
