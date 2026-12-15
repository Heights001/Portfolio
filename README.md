# Daniel Okoh Yeboah — portfolio

Source for https://heights-portfolio.vercel.app, my personal portfolio and CV.

## Stack

React 19, Vite 7, Tailwind CSS v4 and React Router, written in plain JSX. Deployed on Vercel, which builds from
this repository on every push to `main`. The contact form sends through [EmailJS](https://www.emailjs.com).

## Run it

```sh
npm install
npm run dev       # local dev server
npm run lint      # ESLint
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## CV

The CV PDF in `public/resume/` is generated from `resume/cv.html`. Edit the HTML, then run `npm run cv`
(needs Google Chrome installed) to rebuild the PDF.

## Layout

- `src/data/` — links and content used across the site
- `src/components/` — shared pieces (navbar, footer, social icons)
- `src/pages/` — page sections
- `vercel.json` — sends every non-file path to `index.html`, so client-side routes work on refresh
