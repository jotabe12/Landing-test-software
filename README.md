
  # Landing

  This is a code bundle for Landing. The original project is available at https://www.figma.com/design/laFw8n4NN1lMTqbHOKi9Gb/Landing.

  ## Local development

  1. Install dependencies:

    npm install

  2. Start development server:

    npm run dev

  3. Build for production:

    npm run build

  4. Preview production build:

    npm run preview

  ## Deploy on Netlify

  This repo includes `netlify.toml`, so Netlify auto-detects the settings.

  - Build command: `npm run build`
  - Publish directory: `dist`
  - SPA redirect is already configured.

  ### Quick steps

  1. Push this repo to GitHub.
  2. In Netlify, create a site from that repository.
  3. Keep default build settings (Netlify will read `netlify.toml`).
  4. Deploy.

  ## Deploy on GitHub Pages (GitHub Actions)

  This repo includes `.github/workflows/deploy-gh-pages.yml`.

  ### Quick steps

  1. Push to `main` or `master`.
  2. In GitHub repo settings, go to Pages.
  3. Set Source to GitHub Actions.
  4. The workflow will build and deploy `dist` automatically.

  ## Optional manual GitHub Pages deploy

  You can also use the script below (requires push access):

    npm run deploy
  