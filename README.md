# Netsakh Walewangko: portfolio

Cyber security analyst intern at PT Realta Chakradarma and Computer Science (Cyber Security)
student at BINUS University. The site covers work experience, education, security projects,
CTF writeups, Figma designs, certifications and skills on one page.

**Live:** https://theflorist18.github.io/el_portfolio/

## Edit the content

All copy is in [`src/content/portfolio.js`](src/content/portfolio.js): profile and contact
links, experience, education, projects, writeups, certifications and skills. Project images
live in `public/work/` and are referenced from that file by path.

To add a project, copy an existing entry in `projectGroups`. Images need a `size` of
`[width, height]` so the page doesn't jump while they load.

## Develop

```bash
npm install
npm run dev      # http://localhost:5173/el_portfolio/
npm run build    # outputs to dist/
```

On this machine npm needs `NODE_OPTIONS=--use-system-ca` because of the network's TLS proxy.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes
`dist/` to GitHub Pages. `public/404.html` is the not-found page and `public/og-image.png` is
the link preview image.

## Stack

Vite, React and Tailwind CSS. Fonts are IBM Plex Sans and IBM Plex Mono from Google Fonts.
