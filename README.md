# Nexora — Advanced Business Website

A five-page responsive business/creative-agency website built with React, Vite, Tailwind CSS v4, React Router (HashRouter for GitHub Pages), Framer Motion and Lucide icons.

## Features
- Home, Services, Portfolio, About and Contact pages
- Responsive navigation with mobile menu
- Persistent dark/light theme (localStorage)
- Animated page transitions and hero
- Portfolio category filters
- Contact form validation
- Reusable service and project components
- Semantic landmarks, labels, focus states and reduced-motion support
- SEO description and Open Graph metadata

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```
The production files are generated in `dist/`.

## Deploy to GitHub Pages
1. Create a GitHub repository, for example `nexora-business-website`.
2. Open `vite.config.js`. For a project repository, set:
   ```js
   base: '/nexora-business-website/',
   ```
   The base must exactly match your repository name, including capitalization. If deploying to `username.github.io`, use `/`.
3. Push the project to the repository.
4. In GitHub, open **Settings → Pages**.
5. Under **Build and deployment**, select **GitHub Actions**.
6. Add `.github/workflows/deploy.yml` (included in this project).
7. Push to the `main` branch. GitHub Actions will build and publish the site.
8. Wait for the workflow to finish, then open the Pages URL shown in repository settings.

## Contact form note
The contact form currently performs client-side validation and displays a success/demo message. It does **not** send or store enquiries. Connect a backend API or a form provider before using it for real customers. Replace the sample email, phone number, project content and social links with your own details.

## Lighthouse and testing
Run the site with `npm run build` and `npm run preview`, then use Chrome DevTools → Lighthouse to generate real performance, accessibility, best-practices and SEO reports. Do not claim a score until you have measured it on the deployed site.

## Project structure
```text
src/
  components/   Reusable navbar, footer, cards, buttons
  context/      Theme context
  data/         Example services, projects and stats
  pages/        Five website pages
  App.jsx       Routes and shared layout
  index.css     Global design system and responsive styles
  main.jsx      Application entry point
```
