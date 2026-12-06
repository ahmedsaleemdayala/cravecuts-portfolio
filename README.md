# Crave Cuts portfolio (React + Vite + Tailwind v4)

## Run locally
```
npm install
npm run dev        # http://localhost:5173
```

## Edit content
- All text, prices, FAQ, contact links: `src/data.js`
- Add the Fiverr gig link: `CONTACT.fiverr` in `src/data.js` (the "Order on Fiverr" button appears automatically)
- Reels + posters: `public/media/<slug>.mp4` and `.jpg` (720p web versions of `portfolio/samples/`)
- Colours / fonts: `src/index.css` (`@theme`)

## Deploy (free)
```
npm run build      # output in dist/ (~24 MB, mostly the 6 reels)
```
- **Netlify Drop**: drag the `dist` folder onto app.netlify.com/drop. Done.
- **Vercel / Netlify with Git**: push this folder to GitHub, import it, build command `npm run build`, output `dist`.

Rules: sample reels are concept work for fictional brands. Keep the "concept / sample work" labels.
