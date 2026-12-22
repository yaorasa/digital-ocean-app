# Personal CV site

Vite + TypeScript static site.

    npm install
    npm run dev      # http://localhost:5173
    npm run build    # output in dist/

CV content is in `src/cv.ts`; styling is in `src/style.css`.

## Deploy on DigitalOcean App Platform

Create an app from this GitHub repo, choose **Static Site**, set the build command to
`npm run build` and the output directory to `dist`.
