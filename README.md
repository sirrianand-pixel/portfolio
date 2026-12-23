# Anandh Portfolio

A responsive, dark engineering portfolio built with React, TypeScript, Vite, and Framer Motion.

## Features

- Sticky active-navigation header and accessible mobile menu
- Animated single-page portfolio sections
- Filterable project showcase
- Individual project case-study routes
- Responsive desktop and mobile layouts
- Reduced-motion support and visible keyboard focus
- SEO metadata, structured data, sitemap, and robots configuration
- GitHub Pages deployment workflow

## Development

```bash
npm install
npm run dev
```

## Production

```bash
npm run lint
npm run build
npm run preview
```

## Configurable content

- Profile links and availability: `src/data/profile.ts`
- Project descriptions and status: `src/data/projects.ts`
- Visual tokens: `src/index.css`
- SEO metadata and canonical URL: `index.html`

Before production use, replace `public/resume.pdf` with Anandh's real resume and publish the email and LinkedIn URL in `src/data/profile.ts`. The placeholders are intentionally visible until verified personal information is available.

## Deployment

### GitHub Pages

The included workflow builds and deploys `dist` to GitHub Pages after pushes to `main`. In repository settings, set Pages source to GitHub Actions.

### Vercel or Netlify

Use the repository root as the project directory, `npm run build` as the build command, and `dist` as the output directory. `vercel.json` and `public/_redirects` include SPA fallback configuration.
