# AgroStart website

The website of AgroStart Agribusiness (OPC) Pvt. Ltd., Bhubaneswar, Odisha: agriculture solutions for farmers, FPOs, institutions and CSR partners.

## Run it

```
npm install
npm run dev
```

Then open http://localhost:5173. `npm run build` makes the production files in `dist/`.

## Built with

React 19, Vite, Tailwind CSS, Framer Motion, Lenis (smooth scrolling) and React Router.
`rolldown` is pinned to 1.1.4 in `package.json` on purpose: newer builds are blocked by Windows app control on the development machine.

## Where things are

- `src/pages/` - Home, Product, Academy, About, Partner and the course pages.
- `src/components/tree/` - the growing tree on the Home page, drawn on a canvas as you scroll.
- `src/components/site/` - header, footer and shared animation pieces.
- `src/data/content.js` - all the words, services, courses and pictures in one place. Change text here.
- `public/img`, `public/video`, `public/brand` - pictures, the "How AgroStart works" video and logos.

## Languages

The site is written in English. The English / हिन्दी / ଓଡ଼ିଆ buttons swap the words on the page using
`src/i18n/hi.js` and `src/i18n/or.js`, which pair each English sentence with its translation
(`src/lib/translate.js` does the swapping). When you add or change English text, add the same text with its
translation to both files; anything missing stays in English. While `npm run dev` is running, type
`__i18nMissing()` in the browser console to list text that has no translation yet.
Add `translate="no"` to an element to keep it in English (names, phone numbers, the logo).

## Pictures

Pictures of farmers and fields are made with AI and are labelled on the site. The only real person shown is the founder, Prakash Chandra Panda.

## Deploying

Vercel builds the site from this repository. The `team-preview` branch makes a preview link; `master` is the live site at agrostart.in.
