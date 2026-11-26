# Flink website

Marketing site for Flink, built with React, Vite, Tailwind and Motion.

## Run locally

    npm install
    npm run dev      # live preview while editing
    npm run build    # writes a single-file dist/index.html

## Deploy

Netlify builds the site on every push to `main` (settings are in `netlify.toml`).

## Before launch

- The contact form validates but does not send anywhere yet (see the TODO in `src/components/Contact.jsx`).
- "Sign in" points to a placeholder page until the app login URL exists.
