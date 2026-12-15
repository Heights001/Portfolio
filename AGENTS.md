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

- `src/main.jsx` — entrypoint, wraps App in `<BrowserRouter>` (but App uses no `<Routes>`; all sections render simultaneously, scrolled via hash anchors)
- `src/App.jsx` — renders Navbar + all 4 page sections + Footer
- Page sections: `PersonalInfo` (#personal), `Experiences` (#experience), `Projects` (#projects), `Contact` (#contact)
- Assets: profile images in `src/assets/`, resume PDF in `public/resume/` (generated; edit `resume/cv.html`, then `npm run cv`)
- Deployed at https://heights-portfolio.vercel.app/

## Quirks

- Contact form uses [EmailJS](https://www.emailjs.com) — service ID, template ID, and public key are hardcoded in `src/pages/Contact.jsx`
- Social/contact URLs and the CV path live in `src/data/links.js`; `SocialIcons.jsx` renders them (hero, contact, footer)
- Hero photo is `src/assets/portrait-640.jpg`, a square crop of `Professional Portrait.png` (also copied to `public/og-image.jpg` for link previews)
- Projects with `private: true` show a "private repo" note instead of a GitHub link, and their live demo link is hidden
